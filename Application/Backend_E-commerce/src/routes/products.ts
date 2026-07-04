import { FastifyInstance } from 'fastify';
import { AppDataSource } from '../data-source';
import { Product } from '../entity/Product';

export async function productRoutes(server: FastifyInstance) {
    const productRepository = AppDataSource.getRepository(Product);

    server.get('/', async (request, reply) => {
        const products = await productRepository.find();
        return products;
    });

    server.post('/', async (request, reply) => {
        const { name, description, price, imageUrl, stock } = request.body as any;

        const product = new Product();
        product.name = name;
        product.description = description;
        product.price = price;
        product.imageUrl = imageUrl;
        product.stock = stock;

        await productRepository.save(product);

        return reply.status(201).send(product);
    });

    server.get('/:id', async (request, reply) => {
        const { id } = request.params as any;
        const product = await productRepository.findOneBy({ id });
        if (!product) {
            return reply.status(404).send({ error: 'Product not found' });
        }
        return product;
    });
}
