import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
  Query,
} from '@nestjs/common';
import { CoursesService } from './courses.service';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';

@Controller('courses')
export class CoursesController {
  constructor(private readonly service: CoursesService) {}

  @Post() create(@Body() dto: CreateCourseDto) {
    return this.service.create(dto);
  }

  @Get() findAll(@Query('filter') filter?: 'upcoming' | 'ongoing' | 'ended') {
    return this.service.findAll(filter);
  }

  @Get(':id') findOne(@Param('id') id: string) {
    return this.service.findOne(Number(id));
  }

  @Patch(':id') update(@Param('id') id: string, @Body() dto: UpdateCourseDto) {
    return this.service.update(Number(id), dto);
  }

  @Delete(':id') remove(@Param('id') id: string) {
    return this.service.remove(Number(id));
  }
}
