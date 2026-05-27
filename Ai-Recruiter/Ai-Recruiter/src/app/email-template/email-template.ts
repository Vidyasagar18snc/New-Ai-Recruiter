import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EmailTemplate } from '../Model/EmailMessage ';

@Component({
  selector: 'app-email-templates',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './email-template.html',
  styleUrl: './email-template.css'
})
export class EmailTemplatesComponent {

  @Output() useTemplate = new EventEmitter<EmailTemplate>();

  previewTemplate: EmailTemplate | null = null;
  showCreateModal = false;

  newTemplate: Partial<EmailTemplate> = {
    title: '', description: '', subject: '', body: '', type: 'custom'
  };

  templates: EmailTemplate[] = [
    {
      id: '1',
      title: 'Interview invitation',
      description: 'Invite shortlisted candidates for an interview with date, time and mode details.',
      iconColor: 'rgba(99,102,241,0.15)',
      iconStroke: '#a5b4fc',
      usageCount: 148,
      type: 'interview',
      subject: 'Interview invitation — {{job_role}} at AI Recruit',
      body: `Dear {{candidate_name}},

We have reviewed your profile and are pleased to invite you for an interview for the {{job_role}} position at AI Recruit.

Interview details:
- Date: {{interview_date}}
- Time: {{interview_time}} IST
- Mode: Video call (link will be shared separately)
- Duration: 45–60 minutes

The interview will cover your technical skills, past experience, and role expectations.

Please confirm your availability by replying to this email at your earliest convenience.

Warm regards,
{{hr_name}}
HR Team — AI Recruit`
    },
    {
      id: '2',
      title: 'Offer letter',
      description: 'Send a formal offer with role, CTC, joining date and acceptance deadline.',
      iconColor: 'rgba(29,158,117,0.15)',
      iconStroke: '#34d399',
      usageCount: 67,
      type: 'offer',
      subject: 'Offer letter — {{job_role}} at AI Recruit',
      body: `Dear {{candidate_name}},

We are delighted to offer you the position of {{job_role}} at AI Recruit.

Offer details:
- Role: {{job_role}}
- Department: {{department}}
- CTC: ₹{{ctc}} per annum
- Joining date: {{joining_date}}
- Work mode: {{work_mode}}

Please review the attached formal offer letter and sign it by {{acceptance_deadline}}.

If you have any questions regarding the offer, please feel free to reach out.

We look forward to welcoming you to the team!

Best regards,
{{hr_name}}
HR Team — AI Recruit`
    },
    {
      id: '3',
      title: 'Rejection notice',
      description: 'A polite rejection email that maintains the candidate relationship for future roles.',
      iconColor: 'rgba(226,75,74,0.12)',
      iconStroke: '#f87171',
      usageCount: 93,
      type: 'reject',
      subject: 'Your application at AI Recruit — {{job_role}}',
      body: `Dear {{candidate_name}},

Thank you for taking the time to apply for the {{job_role}} position at AI Recruit and for your interest in joining our team.

After careful consideration, we have decided to move forward with other candidates whose experience more closely aligns with our current requirements.

This was a highly competitive process, and we were genuinely impressed by your profile. We encourage you to apply for future openings at AI Recruit that match your skills and experience.

We will keep your profile in our talent pool for upcoming opportunities.

Thank you again for your time, and we wish you the very best in your career journey.

Kind regards,
{{hr_name}}
HR Team — AI Recruit`
    },
    {
      id: '4',
      title: 'Follow-up reminder',
      description: 'Nudge unresponsive candidates with a friendly status-check message.',
      iconColor: 'rgba(239,159,39,0.15)',
      iconStroke: '#fbbf24',
      usageCount: 52,
      type: 'followup',
      subject: 'Following up — {{job_role}} application at AI Recruit',
      body: `Dear {{candidate_name}},

I hope this email finds you well.

I am following up regarding our earlier communication about the {{job_role}} position at AI Recruit. We have not yet received your response and wanted to check if you are still interested in the opportunity.

Please reply to this email at your earliest convenience to let us know your current status.

If you have any questions or concerns, I am happy to help.

Best regards,
{{hr_name}}
HR Team — AI Recruit`
    },
    {
      id: '5',
      title: 'Document request',
      description: 'Request ID proof, certificates and onboarding documents from selected candidates.',
      iconColor: 'rgba(55,138,221,0.15)',
      iconStroke: '#60a5fa',
      usageCount: 38,
      type: 'document',
      subject: 'Document submission required — {{job_role}}, AI Recruit',
      body: `Dear {{candidate_name}},

Congratulations on your selection for the {{job_role}} position at AI Recruit!

To proceed with your onboarding, we require the following documents:

1. Government-issued photo ID (Aadhaar / Passport / PAN card)
2. Latest educational certificates
3. Experience letters from previous employers
4. Last 3 months' salary slips
5. Passport-size photograph (digital copy)

Please submit all documents as PDF attachments in reply to this email by {{document_deadline}}.

If you face any difficulty, please contact us immediately.

Looking forward to having you on board!

Best regards,
{{hr_name}}
HR Team — AI Recruit`
    },
  ];
job_role: any;

  openPreview(template: EmailTemplate): void {
    this.previewTemplate = template;
  }

  closePreview(): void {
    this.previewTemplate = null;
  }

  onUseTemplate(template: EmailTemplate): void {
    this.previewTemplate = null;
    this.useTemplate.emit(template);
  }

  openCreateModal(): void {
    this.newTemplate = { title: '', description: '', subject: '', body: '', type: 'custom' };
    this.showCreateModal = true;
  }

  closeCreateModal(): void {
    this.showCreateModal = false;
  }

  saveTemplate(): void {
    if (!this.newTemplate.title || !this.newTemplate.subject || !this.newTemplate.body) return;

    const t: EmailTemplate = {
      id: Date.now().toString(),
      title:       this.newTemplate.title!,
      description: this.newTemplate.description || 'Custom template',
      subject:     this.newTemplate.subject!,
      body:        this.newTemplate.body!,
      type:        (this.newTemplate.type as any) || 'custom',
      iconColor:   'rgba(99,102,241,0.15)',
      iconStroke:  '#a5b4fc',
      usageCount:  0
    };

    this.templates.push(t);
    this.showCreateModal = false;
  }
}