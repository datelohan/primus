const { z } = require('zod');

const productBodySchema = z.object({
  name: z.string().min(2, 'Nome obrigatório'),
  description: z.string().default(''),
  category: z.string().min(2, 'Categoria obrigatória'),
  price: z.number().nonnegative(),
  stock: z.number().int().nonnegative().default(0),
  imageUrl: z.string().url('Imagem precisa ser uma URL').nullable().optional(),
});

async function listProducts(fastify) {
  const [rows] = await fastify.mysql.query(
    'SELECT id, name, description, category, price, stock, image_url AS imageUrl FROM products ORDER BY name ASC'
  );
  return rows;
}

async function getProduct(fastify, id) {
  const [rows] = await fastify.mysql.query(
    'SELECT id, name, description, category, price, stock, image_url AS imageUrl FROM products WHERE id = ? LIMIT 1',
    [id]
  );
  return rows[0] || null;
}

async function createProduct(fastify, body) {
  const data = productBodySchema.parse(body);
  const [result] = await fastify.mysql.query(
    'INSERT INTO products (name, description, category, price, stock, image_url) VALUES (?, ?, ?, ?, ?, ?)',
    [data.name, data.description, data.category, data.price, data.stock ?? 0, data.imageUrl || null]
  );

  return { id: result.insertId, ...data };
}

async function updateProduct(fastify, id, body) {
  const data = productBodySchema.partial().parse(body);
  const fields = [];
  const values = [];

  if (data.name !== undefined) {
    fields.push('name = ?');
    values.push(data.name);
  }
  if (data.description !== undefined) {
    fields.push('description = ?');
    values.push(data.description);
  }
  if (data.category !== undefined) {
    fields.push('category = ?');
    values.push(data.category);
  }
  if (data.price !== undefined) {
    fields.push('price = ?');
    values.push(data.price);
  }
  if (data.stock !== undefined) {
    fields.push('stock = ?');
    values.push(data.stock);
  }
  if (data.imageUrl !== undefined) {
    fields.push('image_url = ?');
    values.push(data.imageUrl || null);
  }

  if (!fields.length) {
    return getProduct(fastify, id);
  }

  values.push(id);
  await fastify.mysql.query(`UPDATE products SET ${fields.join(', ')} WHERE id = ?`, values);

  return getProduct(fastify, id);
}

async function deleteProduct(fastify, id) {
  await fastify.mysql.query('DELETE FROM products WHERE id = ?', [id]);
  return { success: true };
}

module.exports = {
  listProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
  productBodySchema,
};
