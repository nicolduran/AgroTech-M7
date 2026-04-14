<template>
  <v-container>
    <h2 class="text-h4 mb-6 text-blue-lighten-2">Catálogo AgroTech</h2>

    <!-- FILTRO POR CATEGORÍA (Requerimiento Lección 2) -->
    <v-row class="mb-6">
      <v-col cols="12" sm="6" md="4">
        <v-select
          v-model="categoriaSeleccionada"
          :items="categorias"
          label="Filtrar por categoría"
          variant="outlined"
          color="blue"
          density="comfortable"
          clearable
        ></v-select>
      </v-col>
    </v-row>

    <!-- Estados de Carga y Error -->
    <v-row v-if="cargando" justify="center" align="center" style="min-height: 200px;">
      <v-progress-circular indeterminate color="blue"></v-progress-circular>
    </v-row>

    <v-alert v-else-if="error" type="error" variant="tonal">{{ error }}</v-alert>

    <!-- Galería Filtrada -->
    <div v-else class="gallery">
      <ProductCard 
        v-for="item in productosFiltrados" 
        :key="item.id" 
        :producto="item" 
      />
    </div>

    <!-- Mensaje si no hay resultados -->
    <v-alert v-if="productosFiltrados.length === 0 && !cargando" type="info" variant="text">
      No hay productos disponibles en esta categoría tecnológica.
    </v-alert>
  </v-container>
</template>

<script>
import ProductCard from '../components/ProductCard.vue'
import axios from 'axios'

export default {
  components: { ProductCard },
  data() {
    return {
      productos: [],
      categoriaSeleccionada: null, // Almacena el filtro actual
      cargando: true,
      error: null,
      // Lista de categorías para el selector
      categorias: ['Drones', 'Sensores', 'Riego', 'Software', 'Monitoreo', 'Energía']
    }
  },
  computed: {
    // LÓGICA DE FILTRADO (Lección 2)
    productosFiltrados() {
      if (!this.categoriaSeleccionada) {
        return this.productos; // Si no hay filtro, muestra todos
      }
      return this.productos.filter(p => p.categoria === this.categoriaSeleccionada);
    }
  },
  mounted() {
    this.obtenerProductos();
  },
  methods: {
    async obtenerProductos() {
      try {
        this.cargando = true;
        const respuesta = await axios.get('/productos.json');
        this.productos = respuesta.data;
      } catch (err) {
        this.error = "Error al conectar con la base de datos.";
      } finally {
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
}
</style>