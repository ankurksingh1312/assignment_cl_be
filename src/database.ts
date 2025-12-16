import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';

dotenv.config();

const { DB_USER, DB_PASSWORD, DB_NAME, DB_HOST, DB_PORT } = process.env;

export const sequelize = new Sequelize(
  DB_NAME || 'cred_linq',
  DB_USER || 'psql',
  DB_PASSWORD || 'database_pwd_123',
  {
    host: DB_HOST || 'localhost',
    port: parseInt(DB_PORT || '5432', 10),
    dialect: 'postgres',
    logging: false,
  }
);
