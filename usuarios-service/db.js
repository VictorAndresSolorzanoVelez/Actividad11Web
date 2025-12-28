const { Pool } = require('pg');

const pool = new Pool({
  host: 'localhost',
  user: 'postgres',
  password: '123456',
  database: 'carrito',
  port: 5432,
});

pool.connect()
  .then(() => console.log('PostgreSQL conectado - Usuarios'))
  .catch(err => console.error('Error conexión PostgreSQL', err));

module.exports = pool;