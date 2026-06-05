import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { AppDataSource } from '../../infrastructure/database';
import { User } from '../../adapters/models/User';
import { UserRole } from '../../shared/enums';
import { config } from '../../config';

export class AuthUseCases {
    private generateToken(id: string) {
        return jwt.sign({ id }, config.jwt.secret, {
            expiresIn: config.jwt.expiresIn as any,
        });
    }

    async signup(data: Partial<User>) {
        const userRepository = AppDataSource.getRepository(User);

        const userExists = await userRepository.findOne({ where: { email: data.email } });
        if (userExists) {
            throw new Error('User already exists');
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(data.password!, salt);

        const user = userRepository.create({
            ...data,
            password: hashedPassword,
            role: data.role || UserRole.STUDENT,
        });

        await userRepository.save(user);

        return {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
            token: this.generateToken(user.id),
        };
    }

    async login(email: string, password: string) {
        const userRepository = AppDataSource.getRepository(User);

        const user = await userRepository.findOne({ where: { email } });
        if (user && (await bcrypt.compare(password, user.password))) {
            return {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
                token: this.generateToken(user.id),
            };
        } else {
            throw new Error('Invalid email or password');
        }
    }
}
