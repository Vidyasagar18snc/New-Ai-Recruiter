import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmailMessage } from '../Model/EmailMessage ';


@Component({
  selector: 'app-email-inbox',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './email-inbox.html',
  styleUrl: './email-inbox.css'
})
export class EmailInboxComponent {

  stats = [
    { label: 'Total sent',  value: '348', delta: '↑ 12 today',     up: true  },
    { label: 'Open rate',   value: '68%', delta: '↑ 4% vs avg',    up: true  },
    { label: 'Reply rate',  value: '41%', delta: '↑ 7% vs avg',    up: true  },
    { label: 'Unread',      value: '5',   delta: 'Action needed',   up: false },
  ];

  emails: EmailMessage[] = [
    {
      id: '1', candidateName: 'Arjun Kumar', candidateInitials: 'AK',
      avatarColor: 'purple', type: 'interview', unread: true,
      subject: 'Re: Interview invitation — Senior Frontend Engineer',
      preview: 'Hi, thank you for reaching out! I\'m available on Thursday 3pm or Friday 10am...',
      time: '10:42 am'
    },
    {
      id: '2', candidateName: 'Priya Sharma', candidateInitials: 'PS',
      avatarColor: 'teal', type: 'offer', unread: true,
      subject: 'Re: Offer letter — Data Scientist',
      preview: 'I\'ve reviewed the offer and have a few questions regarding the notice period...',
      time: '9:15 am'
    },
    {
      id: '3', candidateName: 'Mohammed Rashid', candidateInitials: 'MR',
      avatarColor: 'blue', type: 'new', unread: true,
      subject: 'Re: Your application for Backend Engineer',
      preview: 'Thank you for considering me. I\'d love to schedule a call this week...',
      time: 'Yesterday'
    },
    {
      id: '4', candidateName: 'Sneha Tiwari', candidateInitials: 'ST',
      avatarColor: 'amber', type: 'followup', unread: false,
      subject: 'Re: Status update on my application',
      preview: 'Just following up on my application submitted last week. Could you please...',
      time: 'Yesterday'
    },
    {
      id: '5', candidateName: 'Vikram Nair', candidateInitials: 'VN',
      avatarColor: 'red', type: 'reject', unread: false,
      subject: 'Re: Offer letter — Product Manager',
      preview: 'Thank you for the opportunity. After careful consideration I\'ve decided to...',
      time: 'Mon'
    },
  ];

  badgeLabel(type: EmailMessage['type']): string {
    const map: Record<string, string> = {
      interview: 'Interview', offer: 'Offer', reject: 'Declined',
      followup: 'Follow-up', new: 'New reply'
    };
    return map[type] ?? type;
  }

  markRead(email: EmailMessage): void {
    email.unread = false;
  }
}