import api from "@/lib/api/axios";
import type { AttendanceRecord, AttendanceStatus, EmployeeOption, Envelope, LeaveRecord, LeaveStatus, LeaveType, PeopleSummary } from "@/types/people-ops";
export const peopleOpsService = {
 async employees(){return (await api.get<Envelope<EmployeeOption[]>>("/employees")).data;},
 async summary(date?:string){return (await api.get<Envelope<PeopleSummary>>("/admin/people/summary",{params:{date}})).data;},
 async attendance(from:string,to:string){return (await api.get<Envelope<AttendanceRecord[]>>("/admin/people/attendance",{params:{from,to}})).data;},
 async saveAttendance(data:{employeeId:number;attendanceDate:string;status:AttendanceStatus;checkIn:string|null;checkOut:string|null;notes:string}){return (await api.post<Envelope<AttendanceRecord>>("/admin/people/attendance",data)).data;},
 async deleteAttendance(id:number){await api.delete(`/admin/people/attendance/${id}`);},
 async leaves(){return (await api.get<Envelope<LeaveRecord[]>>("/admin/people/leaves")).data;},
 async createLeave(data:{employeeId:number;leaveType:LeaveType;startDate:string;endDate:string;reason:string}){return (await api.post<Envelope<LeaveRecord>>("/admin/people/leaves",data)).data;},
 async reviewLeave(id:number,status:LeaveStatus,comment:string){return (await api.put<Envelope<LeaveRecord>>(`/admin/people/leaves/${id}/review`,null,{params:{status,comment}})).data;},
 async deleteLeave(id:number){await api.delete(`/admin/people/leaves/${id}`);}
};
