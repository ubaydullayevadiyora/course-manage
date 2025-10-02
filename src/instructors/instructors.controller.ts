import { Controller, Get, Post, Param, Body } from '@nestjs/common';
import { InstructorsService } from './instructors.service';
import { CreateInstructorDto } from './dto/create-instructor.dto';

@Controller('instructors')
export class InstructorsController {
  constructor(private readonly service: InstructorsService) {}

  @Post() create(@Body() dto: CreateInstructorDto) {
    return this.service.create(dto);
  }

  @Get() findAll() {
    return this.service.findAll();
  }

  @Get(':id/courses') findCourses(@Param('id') id: string) {
    return this.service.findCourses(Number(id));
  }
}
