import { Injectable } from '@angular/core';
import { GoogleGenAI } from '@google/genai';
import { environment } from '../../enviroments/enviroment.js';

@Injectable({
  providedIn: 'root',
})
export class Gemini {
  private readonly ai: GoogleGenAI;
  private readonly geminiApiKey = environment.geminiApiKey;

  constructor() {
    this.ai = new GoogleGenAI({
      apiKey: this.geminiApiKey,
    });
  }

  async generateContent(prompt: string): Promise<string> {
    const response = await this.ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || '';
  }
}
