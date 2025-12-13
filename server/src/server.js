require('dotenv').config();
const Fastify = require('fastify');
const cors = require('@fastify/cors');
const jwt = require('@fastify/jwt');

const dbPlugin = require('./plugins/db');
const productsRoutes = require('./routes/products');
const inventoryRoutes = require('./routes/inventory');
const authRoutes = require('./routes/auth');

const app = Fastify({
  logger: true,
});

// Simple auth decorators using JWT
app.decorate('authenticate', async (request, reply) => {
  try {
    await request.jwtVerify();
  } catch (err) {
    reply.code(401).send({ message: 'Não autorizado' });
  }
});

app.decorate('authorizeAdmin', async (request, reply) => {
  try {
    await request.jwtVerify();
    if (request.user?.role !== 'admin') {
      reply.code(403).send({ message: 'Acesso negado' });
    }
  } catch (err) {
    reply.code(401).send({ message: 'Não autorizado' });
  }
});

async function buildServer() {
  await app.register(cors, { origin: true });
  await app.register(jwt, {
    secret: process.env.JWT_SECRET || 'primus-dev-secret',
  });
  await app.register(dbPlugin);

  app.get('/health', async () => ({ status: 'ok', service: 'primus-api' }));

  app.register(authRoutes, { prefix: '/auth' });
  app.register(productsRoutes, { prefix: '/products' });
  app.register(inventoryRoutes, { prefix: '/inventory' });

  const port = process.env.PORT || 3333;
  const host = process.env.HOST || '0.0.0.0';

  try {
    await app.listen({ port, host });
    app.log.info(`Server running on http://${host}:${port}`);
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
}

buildServer();

module.exports = app;
