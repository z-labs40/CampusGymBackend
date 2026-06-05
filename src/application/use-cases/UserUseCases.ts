import { AppDataSource } from '../../infrastructure/database';
import { User } from '../../adapters/models/User';

export class UserUseCases {
    async getMe(userId: string) {
        const userRepository = AppDataSource.getRepository(User);
        const user = await userRepository.findOne({
            where: { id: userId },
            select: { id: true, name: true, email: true, role: true, rollNumber: true, avatarUri: true, createdAt: true },
        });

        if (!user) {
            throw new Error('User not found');
        }

        return user;
    }

    async updateMe(userId: string, data: Partial<User>) {
        const userRepository = AppDataSource.getRepository(User);
        const user = await userRepository.findOne({ where: { id: userId } });

        if (!user) {
            throw new Error('User not found');
        }

        user.name = data.name || user.name;
        user.rollNumber = data.rollNumber || user.rollNumber;
        
        if (data.avatarUri) {
            user.avatarUri = data.avatarUri;
        }

        await userRepository.save(user);

        return {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
            rollNumber: user.rollNumber,
            avatarUri: user.avatarUri,
        };
    }
}
