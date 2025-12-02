const fp = require('fastify-plugin');
const fastifyMysql = require('@fastify/mysql');

module.exports = fp(async (fastify) => {
  const config = {
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'primus',
    port: Number(process.env.DB_PORT) || 3306,
    connectionLimit: 10,
  };

  await fastify.register(fastifyMysql, {
    promise: true,
    ...config,
  });

  fastify.log.info('MySQL plugin registrado com sucesso');
});
