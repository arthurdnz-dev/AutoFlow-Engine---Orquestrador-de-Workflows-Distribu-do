import Redis from 'ioredis';
import * as dotenv from 'dotenv';

dotenv.config();

const redisConfig = {
  host: process.env.REDIS_HOST || '127.0.0.1',
  port: Number(process.env.REDIS_PORT) || 6379,
  maxRetriesPerRequest: null,
  retryStrategy(times: number) {
    const delay = Math.min(times * 50, 2000);
    return delay;
  },
};

// Cria a instância de conexão
export const connection = new Redis(redisConfig);

connection.on('error', (err) => {
  console.error('Erro Crítico no Redis:', err);
});

connection.on('connect', () => {
  console.log('Conexão estabelecida com o Redis');
});