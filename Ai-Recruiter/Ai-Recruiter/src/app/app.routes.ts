import { Routes } from '@angular/router';
import { Dashboardcomponent } from './dashboardcomponent/dashboardcomponent';
import { Uploadcomponent } from './uploadcomponent/uploadcomponent';
import { Layoutcomponent } from './layoutcomponent/layoutcomponent';
import { Jdcomponent } from './jdcomponent/jdcomponent';
import { JdDetailscomponent } from './jd-detailscomponent/jd-detailscomponent';
import { AnalyticsComponent } from './analytics-component/analytics-component';
import { EmailComponent } from './email-component/email-component';
import { RankComponent } from './rank-component/rank-component';
import { InterviewComponent } from './interview-component/interview-component';
import { FeedbackDashboardComponent } from './feedback-dashboard-component/feedback-dashboard-component';
import { OfferLetterComponent } from './offer-letter-component/offer-letter-component';
import { TestComponent } from './testcomponent/testcomponent';
import { InterviewDashboardComponent } from './interview-dashboard-component/interview-dashboard-component';
import { CameraComponent } from './camera-component/camera-component';
import { SlotSelectionComponent } from './slot-selection-component/slot-selection-component';
import { OfferResponseComponent } from './offer-response-component/offer-response-component';
import { OnboardingUploadComponent } from './onboarding-upload-component/onboarding-upload-component';
import { HrDocumentVerificationComponent } from './hr-document-verification-component/hr-document-verification-component';
import { EmployeeLoginComponent } from './employee-login-component/employee-login-component';
import { EmployeeDashboardComponent } from './employee-dashboard-component/employee-dashboard-component';
import { authGuard } from './authGuard';
import { AssetDashboardComponent } from './asset-dashboard-component/asset-dashboard-component';

export const routes:Routes=[

{ path:'interview/:token',component:TestComponent },

{ path:'login',component:CameraComponent },
{ path:'assestdashboard', component:AssetDashboardComponent },

{ path:'EmployeeLogin',component:EmployeeLoginComponent },

{ path:'offer-response/:token',component:OfferResponseComponent },

{ path:'uploaddocuments/:candidateId',component:OnboardingUploadComponent },
{ path:'slots',component:SlotSelectionComponent },

{
path:'employee-dashboard',
component:EmployeeDashboardComponent,
canActivate:[authGuard],
data:{
departments:[
'Engineering',
'Product',
'Design',
'Sales',
'Finance',
'Operations'
]
}
},

{
path:'',
component:Layoutcomponent,
canActivate:[authGuard],
data:{ departments:['HR'] },

children:[

{ path:'',component:Dashboardcomponent },

{ path:'dashboard',component:Dashboardcomponent },

{ path:'upload',component:Uploadcomponent },

{ path:'job',component:Jdcomponent },

{ path:'jd-details',component:JdDetailscomponent },

{ path:'rank',component:RankComponent },

{ path:'Feedbackdashboard',component:FeedbackDashboardComponent },

{ path:'interview',component:InterviewComponent },

{ path:'interview-dashboard',component:InterviewDashboardComponent },



{ path:'hr-document-verification',component:HrDocumentVerificationComponent },

{ path:'Analytics',component:AnalyticsComponent },

{ path:'email',component:EmailComponent },

{ path:'offer-letter',component:OfferLetterComponent }

]
},

{ path:'**',redirectTo:'login' }

];
