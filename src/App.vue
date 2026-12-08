<template>
  <div>
    <h2>图书清单(共{{ filteredBook.length }}本)</h2>
  <input v-model="keyword" placeholder="搜索书名">
  <hr>

  <input 
    v-model="newTitle"
    placeholder="输入书名"
    @keyup.enter="addBook">
    <button @click="addBook">添加</button>

    <ul >
      <li v-for="book in filteredBook" :key="book.id">
        {{ book.title }} - {{ book.author }}
        <button @click="removeBook(book.id)">删除</button>
      </li>
    </ul>

    <p v-if="filteredBook.length === 0">没有找到书</p>

</div>
</template>

<script setup>
import { ref,computed } from 'vue';

//数据源
const books = ref([
  {id:1,title:'红楼梦',author:'曹雪芹'},
  {id:2,title:'围城',author:'钱钟书'},
  {id:3,title:'活着',author:'余华'},
])

//两个输入框绑定的变量
const keyword = ref('')
const newTitle = ref('')

//搜索：根据keyword自动过滤
const filteredBook = computed(()=>
  books.value.filter(book => book.title.includes(keyword.value))
)

//添加书
function  addBook() {
  const title = newTitle.value.trim()
  if(!title) return
  books.value.push({id:Date.now(),title,author:'未知'})
  newTitle.value = ''
}

//删除书
function removeBook(id){
  books.value = books.value.filter(book => book.id !== id)
}
</script>

<style scoped>

</style>