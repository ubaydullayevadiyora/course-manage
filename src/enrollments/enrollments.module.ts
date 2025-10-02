import { Module } from '@nestjs/common';
import { EnrollmentsController } from './enrollments.controller';
import { EnrollmentsService } from './enrollments.service';
import { PrismaService } from '../prisma/prisma.service';
import { CoursesService } from '../courses/courses.service';
import { StudentsService } from '../students/students.service';

@Module({
  controllers: [EnrollmentsController],
  providers: [
    EnrollmentsService,
    PrismaService,
    CoursesService, 
    StudentsService, 
  ],
  exports: [EnrollmentsService],
})
export class EnrollmentsModule {}
