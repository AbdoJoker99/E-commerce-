import { FastifyInstance } from 'fastify';
import { AppDataSource } from '../data-source';
import { User } from '../entity/User';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'supersecret';

export async function authRoutes(server: FastifyInstance) {
    const userRepository = AppDataSource.getRepository(User);

    server.post('/register', async (request, reply) => {
        const { firstName, lastName, email, password } = request.body as any;

        const existingUser = await userRepository.findOneBy({ email });
        if (existingUser) {
            return reply.status(400).send({ error: 'Email already exists' });
        }

        const passwordHash = await bcrypt.hash(password, 10);

        const user = new User();
        user.firstName = firstName;
        user.lastName = lastName;
        user.email = email;
        user.passwordHash = passwordHash;

        await userRepository.save(user);

        return reply.status(201).send({ message: 'User registered successfully' });
    });

    server.post('/login', async (request, reply) => {
        const { email, password } = request.body as any;

        const user = await userRepository.findOneBy({ email });
        if (!user) {
            return reply.status(401).send({ error: 'Invalid credentials' });
        }

        const isMatch = await bcrypt.compare(password, user.passwordHash);
        if (!isMatch) {
            return reply.status(401).send({ error: 'Invalid credentials' });
        }

        const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: '1d' });

        return { token, user: { id: user.id, firstName: user.firstName, email: user.email, role: user.role } };
    });
}
