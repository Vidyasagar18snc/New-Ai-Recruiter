import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface SentEmail {
  id: string;
  candidateName: string;
  initials: string;
  avatarColor: string;
  type: string;
  typeColor: string;
  subject: string;
  sentAt: string;
  opened: boolean;
  openedAt: string;
  replied: boolean;
  repliedAt: string;
  bounced: boolean;
}

@Component({
  selector: 'app-email-sent',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './email-sent.html',
  styleUrl: './email-sent.css'
})
export class EmailSentComponent {

  stats = [
    { label: 'Sent today',    value: '12'  },
    { label: 'Avg open rate', value: '68%' },
    { label: 'Replied',       value: '41%' },
    { label: 'Bounced',       value: '3', danger: true },
  ];

  sent: SentEmail[] = [
    {
      id:'1', candidateName:'Arjun Kumar', initials:'AK', avatarColor:'purple',
      type:'Interview invite', typeColor:'interview',
      subject:'Interview invitation — Senior Frontend Engineer',
      sentAt:'Today, 9:00 am', opened:true, openedAt:'10:41 am',
      replied:true, repliedAt:'10:42 am', bounced:false
    },
    {
      id:'2', candidateName:'Priya Sharma', initials:'PS', avatarColor:'teal',
      type:'Offer letter', typeColor:'offer',
      subject:'Offer letter — Data Scientist',
      sentAt:'Today, 8:30 am', opened:true, openedAt:'9:12 am',
      replied:true, repliedAt:'9:15 am', bounced:false
    },
    {
      id:'3', candidateName:'Vikram Nair', initials:'VN', avatarColor:'red',
      type:'Rejection', typeColor:'reject',
      subject:'Application update — Product Manager role',
      sentAt:'Yesterday, 4:00 pm', opened:true, openedAt:'Yesterday',
      replied:false, repliedAt:'—', bounced:false
    },
    {
      id:'4', candidateName:'Sneha Tiwari', initials:'ST', avatarColor:'amber',
      type:'Follow-up', typeColor:'followup',
      subject:'Follow-up on your application — Backend Engineer',
      sentAt:'Yesterday, 11:00 am', opened:false, openedAt:'—',
      replied:false, repliedAt:'—', bounced:false
    },
    {
      id:'5', candidateName:'Ravi Menon', initials:'RM', avatarColor:'blue',
      type:'Document request', typeColor:'new',
      subject:'Document request — Onboarding, Senior Frontend Engineer',
      sentAt:'Mon, 2:00 pm', opened:false, openedAt:'—',
      replied:false, repliedAt:'—', bounced:true
    },
  ];
}