const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// 🌟 CONFIGURACIÓN DE CORS DETALLADA PARA EVITAR EL BLOQUEO DE PREFLIGHT
app.use(cors({
  origin: '*', // Permite que cualquier origen (como StackBlitz) se conecte
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Habilitar la lectura de JSON JSON después de pasar el filtro CORS
app.use(express.json());


// 1. ESCUCHAR EL PUERTO (Express)
app.listen(PORT, () => {
  console.log(`🚀 Servidor Express ordenado corriendo en http://localhost:${PORT}`);
});

// 2. TU CADENA DE CONEXIÓN REAL (INTACTA)
const mongoURI = 'mongodb://user_node_cafe:8EaAC1r9o6x55SAB@ac-y74sgvr-shard-00-00.psfiri8.mongodb.net:27017,ac-y74sgvr-shard-00-01.psfiri8.mongodb.net:27017,ac-y74sgvr-shard-00-02.psfiri8.mongodb.net:27017/practicas_db?ssl=true&replicaSet=atlas-uuft8f-shard-0&authSource=admin&retryWrites=true&w=majority&appName=Cluster0';

// 3. CONEXIÓN A MONGODB ATLAS
console.log('Intentando conectar a MongoDB Atlas...');
mongoose
  .connect(mongoURI)
  .then(() => console.log('✅ Conectado con éxito a la base de datos REAL MongoDB Atlas'))
  .catch((err) => console.error('❌ Error al conectar a MongoDB:', err));

// ================= ENLAZAR RUTAS DISTRIBUIDAS =================
// Esto importa de golpe la prueba de conexión, el login y el registro
app.use('/api', require('./routes/auth'));
// ===============================================================