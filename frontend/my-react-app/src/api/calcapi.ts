import api from "./axios";
type Props={
  operation:string;
  num1:number;
  num2:number;
} 
export async function calculate({ operation, num1, num2 }: Props) {
  try{
  const res = await api.post(`/calculator/${operation}`, {
  num1, 
  num2 ,
  });

  return res.data.result;
  }catch(error: any) {
    throw new Error(error.response?.data?.error || "Server error");
  }

}