const { login, credentialsSchema, me } = require('../controllers/auth');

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

  fastify.get(
    '/me',
    { preHandler: [fastify.authenticate] },
    async (request, reply) => {
      try {
        return await me(request);
      } catch (err) {
        request.log.error(err);
        reply.code(401).send({ message: 'Token inválido' });
      }
    }
  );
}

module.exports = routes;
