<!-- 
 defineProps：接收父组件传的数据（这里是 books）
defineEmits：声明并向父组件发送事件（这里是 remove）
v-for：把 books 循环成列表
emit('remove', id)：喊父组件「删这本书」
数据向下、事件向上，子组件不直接改父数据
bug：filteredBook 不存在，改成 books
 -->

<script setup>
    defineProps({
        books:{
          type:Array,
          required:true  
        }
    })

    const emit = defineEmits(['remove'])
</script>

<template>
    <ul>
        <li v-for="book in books" :key="book.id">
            {{ book.title }} - {{ book.author }}
            <button @click="emit('remove', book.id)">删除</button>
        </li>

    </ul>

        <p v-if="books.length === 0">没有找到书</p>

</template>

<style scoped>
li{
    margin: 8px 0;

}
</style>