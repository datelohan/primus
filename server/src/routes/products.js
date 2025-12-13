const {
  listProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
  productBodySchema,
} = require('../controllers/products');

async function routes(fastify) {
  fastify.get('/', async () => {
    return listProducts(fastify);
  });

  fastify.get('/:id', async (request, reply) => {
    const id = Number(request.params.id);
    const product = await getProduct(fastify, id);
    if (!product) {
      reply.code(404).send({ message: 'Produto não encontrado' });
      return;
    }
    return product;
  });

  fastify.post(
    '/',
    { preHandler: [fastify.authorizeAdmin] },
    async (request, reply) => {
      try {
        const product = await createProduct(fastify, request.body);
        reply.code(201);
        return product;
      } catch (err) {
        request.log.error(err);
        reply.code(err.statusCode || 400).send({ message: err.message });
      }
    }
  );

  fastify.put(
    '/:id',
    { preHandler: [fastify.authorizeAdmin] },
    async (request, reply) => {
      const id = Number(request.params.id);
      try {
        productBodySchema.partial().parse(request.body);
        const product = await updateProduct(fastify, id, request.body);
        if (!product) {
          reply.code(404).send({ message: 'Produto não encontrado' });
          return;
        }
        return product;
      } catch (err) {
        request.log.error(err);
        reply.code(err.statusCode || 400).send({ message: err.message });
      }
    }
  );

  fastify.delete(
    '/:id',
    { preHandler: [fastify.authorizeAdmin] },
    async (request, reply) => {
      const id = Number(request.params.id);
      await deleteProduct(fastify, id);
      reply.code(204);
    }
  );
}

module.exports = routes;
