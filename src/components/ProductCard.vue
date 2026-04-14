<template>
  <main class="catalogo">
    <!-- Usamos el componente ProductCard para cada item -->
    <ProductCard 
      v-for="item in inventario" 
      :key="item.id" 
      :producto="item" 
    />
  </main>
</template>

<script>
import ProductCard from '../components/ProductCard.vue';

export default {
  components: { ProductCard },
  // Aquí irá la lógica de Vuex o Axios para llenar "inventario"
}
</script>