import { Controller,  Post,Body,UseGuards, } from '@nestjs/common';
import { CalculatorService } from './calculator.service';
import { CalcDto } from './dto/calc.dto';
import { AuthGuard } from '@nestjs/passport';

@Controller('calculator')
@UseGuards(AuthGuard('jwt'))
export class CalculatorController {
    constructor(private readonly calcService: CalculatorService) {}
  @Post('add')
  add(@Body() dto: CalcDto){
    return {result: this.calcService.add(dto.num1, dto.num2)};
  }
  @Post('sub')
  sub(@Body() dto: CalcDto){
    return {result: this.calcService.sub(dto.num1, dto.num2)};
  }
  @Post('mul')
  mul(@Body() dto: CalcDto){
    return {result: this.calcService.mul(dto.num1, dto.num2)};
  }
  @Post('div')
  div(@Body() dto: CalcDto){
    return {result: this.calcService.div(dto.num1, dto.num2)};
  }
}
