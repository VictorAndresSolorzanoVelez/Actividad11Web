const express = require('express');
const cors = require('cors');
const productosRoutes = require('./routes/productos.routes');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/productos', productosRoutes);

app.listen(3001, () => {
  console.log('Productos Service corriendo en http://localhost:3001');
});
