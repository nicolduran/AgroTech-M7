<template>
  <!-- He unificado el nombre a 'card-agrotech' -->
  <div class="card-agrotech">
    <div class="image-box">
      <img :src="producto.imagen" :alt="producto.nombre">
    </div>
      
    <div class="info">
      <span class="badge">{{ producto.categoria }}</span>
      <h3>{{ producto.nombre }}</h3>
      <p class="precio">${{ producto.precio.toLocaleString() }}</p>
      <button @click="verDetalle" class="btn-especificaciones">
        Especificaciones
      </button>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    producto: Object
  },
  methods: {
    verDetalle() {
      alert(`Cargando especificaciones técnicas de: ${this.producto.nombre}`);
    }
  }
}
</script>

<style scoped>
.card-agrotech {
  background: #1e293b;
  border-radius: 12px;
  overflow: hidden;
  transition: 0.3s;
  padding: 15px; /* Espacio interno */
  
  /* ESTO ES LO QUE BUSCABAS: Margen de color (Borde de contraste) */
  border: 2px solid #38bdf8; 
  margin-bottom: 20px; /* Espacio entre tarjetas */
}

.card-agrotech:hover {
  transform: translateY(-5px);
  border-color: #4ade80; /* El borde cambia a verde al pasar el mouse */
  box-shadow: 0 10px 20px rgba(56, 189, 248, 0.2);
}

.image-box {
  width: 100%;
  height: 180px; 
  background-color: #0f172a; 
  border-radius: 8px;
  overflow: hidden; 
  margin-bottom: 15px;
}

.image-box img {
  width: 100%;
  height: 100%;
  object-fit: cover; 
  transition: transform 0.5s ease;
}

.card-agrotech:hover .image-box img {
  transform: scale(1.1);
}

/* Estilos extra para que el contenido se vea bien con el nuevo borde */
.badge {
  background: #38bdf8;
  color: #0f172a;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 0.8rem;
  font-weight: bold;
}

h3 { margin: 10px 0; color: white; }

.precio {
  color: #4ade80;
  font-size: 1.2rem;
  font-weight: bold;
}

.btn-spec {
  width: 100%;
  background: transparent;
  border: 1px solid #38bdf8;
  color: #38bdf8;
  padding: 8px;
  cursor: pointer;
  border-radius: 5px;
  transition: 0.3s;
}

.btn-especificaciones:hover { 
  background: #38bdf8; 
  color: #0f172a; 
}
</style>