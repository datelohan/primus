const { login, credentialsSchema } = require('../controllers/auth');

async function routes(fastify) {
  fastify.post('/login', async (request, reply) => {
    try {
      credentialsSchema.parse(request.body);
      return await login(fastify, request.body);
    } catch (err) {
      request.log.error(err);
      reply.code(err.statusCode || 401).send({ message: err.message });
    }
  });
}

module.exports = routes;
