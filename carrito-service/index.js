const express = require('express');
const cors = require('cors');
const carritoRoutes = require('./routes/carrito.routes');

const app = express();

app.use(cors());
app.use(express.json());

console.log('🚀 Registrando rutas de carrito');
app.use('/api/carrito', carritoRoutes);

app.listen(3002, () => {
  console.log('Carrito Service corriendo en http://localhost:3002');
});
