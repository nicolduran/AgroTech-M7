<template>
  <!-- color con transparencia (0.8) y efecto blur -->
  <v-app-bar 
    color="rgba(15, 23, 42, 0.8)" 
    flat 
    style="backdrop-filter: blur(12px); border-bottom: 1px solid rgba(56, 189, 248, 0.3);"
  >
    <v-container class="d-flex align-center">
      <v-app-bar-title class="text-blue-lighten-2 font-weight-black">
        AGROTECH
      </v-app-bar-title>

      <v-spacer></v-spacer>

      <!-- Botones de Navegación -->
      <v-btn variant="text" prepend-icon="mdi-home">Inicio</v-btn>
      
      <v-btn variant="text" prepend-icon="mdi-email">Contacto</v-btn>
      
      <!-- Ubicación con enlace a Google Maps (Pelarco) -->
      <v-btn 
        variant="text" 
        prepend-icon="mdi-map-marker"
        href="https://google.com"
        target="_blank"
      >
        Pelarco
      </v-btn>

      <!-- Carrito de Compras con Badge (para Lecciones futuras) -->
      <v-btn icon class="ml-2">
        <v-badge content="0" color="green">
          <v-icon>mdi-cart</v-icon>
        </v-badge>
      </v-btn>
    </v-container>
  </v-app-bar>
</template>

<script>
export default {
  name: 'HeaderComponent'
}
</script>