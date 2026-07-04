import { FastifyInstance } from 'fastify';
import { AppDataSource } from '../data-source';
import { Product } from '../entity/Product';
import { DeliveryZone } from '../entity/DeliveryZone';
import { Order } from '../entity/Order';
import { OrderItem } from '../entity/OrderItem';
import { User } from '../entity/User';

export async function checkoutRoutes(server: FastifyInstance) {
    const productRepository = AppDataSource.getRepository(Product);
    const zoneRepository = AppDataSource.getRepository(DeliveryZone);
    const orderRepository = AppDataSource.getRepository(Order);
    const userRepository = AppDataSource.getRepository(User);

    server.post('/', async (request, reply) => {
        // Assume user is authenticated and passed in req.user (simplified here)
        const { userId, cartItems, zoneId, paymentMethod } = request.body as any;

        const user = await userRepository.findOneBy({ id: userId });
        if (!user) return reply.status(404).send({ error: 'User not found' });

        const zone = await zoneRepository.findOneBy({ id: zoneId });
        if (!zone) return reply.status(404).send({ error: 'Delivery zone not found' });

        let subtotal = 0;
        const orderItems: OrderItem[] = [];

        for (const item of cartItems) {
            const product = await productRepository.findOneBy({ id: item.productId });
            if (!product) continue;
            
            if (product.stock < item.quantity) {
                 return reply.status(400).send({ error: `Insufficient stock for ${product.name}` });
            }

            const orderItem = new OrderItem();
            orderItem.product = product;
            orderItem.quantity = item.quantity;
            orderItem.price = product.price;

            subtotal += product.price * item.quantity;
            orderItems.push(orderItem);
        }

        const deliveryFee = Number(zone.fee);
        const total = subtotal + deliveryFee;

        const order = new Order();
        order.user = user;
        order.deliveryZone = zone;
        order.items = orderItems;
        order.subtotal = subtotal;
        order.deliveryFee = deliveryFee;
        order.total = total;
        order.paymentMethod = paymentMethod;

        // Payment Processing Stub
        let paymentStatus = 'pending';
        let paymentResponse = {};
        
        if (paymentMethod === 'paymob') {
            // Stub: Call Paymob API
            paymentStatus = 'paid';
            paymentResponse = { gateway: 'paymob', transactionId: 'PAYMOB-12345' };
        } else if (paymentMethod === 'stripe') {
            // Stub: Call Stripe API
            paymentStatus = 'paid';
            paymentResponse = { gateway: 'stripe', transactionId: 'STRIPE-98765' };
        } else {
            paymentStatus = 'pending'; // Cash on Delivery
        }

        order.status = paymentStatus;

        await orderRepository.save(order);

        // Optional: Reduce product stock
        for (const item of orderItems) {
            item.product.stock -= item.quantity;
            await productRepository.save(item.product);
        }

        return reply.status(201).send({
            message: 'Checkout successful',
            orderId: order.id,
            total,
            payment: paymentResponse
        });
    });

    server.get('/zones', async (request, reply) => {
        const zones = await zoneRepository.find();
        return zones;
    });
}
