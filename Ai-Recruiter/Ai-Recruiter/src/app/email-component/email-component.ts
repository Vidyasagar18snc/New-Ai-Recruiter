import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmailInboxComponent } from '../email-inbox/email-inbox';
import { EmailComposeComponent } from '../email-compose/email-compose';
import { EmailSentComponent } from '../email-sent/email-sent';
import { EmailTemplatesComponent } from '../email-template/email-template';
import { EmailTemplate } from '../Model/EmailMessage ';



export type EmailTab = 'inbox' | 'compose' | 'sent' | 'templates';

@Component({
  selector: 'app-email',
  standalone: true,
  imports: [
    CommonModule,
    EmailInboxComponent,
    EmailComposeComponent,
    EmailSentComponent,
    EmailTemplatesComponent
  ],
  templateUrl: './email-component.html',
  styleUrl: './email-component.css'
})
export class EmailComponent {
  activeTab: EmailTab = 'inbox';
  prefillTemplate: EmailTemplate | null = null;
  unreadCount = 5;

  switchTab(tab: EmailTab): void {
    this.activeTab = tab;
    if (tab !== 'compose') this.prefillTemplate = null;
  }

  onUseTemplate(template: EmailTemplate): void {
    this.prefillTemplate = template;
    this.activeTab = 'compose';
  }

  onCompose(): void {
    this.prefillTemplate = null;
    this.activeTab = 'compose';
  }
}