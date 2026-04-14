<template>
  <v-app theme="dark"> <!-- 'theme="dark"' aplica el modo oscuro de Vuetify -->
    <Header />
    
    <v-main> <!-- 'v-main' calcula automáticamente el espacio de la Navbar -->
      <v-container>
        <ProductList />
      </v-container>
    </v-main>

    <Footer />
  </v-app>
</template>

<script>
import Header from './components/Header.vue'
import Footer from './components/Footer.vue'
import ProductList from './views/ProductList.vue'

export default {
  components: {
    Header,
    ProductList,
    Footer
  }
}
</script>