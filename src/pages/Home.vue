<template>
  <div class="container py-4">
    <div class="row">
      <div>
        <h1 class="mb-4 border-bottom">📚 Mini Book Store</h1>

        <div class="books">
          <Card v-for="book in books" :key="book.id" :book="book" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { books } from "../data/books";
import Card from "@/components/Card.vue";
</script>

<style scoped>
.books {
  display: flex;
  gap: 20px;
}
</style>
