const { z } = require('zod');

const credentialsSchema = z.object({
  email: z.string().email(),
  password: z.string().min(4),
});

async function login(fastify, body) {
  const data = credentialsSchema.parse(body);
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@primus.com';
  const adminPassword = process.env.ADMIN_PASSWORD || 'primus123';

  if (data.email !== adminEmail || data.password !== adminPassword) {
    const error = new Error('Credenciais inválidas');
    error.statusCode = 401;
    throw error;
  }

  const token = fastify.jwt.sign({ email: data.email, role: 'admin' }, { expiresIn: '2h' });
  return { token, user: { email: data.email, role: 'admin' } };
}

async function me(request) {
  // request.user é preenchido pelo fastify-jwt após jwtVerify
  return { user: request.user };
}

module.exports = { login, credentialsSchema, me };
