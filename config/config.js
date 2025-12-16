require('dotenv').config();

module.exports = {
  development: {
    username: process.env.DB_USER || 'psql',
    password: process.env.DB_PASSWORD || 'database_pwd_123',
    database: process.env.DB_NAME || 'cred_linq',
    host: process.env.DB_HOST || '127.0.0.1',
    port: process.env.DB_PORT || '5432',
    dialect: 'postgres'
  },
  test: {
    username: process.env.DB_USER || 'psql',
    password: process.env.DB_PASSWORD || 'database_pwd_123',
    database: process.env.DB_NAME || 'cred_linq_test',
    host: process.env.DB_HOST || '127.0.0.1',
    port: process.env.DB_PORT || '5432',
    dialect: 'postgres'
  },
  production: {
    username: process.env.DB_USER || 'psql',
    password: process.env.DB_PASSWORD || 'database_pwd_123',
    database: process.env.DB_NAME || 'cred_linq_production',
    host: process.env.DB_HOST || '127.0.0.1',
    port: process.env.DB_PORT || '5432',
    dialect: 'postgres'
  }
};
