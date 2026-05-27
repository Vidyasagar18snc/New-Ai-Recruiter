import { ChangeDetectorRef, Component, NgZone, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { ApiService } from '../Service/ApiService ';

@Component({
  selector: 'app-slot-selection-component',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './slot-selection-component.html',
  styleUrls: ['./slot-selection-component.css'],
})
export class SlotSelectionComponent implements OnInit {
  token!: string;
  availableSlots: string[] = [];
  selectedSlot = '';
  confirmedSlot = ''; // ← NEW: stores confirmed slot for success page
  loading = false;
  errorMessage = '';
  isInterviewScheduled = false;

  constructor(
    private route: ActivatedRoute,
    private apiService: ApiService,
    private zone: NgZone,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      this.token = params['token'];
      if (this.token) this.loadSlots();
    });
  }

  loadSlots(): void {
    this.loading = true;

    this.apiService.getSlots(this.token).subscribe({
      next: (response: any) => {
        this.zone.run(() => {
          // ← forces Angular to detect changes

          this.loading = false;

          this.availableSlots = Array.isArray(response)
            ? response
            : Array.isArray(response?.slots)
              ? response.slots
              : Array.isArray(response?.data)
                ? response.data
                : [];
        });
      },

      error: (error) => {
        this.zone.run(() => {
          this.loading = false;

          this.errorMessage = error?.error?.message || 'Unable to fetch slots';
        });
      },
    });
  }

  selectSlot(slot: string): void {
    this.selectedSlot = slot;
    this.errorMessage = ''; // ← clear error on new selection
  }

confirmSlot(): void {

  if (!this.selectedSlot) return;

  const payload = {
    token: this.token,
    selectedSlot: this.selectedSlot
  };

  this.loading = true;

  this.errorMessage = '';

  this.apiService.selectSlot(payload).subscribe({

    next: (response: any) => {

      console.log('SUCCESS RESPONSE:', response);

      this.zone.run(() => {

        // STOP LOADING
        this.loading = false;

        
        this.confirmedSlot = this.selectedSlot;

       
        this.isInterviewScheduled = true;

        this.cdr.detectChanges();

        
        alert('Interview Scheduled Successfully');
         this.closePage();

      });

    },

    error: (error: any) => {

      console.log('ERROR RESPONSE:', error);

      this.zone.run(() => {

        this.loading = false;

        this.errorMessage =
          error?.error?.message ||
          error?.message ||
          'Scheduling failed. Please try again.';

        // OPTIONAL ERROR ALERT
        alert(this.errorMessage);

        this.cdr.detectChanges();


      });

    }

  });

}
  closePage(): void {

  // Try to close tab
  window.open('', '_self');

  window.close();

  // Fallback
  setTimeout(() => {
    window.location.href = 'about:blank';
  }, 500);

}
}
