import { Worker } from 'bullmq';
import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
import { connection as redisConnection } from './config/redis';
import { ExecutionEngine } from './core/engine/ExecutionEngine';

dotenv.config();

// CONEXÃO COM O BANCO (Obrigatória para o Worker encontrar o Workflow)
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/autoflow')
  .then(() => console.log('Worker conectado ao MongoDB!'))
  .catch(err => console.error('Erro de conexão no Worker:', err));

const worker = new Worker('workflow-execution', async (job) => {
  const { workflowId, inputData } = job.data;
  
  console.log(`[Worker] Processando Job ${job.id} | Workflow: ${workflowId}`);
  
  try {
    const result = await ExecutionEngine.execute(workflowId, inputData);
    console.log(`[Worker] Job ${job.id} concluído com sucesso.`);
    return result;
  } catch (error) {
    console.error(`[Worker] Erro no Job ${job.id}:`, error);
    throw error; 
  }
}, { 
  connection: redisConnection,
  removeOnComplete: { count: 100 },
  removeOnFail: { count: 500 }
});

console.log('Worker aguardando tarefas na fila...');