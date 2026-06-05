import { DataSource } from 'typeorm';
import { config } from '../config';
import { User } from '../adapters/models/User';
import { Facility } from '../adapters/models/Facility';
import { Booking } from '../adapters/models/Booking';
import { Logger } from '../shared/logger';

export const AppDataSource = new DataSource({
    type: 'postgres',
    host: config.db.host,
    port: config.db.port,
    username: config.db.username,
    password: config.db.password,
    database: config.db.database,
    ssl: config.db.ssl ? { rejectUnauthorized: false } : false,
    synchronize: true, // Auto-create tables (for development only)
    logging: false,
    entities: [User, Facility, Booking],
    subscribers: [],
    migrations: [],
});

export const initializeDatabase = async () => {
    try {
        await AppDataSource.initialize();
        Logger.info('PostgreSQL connected via TypeORM');
    } catch (error) {
        Logger.error(`Error connecting to PostgreSQL: ${error}`);
        process.exit(1);
    }
};
