import { Controller, Get, Post, Param, Body } from '@nestjs/common';
import { StudentsService } from './students.service';
import { CreateStudentDto } from './dto/create-student.dto';

@Controller('students')
export class StudentsController {
  constructor(private readonly service: StudentsService) {}

  @Post() create(@Body() dto: CreateStudentDto) {
    return this.service.create(dto);
  }

  @Get() findAll() {
    return this.service.findAll();
  }

  @Get(':id') findOne(@Param('id') id: string) {
    return this.service.findOne(Number(id));
  }

  @Get(':id/history') history(@Param('id') id: string) {
    return this.service.history(Number(id));
  }
}
