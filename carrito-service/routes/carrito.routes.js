/*const express = require('express');
const router = express.Router();
const pool = require('../db');

async function obtenerOCrearCarrito(usuarioId) {
  const carrito = await pool.query(
    'SELECT * FROM carrito WHERE usuario_id = $1',
    [usuarioId]
  );

  if (carrito.rows.length > 0) {
    return carrito.rows[0].id;
  }

  const nuevo = await pool.query(
    'INSERT INTO carrito (usuario_id) VALUES ($1) RETURNING id',
    [usuarioId]
  );

  return nuevo.rows[0].id;
}


router.post('/agregar', async (req, res) => {
  const { usuarioId, productoId, cantidad } = req.body;

  try {
    const carritoId = await obtenerOCrearCarrito(usuarioId);

    const item = await pool.query(
      'SELECT * FROM carrito_items WHERE carrito_id = $1 AND producto_id = $2',
      [carritoId, productoId]
    );

    if (item.rows.length > 0) {
      await pool.query(
        'UPDATE carrito_items SET cantidad = cantidad + $1 WHERE id = $2',
        [cantidad, item.rows[0].id]
      );
    } else {
      await pool.query(
        'INSERT INTO carrito_items (carrito_id, producto_id, cantidad) VALUES ($1, $2, $3)',
        [carritoId, productoId, cantidad]
      );
    }

    res.json({ message: 'Producto agregado al carrito' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/:usuarioId', async (req, res) => {
  try {
    const { usuarioId } = req.params;

    const result = await pool.query(`
      SELECT ci.id, p.nombre, p.precio, ci.cantidad
      FROM carrito c
      JOIN carrito_items ci ON c.id = ci.carrito_id
      JOIN productos p ON ci.producto_id = p.id
      WHERE c.usuario_id = $1
    `, [usuarioId]);

    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put('/actualizar', async (req, res) => {
  const { itemId, cantidad } = req.body;

  try {
    await pool.query(
      'UPDATE carrito_items SET cantidad = $1 WHERE id = $2',
      [cantidad, itemId]
    );

    res.json({ message: 'Cantidad actualizada' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete('/eliminar/:itemId', async (req, res) => {
  try {
    await pool.query(
      'DELETE FROM carrito_items WHERE id = $1',
      [req.params.itemId]
    );

    res.json({ message: 'Producto eliminado del carrito' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;*/
//////////////////////////////////////////////
/*console.log('🔥 carrito.routes.js cargado');

const express = require('express');
const router = express.Router();
const pool = require('../db'); // <-- tu conexión a PostgreSQL

// 🔹 Obtener carrito por usuario
router.get('/:usuarioId', async (req, res) => {
  const { usuarioId } = req.params;

  try {
    const result = await pool.query(
      `SELECT c.id, p.nombre, p.precio, c.cantidad
       FROM carrito c
       JOIN productos p ON p.id = c.producto_id
       WHERE c.usuario_id = $1`,
      [usuarioId]
    );

    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 🔹 Agregar producto
router.post('/agregar', async (req, res) => {
  const { usuarioId, productoId, cantidad } = req.body;

  try {
    await pool.query(
      `INSERT INTO carrito (usuario_id, producto_id, cantidad)
       VALUES ($1, $2, $3)
       ON CONFLICT (usuario_id, producto_id)
       DO UPDATE SET cantidad = carrito.cantidad + $3`,
      [usuarioId, productoId, cantidad]
    );

    res.json({ message: 'Producto agregado al carrito' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 🔹 Actualizar cantidad
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { cantidad } = req.body;

  try {
    await pool.query(
      'UPDATE carrito SET cantidad = $1 WHERE id = $2',
      [cantidad, id]
    );

    res.json({ message: 'Cantidad actualizada' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 🔹 Eliminar item

router.delete('/:id', async (req, res) => {
  const { id } = req.params;

  try {
    await pool.query(
      'DELETE FROM carrito WHERE id = $1',
      [id]
    );

    res.json({ message: 'Item eliminado' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 🔹 Vaciar carrito COMPLETO
router.delete('/vaciar/:usuarioId', async (req, res) => {
  const { usuarioId } = req.params;

  try {
    await pool.query(
      'DELETE FROM carrito WHERE usuario_id = $1',
      [usuarioId]
    );

    res.json({ message: 'Carrito vaciado' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;*/
/////////////////////////////
console.log('🔥 carrito.routes.js cargado');

const express = require('express');
const router = express.Router();
const pool = require('../db'); // tu conexión PostgreSQL

// 🔹 Obtener todos los items
router.get('/', async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT ci.id, p.nombre, p.precio, ci.cantidad
       FROM carrito_items ci
       JOIN productos p ON p.id = ci.producto_id`
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 🔹 Agregar producto
router.post('/agregar', async (req, res) => {
  const { productoId, cantidad } = req.body;

  try {
    const existing = await pool.query(
      'SELECT * FROM carrito_items WHERE producto_id = $1',
      [productoId]
    );

    if (existing.rows.length > 0) {
      await pool.query(
        'UPDATE carrito_items SET cantidad = cantidad + $1 WHERE producto_id = $2',
        [cantidad, productoId]
      );
    } else {
      await pool.query(
        'INSERT INTO carrito_items (producto_id, cantidad) VALUES ($1, $2)',
        [productoId, cantidad]
      );
    }

    res.json({ message: 'Producto agregado al carrito' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 🔹 Actualizar cantidad
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { cantidad } = req.body;

  try {
    await pool.query(
      'UPDATE carrito_items SET cantidad = $1 WHERE id = $2',
      [cantidad, id]
    );
    res.json({ message: 'Cantidad actualizada' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 🔹 Eliminar item
router.delete('/:id', async (req, res) => {
  const { id } = req.params;

  try {
    await pool.query(
      'DELETE FROM carrito_items WHERE id = $1',
      [id]
    );
    res.json({ message: 'Producto eliminado del carrito' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 🔹 Vaciar carrito
router.delete('/vaciar', async (req, res) => {
  try {
    await pool.query('DELETE FROM carrito_items');
    res.json({ message: 'Carrito vaciado' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
