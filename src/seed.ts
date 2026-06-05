import dotenv from 'dotenv';
dotenv.config();

import 'reflect-metadata';
import bcrypt from 'bcryptjs';
import { AppDataSource, initializeDatabase } from './infrastructure/database';
import { User } from './adapters/models/User';
import { UserRole } from './shared/enums';
import { Logger } from './shared/logger';

const seedAdmin = async () => {
    Logger.info('Starting Database Seed...');
    await initializeDatabase();

    const userRepository = AppDataSource.getRepository(User);

    const adminEmail = process.env.ADMIN_EMAIL || 'admin@campusfit.com';
    const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';

    // Check if admin already exists
    const existingAdmin = await userRepository.findOne({ where: { email: adminEmail } });

    if (existingAdmin) {
        Logger.info(`Admin user already exists with email: ${adminEmail}`);
        process.exit(0);
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(adminPassword, salt);

    const adminUser = userRepository.create({
        name: 'Super Admin',
        email: adminEmail,
        password: hashedPassword,
        role: UserRole.ADMIN,
    });

    await userRepository.save(adminUser);
    
    Logger.info(`✅ Admin user seeded successfully!`);
    Logger.info(`Email: ${adminEmail}`);
    Logger.info(`Password: ${adminPassword}`);

    process.exit(0);
};

seedAdmin().catch((error) => {
    Logger.error(`Error seeding admin: ${error}`);
    process.exit(1);
});
