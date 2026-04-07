import mongoose from 'mongoose';
import { Workflow } from './models/Workflow';
import * as dotenv from 'dotenv';

dotenv.config();

const createTestWorkflow = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/autoflow');
    
    await Workflow.deleteMany({});

    const testWorkflow = await Workflow.create({
      name: "Automação Profissional",
      nodes: [
        { id: "node_1", type: "transform", data: { label: "Limpar Dados", action: "trim" } },
        { id: "node_2", type: "condition", data: { status: "OK" } },
        { id: "node_3", type: "webhook_out", data: { url: "https://webhook.site/teste" } }
      ],
      edges: [
        { source: "node_1", target: "node_2" },
        { source: "node_2", target: "node_3" }
      ]
    });

    console.log(`\nWorkflow criado com sucesso!`);
    console.log(`ID DO WORKFLOW: ${testWorkflow._id}`);
    console.log(`\nCopie o ID acima para usar no Trigger.\n`);
    
    process.exit();
  } catch (error) {
    console.error("Erro ao rodar o seed:", error);
    process.exit(1);
  }
};

createTestWorkflow();