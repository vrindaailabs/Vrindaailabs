import api from "@/lib/api/axios";
export type HrmsRecord={id:number;module:string;title:string;employeeCode?:string;status:string;startDate?:string;endDate?:string;amount?:number;dataJson?:string;createdAt:string};
export type HrmsInput={title:string;employeeCode:string;status:string;startDate:string|null;endDate:string|null;amount:number|null;dataJson:string};
const hrmsService={list:async(module:string)=>{const r=await api.get(`/hrms/${module}`);return (r.data?.data??r.data) as HrmsRecord[]},create:async(module:string,data:HrmsInput)=>api.post(`/hrms/${module}`,data),update:async(module:string,id:number,data:HrmsInput)=>api.put(`/hrms/${module}/${id}`,data),remove:async(module:string,id:number)=>api.delete(`/hrms/${module}/${id}`)};
export default hrmsService;
