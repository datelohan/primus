const { z } = require('zod');

const movementSchema = z.object({
  productId: z.number().int(),
  type: z.enum(['in', 'out']),
  quantity: z.number().int().positive(),
  note: z.string().optional(),
});

async function getInventorySummary(fastify) {
  const [rows] = await fastify.mysql.query(
    `SELECT id, name, category, price, stock, image_url AS imageUrl
     FROM products
     ORDER BY stock DESC, name ASC`
  );
  return rows;
}

async function createStockMovement(fastify, body) {
  const data = movementSchema.parse(body);
  const connection = await fastify.mysql.getConnection();

  try {
    await connection.beginTransaction();

    const [productRows] = await connection.query(
      'SELECT id, stock FROM products WHERE id = ? FOR UPDATE',
      [data.productId]
    );

    if (!productRows.length) {
      throw new Error('Produto não encontrado');
    }

    const currentStock = productRows[0].stock;
    const newStock =
      data.type === 'in' ? currentStock + data.quantity : currentStock - data.quantity;

    if (newStock < 0) {
      throw new Error('Estoque insuficiente para saída');
    }

    await connection.query('UPDATE products SET stock = ? WHERE id = ?', [
      newStock,
      data.productId,
    ]);

    await connection.query(
      'INSERT INTO stock_movements (product_id, type, quantity, note) VALUES (?, ?, ?, ?)',
      [data.productId, data.type, data.quantity, data.note || null]
    );

    await connection.commit();
    return { productId: data.productId, stock: newStock };
  } catch (err) {
    await connection.rollback();
    throw err;
  } finally {
    connection.release();
  }
}

async function listMovements(fastify, productId) {
  const params = [];
  let filter = '';
  if (productId) {
    filter = 'WHERE product_id = ?';
    params.push(productId);
  }

  const [rows] = await fastify.mysql.query(
    `SELECT id, product_id AS productId, type, quantity, note, created_at AS createdAt
     FROM stock_movements
     ${filter}
     ORDER BY created_at DESC
     LIMIT 100`,
    params
  );

  return rows;
}

module.exports = {
  getInventorySummary,
  createStockMovement,
  listMovements,
  movementSchema,
};
