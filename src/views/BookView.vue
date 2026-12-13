<script setup>
import { ref, reactive, computed, watch } from 'vue'
import { ElMessage } from 'element-plus'

const books = ref([
  { id: 1, title: '红楼梦', author: '曹雪芹', price: 28, status: 1 },
  { id: 2, title: '围城', author: '钱钟书', price: 19, status: 1 },
  { id: 3, title: '活着', author: '余华', price: 25, status: 0 },
  { id: 4, title: '三体', author: '刘慈欣', price: 46, status: 1 },
  { id: 5, title: '平凡的世界', author: '路遥', price: 39, status: 1 },
  { id: 6, title: '边城', author: '沈从文', price: 15, status: 0 },
  { id: 7, title: '白鹿原', author: '陈忠实', price: 42, status: 1 },
  { id: 8, title: '许三观卖血记', author: '余华', price: 22, status: 1 },
])

const keyword = ref('')
const currentPage = ref(1)
const pageSize = ref(5)

const filteredBooks = computed(() =>
  books.value.filter((book) => book.title.includes(keyword.value))
)
const total = computed(() => filteredBooks.value.length)
const pagedBooks = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  return filteredBooks.value.slice(start, start + pageSize.value)
})

watch(keyword, () => {
  currentPage.value = 1
})

// ===== 弹窗相关 =====
const dialogVisible = ref(false)
const isEdit = ref(false)

const form = reactive({
  id: null,
  title: '',
  author: '',
  price: 0,
  status: 1,
})

function openAdd() {
  isEdit.value = false
  Object.assign(form, { id: null, title: '', author: '', price: 0, status: 1 })
  dialogVisible.value = true
}

function openEdit(row) {
  isEdit.value = true
  Object.assign(form, row)
  dialogVisible.value = true
}

function saveBook() {
  if (!form.title.trim() || !form.author.trim()) {
    ElMessage.warning('书名和作者不能为空')
    return
  }

  if (isEdit.value) {
    const index = books.value.findIndex((b) => b.id === form.id)
    if (index !== -1) {
      books.value[index] = { ...form }
    }
    ElMessage.success('修改成功')
  } else {
    const maxId = books.value.length
      ? Math.max(...books.value.map((b) => b.id))
      : 0
    books.value.push({ ...form, id: maxId + 1 })
    ElMessage.success('添加成功')
  }

  dialogVisible.value = false
}

function removeBook(id) {
  books.value = books.value.filter((b) => b.id !== id)
  // 删除后如果当前页已空，回退到最后一页
  const maxPage = Math.max(1, Math.ceil(total.value / pageSize.value))
  if (currentPage.value > maxPage) currentPage.value = maxPage
  ElMessage.success('删除成功')
}
</script>

<template>
  <div>
    <div class="toolbar">
      <el-input v-model="keyword" placeholder="搜索书名" clearable style="width: 240px" />
      <el-button type="primary" @click="openAdd">新增图书</el-button>
    </div>

    <el-table :data="pagedBooks" border style="width: 100%">
      <el-table-column prop="id" label="ID" width="80" />
      <el-table-column prop="title" label="书名" />
      <el-table-column prop="author" label="作者" />
      <el-table-column prop="price" label="价格" width="100" />

      <el-table-column label="状态" width="100">
        <template #default="{ row }">
          <el-tag :type="row.status === 1 ? 'success' : 'info'">
            {{ row.status === 1 ? '在售' : '下架' }}
          </el-tag>
        </template>
      </el-table-column>

      <el-table-column label="操作" width="160">
        <template #default="{ row }">
          <el-button link type="primary" @click="openEdit(row)">编辑</el-button>
          <el-popconfirm title="确定删除这本书吗？" @confirm="removeBook(row.id)">
            <template #reference>
              <el-button link type="danger">删除</el-button>
            </template>
          </el-popconfirm>
        </template>
      </el-table-column>
    </el-table>

    <el-pagination v-model:current-page="currentPage" :page-size="pageSize" :total="total"
      layout="prev, pager, next, total" class="pager" />

    <el-dialog v-model="dialogVisible" :title="isEdit ? '编辑图书' : '新增图书'" width="420px">
      <el-form label-width="60px">
        <el-form-item label="书名">
          <el-input v-model="form.title" placeholder="请输入书名" />
        </el-form-item>
        <el-form-item label="作者">
          <el-input v-model="form.author" placeholder="请输入作者" />
        </el-form-item>
        <el-form-item label="价格">
          <el-input-number v-model="form.price" :min="0" />
        </el-form-item>
        <el-form-item label="状态">
          <el-switch v-model="form.status" :active-value="1" :inactive-value="0" active-text="在售" inactive-text="下架" />
        </el-form-item>
      </el-form>

      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="saveBook">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<style scoped>
.toolbar {
  display: flex;
  gap: 12px;
  margin-bottom: 16px;
}

.pager {
  margin-top: 16px;
  justify-content: flex-end;
}
</style>