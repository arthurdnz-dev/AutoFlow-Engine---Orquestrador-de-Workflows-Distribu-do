import { Schema, model } from 'mongoose';

const WorkflowSchema = new Schema({
  name: { type: String, required: true },
  nodes: { type: Array, default: [] }, // Define explicitamente como Array
  edges: { type: Array, default: [] },
  active: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});

export const Workflow = model('Workflow', WorkflowSchema);