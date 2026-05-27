import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../Service/ApiService ';

@Component({
selector:'app-employee-dashboard',
standalone:true,
imports:[CommonModule],
templateUrl:'./employee-dashboard-component.html',
styleUrl:'./employee-dashboard-component.css',
})

export class EmployeeDashboardComponent{

employeeName='';
employeeId='';
attendanceDays=0;
leaveBalance=0;
checkingIn=false;
checkingOut=false;
todayAttendance:any=null;
employeeAssets:any=[];

constructor(private apiService:ApiService){}

ngOnInit():void{

this.employeeName=
localStorage.getItem('employeeName')
||'Employee';

const storedEmployeeId=
localStorage.getItem('employeeId');

console.log(
'Stored Employee ID:',
storedEmployeeId
);

if(
storedEmployeeId &&
storedEmployeeId!=='undefined' &&
storedEmployeeId!=='null'
){

this.employeeId=storedEmployeeId;

this.loadAttendanceData();

}else{

console.error('Employee ID missing');

}

}

loadAttendanceData():void{

this.getTotalAttendance();

this.getLeaveBalance();

this.getTodayAttendance();

this.getEmployeeAssets();

}

getTotalAttendance():void{

this.apiService
.getTotalAttendance(this.employeeId)

.subscribe({

next:(response:any)=>{

console.log(
'Attendance Response:',
response
);

this.attendanceDays=
response.attendanceDays||0;

},

error:(err)=>{

console.error(
'Attendance Error:',
err
);

this.attendanceDays=0;

},

});

}

getLeaveBalance():void{

this.apiService
.getLeaveBalance(this.employeeId)

.subscribe({

next:(response:any)=>{

this.leaveBalance=
response.leaveBalance;

},

error:(err)=>{

console.error(err);

},

});

}

getTodayAttendance():void{

this.apiService
.getTodayAttendance(this.employeeId)

.subscribe({

next:(response:any)=>{

this.todayAttendance=
response||null;

},

error:(err)=>{

console.error(err);

},

});

}

getEmployeeAssets():void{

this.apiService
.getEmployeeAssets(this.employeeId)

.subscribe({

next:(response:any)=>{

this.employeeAssets=
response||[];

},

error:(err)=>{

console.error(
'Asset Error:',
err
);

},

});

}

checkIn():void{

this.checkingIn=true;

this.apiService
.employeeCheckIn(this.employeeId)

.subscribe({

next:()=>{

this.checkingIn=false;

alert(
'Checked In Successfully'
);

this.loadAttendanceData();

},

error:(err)=>{

this.checkingIn=false;

alert(
err.error?.message||
'Check In Failed'
);

},

});

}

checkOut():void{

this.checkingOut=true;

this.apiService
.employeeCheckOut(this.employeeId)

.subscribe({

next:()=>{

this.checkingOut=false;

alert(
'Checked Out Successfully'
);

this.loadAttendanceData();

},

error:(err)=>{

this.checkingOut=false;

alert(
err.error?.message||
'Check Out Failed'
);

},

});

}
}
