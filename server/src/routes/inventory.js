const {
  getInventorySummary,
  createStockMovement,
  listMovements,
  movementSchema,
} = require('../controllers/inventory');

async function routes(fastify) {
  fastify.get(
    '/',
    { preHandler: [fastify.authorizeAdmin] },
    async () => {
      return getInventorySummary(fastify);
    }
  );

  fastify.get(
    '/movements',
    { preHandler: [fastify.authorizeAdmin] },
    async (request) => {
      const productId = request.query.productId ? Number(request.query.productId) : undefined;
      return listMovements(fastify, productId);
    }
  );

  fastify.post(
    '/movements',
    { preHandler: [fastify.authorizeAdmin] },
    async (request, reply) => {
      try {
        movementSchema.parse(request.body);
        const result = await createStockMovement(fastify, request.body);
        reply.code(201);
        return result;
      } catch (err) {
        request.log.error(err);
        reply.code(err.statusCode || 400).send({ message: err.message });
      }
    }
  );
}

module.exports = routes;
