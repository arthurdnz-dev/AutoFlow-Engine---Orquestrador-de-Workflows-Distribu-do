import { Request, Response } from 'express';
import { Workflow } from '../models/Workflow';
import { addWorkflowToQueue } from '../queues/workflowQueue';

export const triggerWorkflow = async (req: Request, res: Response) => {
  const { id } = req.params;
  const inputData = req.body;

  const workflow = await Workflow.findById(id);
  if (!workflow) return res.status(404).json({ error: 'Workflow não encontrado' });

  await addWorkflowToQueue(id, inputData);

  return res.status(202).json({ message: 'Workflow enfileirado com sucesso' });
};