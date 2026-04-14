<template>
  <div class="gallery">
    <!-- v-for crea las 10 tarjetas automáticamente -->
    <ProductCard 
      v-for="item in productos" 
      :key="item.id" 
      :producto="item" 
    />
  </div>
</template>

<script>
import ProductCard from '../components/ProductCard.vue'

export default {
  components: { ProductCard },
  data() {
    return {
      productos: [
        { id: 1, nombre: "Dron Fumigador T40", precio: 12000000, categoria: "Drones", imagen: "/img/DronFumigadorT40.jpg" },
        { id: 2, nombre: "Sensor Humedad LoRa", precio: 85000, categoria: "Sensores", imagen: "/img/SensorHumedadLoRa.jpg" },
        { id: 3, nombre: "Estación Clima Pro", precio: 450000, categoria: "Estaciones", imagen: "/img/EstaciondeclimaPro.jpg" },
        { id: 4, nombre: "Válvula de Riego WiFi", precio: 32000, categoria: "Riego", imagen: "/img/Valvuladeriego.jpg" },
        { id: 5, nombre: "Cámara Multiespectral", precio: 1500000, categoria: "Drones", imagen: "/img/CamaraMultiespectral.jpg" },
        { id: 6, nombre: "Gateway IoT Industrial", precio: 220000, categoria: "Redes", imagen: "/img/GatewayIoTIndustrial.jpg" },
        { id: 7, nombre: "Analizador Suelo NPK", precio: 180000, categoria: "Sensores", imagen: "/img/AnalizadorSueloNPK.jpg" },
        { id: 8, nombre: "Kit Solar Autoconsumo", precio: 650000, categoria: "Energía", imagen: "/img/KitSolarAutoconsumo.jpg" },
        { id: 9, nombre: "Rastreador GPS Tractor", precio: 55000, categoria: "Seguridad", imagen: "/img/RastreadorGPSTractor.jpg" },
        { id: 10, nombre: "Licencia Software Agro", precio: 15000, categoria: "Software", imagen: "/img/LicenciaSoftwareAgro.jpg" }
      ]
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