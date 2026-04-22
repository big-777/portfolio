import Fastify from 'fastify';
import cors from '@fastify/cors';

import userRoutes from './routes/users.js';
import chamadosRoutes from './routes/chamados.js';

const app = Fastify();

await app.register(cors);
await app.register(userRoutes);
await app.register(chamadosRoutes);

app.listen({ port: 3000 }, () => {
  console.log('Servidor rodando em http://localhost:3000');
});