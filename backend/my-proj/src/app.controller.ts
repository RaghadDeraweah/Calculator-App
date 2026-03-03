
import { Controller, Get, Post, Body } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}
  @Get()
  health() {
    return { status: 'API running' };
  }

 /* @Get()
  getHello(): string {
    return this.appService.getHello();
  }
  @Post('add')
  add(@Body() body: any): any {
    return {result: this.appService.add(Number(body.num1), Number(body.num2))};
  }
  @Post('sub')
  sub(@Body() body: any): any {
    return {result: this.appService.sub(Number(body.num1), Number(body.num2))};
  }
  @Post('mul')
  mul(@Body() body: any): any {
    return {result: this.appService.mul(Number(body.num1), Number(body.num2))};
  }
  @Post('div')
  div(@Body() body: any): any {
    return {result: this.appService.div(Number(body.num1), Number(body.num2))};
  }*/

  
  /*@Get(':id')
  findOne(@Param() params: any): string {
  console.log(params.id);
  return `This action returns a #${params.id} cat`;
  }*/


}
