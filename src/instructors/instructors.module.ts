import { Module } from '@nestjs/common';
import { InstructorsController } from './instructors.controller';
import { InstructorsService } from './instructors.service';
import { PrismaService } from '../prisma/prisma.service';
import { CoursesService } from '../courses/courses.service';

@Module({
  controllers: [InstructorsController],
  providers: [
    InstructorsService,
    PrismaService,
    CoursesService, 
  ],
  exports: [InstructorsService],
})
export class InstructorsModule {}
