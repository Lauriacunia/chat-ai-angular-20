import { Component } from '@angular/core';
import { ChatHeader } from '../chat-header/chat-header.js';
import { Messages } from '../messages/messages.js';
import { PromptInput } from '../prompt-input/prompt-input.js';

@Component({
  selector: 'app-chat-container',
  imports: [ChatHeader, Messages, PromptInput],
  templateUrl: './chat-container.html',
  styleUrl: './chat-container.scss',
})
export class ChatContainer {}
