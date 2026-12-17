<script setup>
import { ref, reactive, watch, onMounted, onBeforeUnmount } from 'vue'
import { ElMessage } from 'element-plus'
import {
  getBooks,
  createBook,
  updateBook,
  updateBookStatus,
  deleteBook,
} from '../api/book'

const list = ref([])
const total = ref(0)
const loading = ref(false)
const keyword = ref('')
const currentPage = ref(1)
const pageSize = ref(5)

async function fetchBooks() {
  loading.value = true
  try {
    const res = await getBooks({
      page: currentPage.value,
      pageSize: pageSize.value,
      keyword: keyword.value.trim() || undefined,
    })
    list.value = res.data.list
    total.value = res.data.total
  } catch (e) {
    // 错误提示已由 request.js 响应拦截器统一处理
  } finally {
    loading.value = false
  }
}

// 搜索防抖 300ms：关键字变化后重置到第 1 页并重新请求
let searchTimer = null
watch(keyword, () => {
  clearTimeout(searchTimer)
  searchTimer = setTimeout(() => {
    if (currentPage.value !== 1) {
      currentPage.value = 1 // 由 currentPage 的 watch 触发请求
    } else {
      fetchBooks()
    }
  }, 300)
})

watch(currentPage, () => {
  fetchBooks()
})

onMounted(fetchBooks)
onBeforeUnmount(() => clearTimeout(searchTimer))

// ===== 弹窗与表单 =====
const dialogVisible = ref(false)
const isEdit = ref(false)
const saving = ref(false)
const formRef = ref()

const form = reactive({
  id: null,
  title: '',
  author: '',
  price: 0,
  status: 1,
  cover: '',
})

const notBlank = (message) => (rule, value, callback) => {
  if (!value || !String(value).trim()) {
    callback(new Error(message))
  } else {
    callback()
  }
}

const rules = {
  title: [{ required: true, validator: notBlank('请输入书名'), trigger: 'blur' }],
  author: [{ required: true, validator: notBlank('请输入作者'), trigger: 'blur' }],
  price: [
    {
      required: true,
      validator: (rule, value, callback) => {
        if (value === null || value === undefined || value === '') {
          callback(new Error('请输入价格'))
        } else if (Number(value) < 0) {
          callback(new Error('价格不能小于 0'))
        } else {
          callback()
        }
      },
      trigger: 'change',
    },
  ],
}

function openAdd() {
  isEdit.value = false
  Object.assign(form, { id: null, title: '', author: '', price: 0, status: 1, cover: '' })
  formRef.value?.clearValidate()
  dialogVisible.value = true
}

function openEdit(row) {
  isEdit.value = true
  Object.assign(form, {
    id: row.id,
    title: row.title,
    author: row.author,
    price: Number(row.price),
    status: row.status,
    cover: row.cover || '',
  })
  formRef.value?.clearValidate()
  dialogVisible.value = true
}

async function saveBook() {
  if (!formRef.value) return
  try {
    await formRef.value.validate()
  } catch {
    return
  }
  saving.value = true
  const payload = {
    title: form.title.trim(),
    author: form.author.trim(),
    price: Number(form.price),
    status: form.status,
    cover: (form.cover || '').trim(),
  }
  try {
    if (isEdit.value) {
      await updateBook(form.id, payload)
      ElMessage.success('修改成功')
    } else {
      await createBook(payload)
      ElMessage.success('添加成功')
    }
    dialogVisible.value = false
    await fetchBooks()
  } catch (e) {
    // 错误提示已由 request.js 响应拦截器统一处理
  } finally {
    saving.value = false
  }
}

async function toggleStatus(row, value) {
  const nextStatus = value ? 1 : 0
  try {
    await updateBookStatus(row.id, nextStatus)
    row.status = nextStatus
    ElMessage.success(nextStatus === 1 ? '已上架' : '已下架')
  } catch (e) {
    // 失败时保持原状态
  }
}

async function removeBook(id) {
  try {
    await deleteBook(id)
    ElMessage.success('删除成功')
    // 当前页最后一本书被删掉：回退到上一页（由 currentPage 的 watch 重新请求）
    if (list.value.length === 1 && currentPage.value > 1) {
      currentPage.value -= 1
    } else {
      await fetchBooks()
    }
  } catch (e) {
    // 错误提示已由 request.js 响应拦截器统一处理
  }
}
</script>

