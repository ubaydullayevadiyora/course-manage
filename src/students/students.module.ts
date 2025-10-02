import { Module } from '@nestjs/common';
import { StudentsController } from './students.controller';
import { StudentsService } from './students.service';
import { PrismaService } from '../prisma/prisma.service';
import { EnrollmentsService } from '../enrollments/enrollments.service';

@Module({
  controllers: [StudentsController],
  providers: [
    StudentsService,
    PrismaService,
    EnrollmentsService, 
  ],
  exports: [StudentsService],
})
export class StudentsModule {}
