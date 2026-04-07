import { Queue } from 'bullmq';
import { connection } from '../config/redis';

export const workflowQueue = new Queue('workflow-execution', { 
  connection
});

export const addWorkflowToQueue = async (workflowId: string, inputData: any) => {
  await workflowQueue.add('execute', { workflowId, inputData }, {
    attempts: 3,
    backoff: { type: 'exponential', delay: 1000 }
  });
};