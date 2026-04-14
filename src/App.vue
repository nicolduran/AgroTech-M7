<template>
  <div id="app-container">
    <Header /> <!-- Tu encabezado de AgroTech -->
    <ProductList /> <!-- Tu galería de productos -->
  </div>
</template>

<script>
import Header from './components/Header.vue'
import ProductList from './views/ProductList.vue'

export default {
  components: {
    Header,
    ProductList
  }
}
</script>