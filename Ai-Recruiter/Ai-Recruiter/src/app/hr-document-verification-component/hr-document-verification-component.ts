import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../Service/ApiService ';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-hr-document-verification',
  imports: [CommonModule, FormsModule,HttpClientModule],
  templateUrl: './hr-document-verification-component.html',
  styleUrl: './hr-document-verification-component.css',
})
export class HrDocumentVerificationComponent implements OnInit {

  candidates: any[] = [];
  loading = true;
  verifyingCandidateId: string | null = null;

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.getCandidates();
  }

  // ── FETCH ALL CANDIDATES ───────────────────────────────────────────────────

  getCandidates(): void {
    this.loading = true;
    this.apiService.getDocuments().subscribe({
      next: (response: any) => {
        this.candidates = response;
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
        alert('Failed to load candidates');
      }
    });
  }

  // ── VERIFY ALL DOCUMENTS FOR A CANDIDATE ──────────────────────────────────

  verifyAllDocuments(candidateId: string): void {

  this.verifyingCandidateId = candidateId;

  this.apiService.verifyAllDocuments(candidateId).subscribe({

    next: () => {

      const candidate = this.candidates.find(
        c => c.candidateId === candidateId
      );

      if (candidate) {

        candidate.onboardingStatus = 'VERIFIED';

        candidate.documents.forEach((doc: any) => {
          doc.verificationStatus = 'VERIFIED';
        });

      }

      this.verifyingCandidateId = null;

      alert('All documents verified successfully');

    },

    error: (err) => {

      console.error(err);

      this.verifyingCandidateId = null;

      alert('Verification failed');

    }

  });

}

  // ── UI HELPERS ─────────────────────────────────────────────────────────────

  /** Returns uppercase initials from a full name (e.g. "John Doe" → "JD") */
  getInitials(name: string): string {
    if (!name) return '?';
    return name
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map(n => n[0].toUpperCase())
      .join('');
  }

  /** Count candidates by onboarding status */
  getStatusCount(status: string): number {
    return this.candidates.filter(c => c.onboardingStatus === status).length;
  }

  /** Number of documents with verificationStatus === 'VERIFIED' */
  getVerifiedDocCount(candidate: any): number {
    if (!candidate.documents?.length) return 0;
    return candidate.documents.filter(
      (d: any) => d.verificationStatus === 'VERIFIED'
    ).length;
  }

  /** Percentage (0–100) of verified documents for the progress bar */
  getVerifiedPercent(candidate: any): number {
    if (!candidate.documents?.length) return 0;
    return Math.round(
      (this.getVerifiedDocCount(candidate) / candidate.documents.length) * 100
    );
  }
}