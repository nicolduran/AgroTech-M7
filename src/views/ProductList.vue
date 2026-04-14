<template>
  <div class="gallery-container">
    <!-- Requerimiento Lección 2: Gestión de carga -->
    <v-row v-if="cargando" justify="center" align="center" style="min-height: 400px;">
      <v-progress-circular indeterminate color="blue" size="64"></v-progress-circular>
      <p class="ml-4">Cargando catálogo tecnológico...</p>
    </v-row>

    <!-- Requerimiento Lección 2: Gestión de errores -->
    <v-alert v-else-if="error" type="error" variant="tonal" class="ma-10">
      {{ error }}
    </v-alert>

    <!-- Galería de Productos -->
    <div v-else class="gallery">
      <ProductCard 
        v-for="item in productos" 
        :key="item.id" 
        :producto="item" 
      />
    </div>
  </div>
</template>

<script>
import ProductCard from '../components/ProductCard.vue'
import axios from 'axios' // Importamos la librería instalada

export default {
  components: { ProductCard },
  data() {
    return {
      productos: [],    // Lista vacía al inicio
      cargando: true,   // Variable de control de carga
      error: null       // Variable de control de error
    }
  },
  // IMPLEMENTACIÓN LECCIÓN 1: Ciclo de vida
  mounted() {
    this.obtenerProductos();
  },
  methods: {
    // IMPLEMENTACIÓN LECCIÓN 2: Consumo de datos con Axios
    async obtenerProductos() {
      try {
        this.cargando = true;
        // Buscamos el archivo que creamos en el Paso 1
        const respuesta = await axios.get('/productos.json');
        this.productos = respuesta.data;
      } catch (err) {
        this.error = "No se pudo conectar con la base de datos de AgroTech. Verifique su conexión.";
        console.error("Detalle del error:", err);
      } finally {
        // Quitamos el spinner de carga pase lo que pase
        this.cargando = false;
      }
    }
  }
}
</script>

<style scoped>
.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 25px;
  padding: 40px 0;
}
</style>