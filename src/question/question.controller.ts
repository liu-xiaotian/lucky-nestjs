import { Body, Controller, Get, Param, Patch, Query } from '@nestjs/common';
import { count } from 'console';
import { title } from 'process';
import { QuestionDto } from './dto/question.dto';

@Controller('question')
export class QuestionController {
  @Get()
  findAll(
    @Query('keyword') keyword: string,
    @Query('page') page: number,
    @Query('pageSize') pageSize: number,
  ) {
    console.log(keyword, page, pageSize);

    return {
      list: ['a', 'b', 'c'],
      count: 10,
    };
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return {
      id: 1,
      title: 'aaa',
      desc: 'bbb',
    };
  }

  @Patch(':id')
  updataOne(@Param('id') id: string, @Body() questionDto: QuestionDto) {
    console.log('questionDto', questionDto);

    return {
      id,
      title: 'aaa',
      desc: 'bbb',
    };
  }
}
