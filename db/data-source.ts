import { DataSourceOptions } from 'typeorm';
import { config } from 'dotenv';
import { DataSource } from 'typeorm'; // NOT from 'typeorm/browser'
config();

export const dataSourceOptions: DataSourceOptions = {
  type: 'postgres',
  host: process.env.DB_HOST || '127.0.0.1', // 'localhost'
  port: parseInt(`process.env.DB_PORT`), //5432
  username: process.env.DB_USERNAME, //'postgres',
  password: process.env.DB_PASSWORD, //'pass123',
  database: process.env.DB_DATABASE, //'nestjs_blog',
  entities: ['dist/**/*.entity.js'],
  migrations: ['dist/db/migrations/*.js'],
  synchronize: false,
  logging: true,
};

const dataSource = new DataSource(dataSourceOptions);
export default dataSource;
