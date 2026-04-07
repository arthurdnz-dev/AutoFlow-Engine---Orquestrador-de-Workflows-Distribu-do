export class executionLogger {
  static log(jobId: string, nodeId: string, status: 'SUCCESS' | 'FAIL', details: any) {
    console.log(`[${new Date().toISOString()}] JOB:${jobId} | NODE:${nodeId} | STATUS:${status}`);
    if (status === 'FAIL') {
      console.error(`Erro crítico detectado:`, details);
    }
  }
}