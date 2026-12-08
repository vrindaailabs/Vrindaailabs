export type AttendanceStatus = "PRESENT" | "ABSENT" | "HALF_DAY" | "WORK_FROM_HOME";
export type LeaveType = "CASUAL" | "SICK" | "EARNED" | "UNPAID";
export type LeaveStatus = "PENDING" | "APPROVED" | "REJECTED" | "CANCELLED";
export interface EmployeeOption { id:number; employeeCode:string; fullName:string; department:string; }
export interface AttendanceRecord { id:number; employeeId:number; employeeCode:string; employeeName:string; department:string; attendanceDate:string; status:AttendanceStatus; checkIn:string|null; checkOut:string|null; notes:string|null; }
export interface LeaveRecord { id:number; employeeId:number; employeeCode:string; employeeName:string; department:string; leaveType:LeaveType; startDate:string; endDate:string; reason:string; status:LeaveStatus; reviewerComment:string|null; createdAt:string; updatedAt:string; }
export interface PeopleSummary { date:string; present:number; absent:number; halfDay:number; workFromHome:number; pendingLeaves:number; approvedLeaves:number; }
export interface Envelope<T> { success:boolean; message:string; data:T; }
