<template>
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
  // Las 'props' permiten que el padre le pase los datos a esta tarjeta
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
/* Estilos específicos para la tarjeta */
.tarjeta-tech {
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 12px;
  overflow: hidden;
  transition: 0.3s;
}
.tarjeta-tech:hover {
  transform: translateY(-5px);
  border-color: #38bdf8;
}
/* Contenedor de la imagen para asegurar el tamaño */
.image-box {
  width: 100%;
  height: 180px; /* Altura fija para todas las tarjetas */
  background-color: #0f172a; /* Fondo oscuro por si la imagen es transparente */
  border-radius: 8px;
  overflow: hidden; /* Corta lo que sobresalga */
  margin-bottom: 15px;
}

.image-box img {
  width: 100%;
  height: 100%;
  /* El truco mágico: ajusta la foto al contenedor sin deformarla */
  object-fit: cover; 
  /* Si prefieres ver la foto completa aunque queden espacios negros, usa: 
     object-fit: contain; */
  transition: transform 0.5s ease;
}

/* Efecto visual opcional al pasar el mouse */
.card-agrotech:hover .image-box img {
  transform: scale(1.1); /* Zoom suave a la imagen */
}
.btn-especificaciones:hover { background: #38bdf8; color: #0f172a; }
</style>