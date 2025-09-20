import { Component, OnInit } from '@angular/core';
import { Gemini } from '../../services/gemini.js';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit {
  constructor(private gemini: Gemini) {}

  async ngOnInit() {
    try {
      const response = await this.gemini.generateContent('Hola, ¿cómo estás?');
      console.log('Respuesta Gemini:', response);
    } catch (error) {
      console.error('Error al obtener respuesta de Gemini:', error);
    }
  }
}