<template>
  <div>
    <div class="toolbar">
      <el-input
        v-model="keyword"
        placeholder="搜索书名"
        clearable
        style="width: 240px"
      />
      <el-button type="primary" @click="openAdd">新增图书</el-button>
      <span class="count">共 {{ total }} 本</span>
    </div>

    <el-table v-loading="loading" :data="list" border style="width: 100%">
      <el-table-column prop="id" label="ID" width="60" />

      <el-table-column label="封面" width="80">
        <template #default="{ row }">
          <el-image
            v-if="row.cover"
            :src="row.cover"
            fit="cover"
            class="cover"
            :preview-src-list="[row.cover]"
            preview-teleported
          />
          <div v-else class="cover cover-fallback">{{ (row.title || '').slice(0, 1) }}</div>
        </template>
      </el-table-column>

      <el-table-column prop="title" label="书名" min-width="220" show-overflow-tooltip />
      <el-table-column prop="author" label="作者" width="160" show-overflow-tooltip />

      <el-table-column label="价格" width="100">
        <template #default="{ row }">
          <span class="price">¥{{ Number(row.price).toFixed(2) }}</span>
        </template>
      </el-table-column>

      <el-table-column label="状态" width="130">
        <template #default="{ row }">
          <el-switch
            :model-value="row.status === 1"
            @change="(val) => toggleStatus(row, val)"
          />
          <span class="status-text">{{ row.status === 1 ? '在售' : '下架' }}</span>
        </template>
      </el-table-column>

      <el-table-column label="操作" width="140">
        <template #default="{ row }">
          <el-button link type="primary" @click="openEdit(row)">编辑</el-button>
          <el-popconfirm title="确定删除这本书吗？" @confirm="removeBook(row.id)">
            <template #reference>
              <el-button link type="danger">删除</el-button>
            </template>
          </el-popconfirm>
        </template>
      </el-table-column>

      <template #empty>
        <el-empty description="暂无图书" :image-size="80" />
      </template>
    </el-table>

    <el-pagination
      v-model:current-page="currentPage"
      :page-size="pageSize"
      :total="total"
      layout="prev, pager, next, total"
      class="pager"
    />

    <el-dialog v-model="dialogVisible" :title="isEdit ? '编辑图书' : '新增图书'" width="460px">
      <el-form ref="formRef" :model="form" :rules="rules" label-width="60px">
        <el-form-item label="书名" prop="title">
          <el-input v-model="form.title" placeholder="请输入书名" maxlength="200" />
        </el-form-item>
        <el-form-item label="作者" prop="author">
          <el-input v-model="form.author" placeholder="请输入作者" maxlength="100" />
        </el-form-item>
        <el-form-item label="价格" prop="price">
          <el-input-number
            v-model="form.price"
            :min="0"
            :precision="2"
            :step="1"
            controls-position="right"
            style="width: 100%"
          />
        </el-form-item>
        <el-form-item label="封面" prop="cover">
          <el-input v-model="form.cover" placeholder="图片路径，可留空（如 /mall/img/covers/c00.png）" maxlength="255" />
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-switch
            v-model="form.status"
            :active-value="1"
            :inactive-value="0"
            active-text="在售"
            inactive-text="下架"
          />
        </el-form-item>
      </el-form>

      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" :loading="saving" @click="saveBook">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<style scoped>
.toolbar {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.count {
  margin-left: auto;
  font-size: 13px;
  color: #8d968f;
}

.cover {
  width: 44px;
  height: 60px;
  border-radius: 4px;
  overflow: hidden;
}

.cover-fallback {
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--brand-soft);
  color: var(--brand);
  font-family: var(--serif);
  font-size: 20px;
  font-weight: 700;
}

.price {
  color: var(--accent);
  font-weight: 600;
}

.status-text {
  margin-left: 8px;
  font-size: 13px;
  color: #6b7a70;
}

.pager {
  margin-top: 16px;
  justify-content: flex-end;
}
</style>
