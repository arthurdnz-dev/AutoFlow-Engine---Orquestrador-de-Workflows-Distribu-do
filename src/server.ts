import express from 'express';
import { triggerWorkflow } from './controllers/WorkflowController';

import mongoose from 'mongoose';
import * as dotenv from 'dotenv';

dotenv.config();

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/autoflow')
  .then(() => console.log('Conectado ao MongoDB com sucesso!'))
  .catch(err => console.error('Erro ao conectar ao MongoDB:', err));

const app = express();
app.use(express.json());

// Rota que simula um Webhook recebendo dados
app.post('/trigger/:id', triggerWorkflow);

app.listen(3000, () => console.log('API AutoFlow rodando na porta 3000'));