import axios from 'axios';

export class ApiService {
  static async sendData(url: string, payload: any) {
    try {
      const response = await axios.post(url, payload, { timeout: 5000 });
      return response.data;
    } catch (error) {
      console.error(`[ApiService] Falha na integração: ${url}`);
      throw error;
    }
  }
}