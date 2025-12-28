const express = require('express');
const cors = require('cors');
const usuariosRoutes = require('./routes/usuarios.routes');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/usuarios', usuariosRoutes);

app.listen(3003, () => {
  console.log('Usuarios Service corriendo en http://localhost:3003');
});
