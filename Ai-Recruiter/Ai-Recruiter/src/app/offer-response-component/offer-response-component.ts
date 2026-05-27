// offer-response-component.ts

import { Component } from '@angular/core';
import { ApiService } from '../Service/ApiService ';
import { ActivatedRoute } from '@angular/router';

import {
  DomSanitizer,
  SafeResourceUrl
} from '@angular/platform-browser';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-offer-response-component',

  standalone: true,

  imports: [
    CommonModule,
    FormsModule,
    HttpClientModule
  ],

  templateUrl:
    './offer-response-component.html',

  styleUrls: [
    './offer-response-component.css'
  ],
})

export class OfferResponseComponent {

  token!: string;

  offer: any;

  pdfUrl!: SafeResourceUrl;

  loading = true;

  showPopup = false;

  popupTitle = '';

  popupMessage = '';

  constructor(
    private route: ActivatedRoute,
    private sanitizer: DomSanitizer,
    private apiservice: ApiService
  ) {}

  ngOnInit(): void {

    this.token =
      this.route.snapshot.paramMap
        .get('token')!;

    this.fetchOffer();
  }

  fetchOffer(): void {

    this.apiservice
      .getOfferByToken(this.token)
      .subscribe({

        next: (response) => {

          this.offer = response;

          this.pdfUrl =
            this.sanitizer
              .bypassSecurityTrustResourceUrl(
                response.offerPdfUrl
              );

          this.loading = false;
        },

        error: (err) => {

          console.error(err);

          this.loading = false;

          alert(
            'Invalid or expired offer link'
          );
        }
      });
  }

  respondOffer(
    action: string
  ): void {

    this.apiservice
      .respondOffer(
        this.token,
        action
      )
      .subscribe({

        next: () => {

          if (action === 'accept') {

            this.popupTitle =
              'Offer Accepted';

            this.popupMessage =
              'Congratulations! Your offer has been accepted successfully. HR team will contact you shortly regarding onboarding process.';

          } else {

            this.popupTitle =
              'Offer Rejected';

            this.popupMessage =
              'You have rejected the offer letter.';
          }

          this.showPopup = true;
        },

        error: (err) => {

          console.error(err);

          alert(
            'Backend API Error'
          );
        }
      });
  }

  closePopup(): void {

    this.showPopup = false;
  }
}