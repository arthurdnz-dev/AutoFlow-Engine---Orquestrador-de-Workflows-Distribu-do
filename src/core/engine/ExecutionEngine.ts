import { Workflow } from '../../models/Workflow';

export class ExecutionEngine {
  static async execute(workflowId: string, initialData: any) {
    const workflow = await Workflow.findById(workflowId);
    if (!workflow) throw new Error("Workflow missing");

    let currentContext = initialData;

    for (const node of workflow.nodes) {
      console.log(`[Engine] Executando nó: ${node.type} (${node.id})`);
      
      switch (node.type) {
        case 'transform':
          currentContext = { ...currentContext, ...node.data, processedAt: new Date() };
          break;
          
        case 'condition':
          if (currentContext.status !== 'OK') return;
          break;

        case 'webhook_out':
          console.log(`[Integrator] Enviando dados para: ${node.data.url}`);
          break;
      }
    }
    return currentContext;
  }
}