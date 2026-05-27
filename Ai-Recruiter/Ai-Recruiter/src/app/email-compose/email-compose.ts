import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EmailTemplate } from '../Model/EmailMessage ';

@Component({
  selector: 'app-email-compose',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './email-compose.html',
  styleUrl: './email-compose.css'
})
export class EmailComposeComponent implements OnChanges {

  @Input() prefillTemplate: EmailTemplate | null = null;

  to        = '';
  emailType = 'Interview invitation';
  job_role  = 'Senior Frontend Engineer';
  subject   = '';
  body      = '';
  candidate_name='John Doe';
  scheduled = '';
  sending   = false;
  sent      = false;
  date      = '';

  emailTypes = [
    'Interview invitation', 'Offer letter',
    'Rejection notice', 'Follow-up', 'Document request', 'Custom'
  ];

  jobRoles = [
    'Senior Frontend Engineer', 'Data Scientist',
    'Backend Engineer', 'Product Manager'
  ];

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['prefillTemplate'] && this.prefillTemplate) {
      this.subject   = this.prefillTemplate.subject;
      this.body      = this.prefillTemplate.body;
      this.emailType = this.prefillTemplate.title;
    }
  }

  generateWithAI(): void {
    this.subject = `Interview invitation — ${this.job_role} at AI Recruit`;

    // ✅ SAFE: placeholders only in TS
    this.body = `Dear {{candidate_name}},

We are pleased to invite you for the {{job_role}} position.

Interview details:
- Date: {{date}}
- Time: 3:00 PM IST

Regards,
HR Team`;
  }

  applyFormat(format: string): void {
    const textarea = document.querySelector<HTMLTextAreaElement>('#bodyTextarea');
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end   = textarea.selectionEnd;
    const selected = this.body.substring(start, end);

    const wrap: Record<string, string[]> = {
      bold: ['**', '**'],
      italic: ['_', '_']
    };

    if (wrap[format]) {
      this.body =
        this.body.substring(0, start) +
        wrap[format][0] + selected + wrap[format][1] +
        this.body.substring(end);
    }
  }

  // ✅ Replace placeholders before sending
  replaceVariables(template: string): string {
    return template
      .replace(/{{candidate_name}}/g, this.candidate_name)
      .replace(/{{job_role}}/g, this.job_role)
      .replace(/{{date}}/g, '17 April 2026');
  }

  sendEmail(): void {
    if (!this.to || !this.subject || !this.body) return;

    const finalBody = this.replaceVariables(this.body);
    console.log('Final Email:', finalBody);

    this.sending = true;

    setTimeout(() => {
      this.sending = false;
      this.sent = true;

      setTimeout(() => {
        this.sent = false;
        this.resetForm();
      }, 2500);

    }, 1200);
  }

  resetForm(): void {
    this.to = '';
    this.subject = '';
    this.body = '';
    this.emailType = 'Interview invitation';
  }
}