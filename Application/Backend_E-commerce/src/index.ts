import Fastify, { FastifyInstance } from 'fastify';
import dotenv from 'dotenv';
import * as dataSource from './data-source';

dotenv.config();

const server: FastifyInstance = Fastify({
  logger: true
});

import { authRoutes } from './routes/auth';
import { productRoutes } from './routes/products';
import { checkoutRoutes } from './routes/checkout';

server.get('/ping', async (request, reply) => {
  return { msg: 'pong' };
});

server.register(authRoutes, { prefix: '/api/auth' });
server.register(productRoutes, { prefix: '/api/products' });
server.register(checkoutRoutes, { prefix: '/api/checkout' });

const start = async () => {
  try {
    // Initialize TypeORM Database Connection
    await dataSource.AppDataSource.initialize();
    server.log.info('Data Source has been initialized!');

    const port = parseInt(process.env.PORT || '3000', 10);
    await server.listen({ port, host: '0.0.0.0' });
    server.log.info(`Server listening on port ${port}`);
  } catch (err) {
    server.log.error(err);
    process.exit(1);
  }
};

start();
