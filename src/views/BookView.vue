<script setup>
import { ref, reactive, computed, watch } from 'vue'
import { ElMessage } from 'element-plus'

// 书目与 C 端商城（public/mall）保持一致：
// 首页"好书推荐"12 本 + 热销榜 6 本 + 好书推荐页 5 本 + 详情页相关图书 3 本
const books = ref([
  { id: 1, title: '自渡', author: '向源', price: 4.6, status: 1, cover: '/mall/img/shu.png' },
  { id: 2, title: '技术中的身体', author: '[美]唐·伊德', price: 5, status: 1, cover: '/mall/img/covers/c06.png' },
  { id: 3, title: '燃烧的蜂鸟3 时空追凶1990', author: '法医秦明', price: 16.5, status: 1, cover: '/mall/img/covers/c11.png' },
  { id: 4, title: '痛苦是条虫', author: '麦家', price: 6, status: 1, cover: '/mall/img/covers/c12.png' },
  { id: 5, title: '创业十八年', author: '风中的厂长', price: 21.4, status: 1, cover: '/mall/img/covers/c00.png' },
  { id: 6, title: '知人之明 曾国藩的用人智慧', author: '林乾', price: 26, status: 1, cover: '/mall/img/covers/c13.png' },
  { id: 7, title: '草莽的崛起', author: '戈旭', price: 3, status: 1, cover: '/mall/img/covers/c15.png' },
  { id: 8, title: '暖石斋随笔', author: '冯传友', price: 9.3, status: 1, cover: '/mall/img/covers/c09.png' },
  { id: 9, title: '薛兆丰漫画经济学 原来经济学漫画这么有趣', author: '薛兆丰', price: 15, status: 1, cover: '/mall/img/covers/c16.png' },
  { id: 10, title: '敬天格物：西周虢国玉器精品展', author: '萧山跨湖桥遗址博物馆 / 虢国博物馆 编', price: 228, status: 1, cover: '/mall/img/covers/c07.png' },
  { id: 11, title: '大唐孤勇者：韩愈传', author: '谷曙光', price: 21.2, status: 1, cover: '/mall/img/covers/c03.png' },
  { id: 12, title: '古代中国的传说与崇祀', author: '[瑞典]高本汉', price: 28.19, status: 1, cover: '/mall/img/covers/c01.png' },
  { id: 13, title: '三体', author: '刘慈欣', price: 23, status: 1, cover: '' },
  { id: 14, title: '万历十五年', author: '黄仁宇', price: 19.8, status: 1, cover: '' },
  { id: 15, title: '乡土中国', author: '费孝通', price: 15.6, status: 1, cover: '' },
  { id: 16, title: '小王子', author: '[法]圣埃克苏佩里', price: 12.9, status: 1, cover: '' },
  { id: 17, title: '人类简史', author: '[以]尤瓦尔·赫拉利', price: 26.8, status: 1, cover: '' },
  { id: 18, title: '活着', author: '余华', price: 14.5, status: 1, cover: '' },
  { id: 19, title: '明亡清兴 1618—1662年的战争、外交与博弈', author: '侯杨方', price: 23, status: 1, cover: '/mall/img/covers/c08.png' },
  { id: 20, title: '漫画八面玲珑摆脱自卑高敏感 战胜自我', author: '恒久远 编', price: 6.88, status: 1, cover: '/mall/img/covers/c10.png' },
  { id: 21, title: '我是寨子里长大的女孩 一位90后彝族女性扎十一惹的生命自传', author: '扎十一惹', price: 18.6, status: 1, cover: '/mall/img/covers/c04.png' },
  { id: 22, title: '士变：近代中国的思想转折', author: '罗志田', price: 46.3, status: 1, cover: '/mall/img/covers/c02.png' },
  { id: 23, title: '戴笠与军统秘档解读', author: '孙潇潇', price: 24.07, status: 1, cover: '/mall/img/covers/c05.png' },
  { id: 24, title: '自渡龙头股的道与术', author: '总龙头', price: 31.45, status: 1, cover: '/mall/img/shu.png' },
  { id: 25, title: '自渡+做自己的光 墨多先生作品', author: '邱力非(墨多先生)', price: 68.23, status: 1, cover: '/mall/img/shu.png' },
  { id: 26, title: '自渡 我的躁郁十年', author: '卓安', price: 15, status: 1, cover: '/mall/img/shu.png' },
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
  cover: '',
})

function openAdd() {
  isEdit.value = false
  Object.assign(form, { id: null, title: '', author: '', price: 0, status: 1, cover: '' })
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
      <span class="count">共 {{ total }} 本 · 与商城在售书目同步</span>
    </div>

    <el-table :data="pagedBooks" border style="width: 100%">
      <el-table-column prop="id" label="ID" width="60" />

      <el-table-column label="封面" width="80">
        <template #default="{ row }">
          <el-image v-if="row.cover" :src="row.cover" fit="cover" class="cover" :preview-src-list="[row.cover]"
            preview-teleported />
          <div v-else class="cover cover-fallback">{{ row.title.slice(0, 1) }}</div>
        </template>
      </el-table-column>

      <el-table-column prop="title" label="书名" min-width="220" show-overflow-tooltip />
      <el-table-column prop="author" label="作者" width="160" show-overflow-tooltip />

      <el-table-column label="价格" width="100">
        <template #default="{ row }">
          <span class="price">¥{{ row.price.toFixed(2) }}</span>
        </template>
      </el-table-column>

      <el-table-column label="状态" width="90">
        <template #default="{ row }">
          <el-tag :type="row.status === 1 ? 'success' : 'info'">
            {{ row.status === 1 ? '在售' : '下架' }}
          </el-tag>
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
    </el-table>

    <el-pagination v-model:current-page="currentPage" :page-size="pageSize" :total="total"
      layout="prev, pager, next, total" class="pager" />

    <el-dialog v-model="dialogVisible" :title="isEdit ? '编辑图书' : '新增图书'" width="460px">
      <el-form label-width="60px">
        <el-form-item label="书名">
          <el-input v-model="form.title" placeholder="请输入书名" />
        </el-form-item>
        <el-form-item label="作者">
          <el-input v-model="form.author" placeholder="请输入作者" />
        </el-form-item>
        <el-form-item label="价格">
          <el-input-number v-model="form.price" :min="0" :precision="2" />
        </el-form-item>
        <el-form-item label="封面">
          <el-input v-model="form.cover" placeholder="图片路径，可留空（如 /mall/img/covers/c00.png）" />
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

.pager {
  margin-top: 16px;
  justify-content: flex-end;
}
</style>