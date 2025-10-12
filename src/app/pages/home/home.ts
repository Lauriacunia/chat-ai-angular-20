import { Component, inject, resource } from '@angular/core';
import { Gemini } from '../../services/gemini.js';

import { ChatContainer } from '../../components/chat-container/chat-container.js';

@Component({
  selector: 'app-home',
  imports: [ChatContainer],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  private readonly gemini = inject(Gemini);

  // async ngOnInit() {
  //   try {
  //     const response = await this.gemini.generateContent('Hola, ¿cómo estás?');
  //     console.log('Respuesta Gemini:', response);
  //   } catch (error) {
  //     console.error('Error al obtener respuesta de Gemini:', error);
  //   }
  // }

  // experimental
  geminiResource = resource({
    loader: () => this.gemini.generateContent('Hola, ¿cómo estás?'),
  });
}
