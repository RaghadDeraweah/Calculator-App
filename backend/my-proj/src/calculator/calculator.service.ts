import { Injectable } from '@nestjs/common';

@Injectable()
export class CalculatorService {
  add(num1: number,num2:number):number{
    return num1+num2;
  }
  sub(num1: number,num2:number):number{
    return num1-num2;
  }
  mul(num1: number,num2:number):number{
    return num1*num2;
  }
  div(num1: number,num2:number):number{
    if(num2==0)
      return 0;
    return num1/num2;
  }
}



