<script setup>
import { ref, computed, watch } from 'vue'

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
    </el-table>

    <el-pagination
      v-model:current-page="currentPage"
      :page-size="pageSize"
      :total="total"
      layout="prev, pager, next, total"
      class="pager"
    />
  </div>
</template>

<style scoped>
.toolbar {
  margin-bottom: 16px;
}
.pager {
  margin-top: 16px;
  justify-content: flex-end;
}
</style>