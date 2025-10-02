import { Module } from '@nestjs/common';
import { CoursesModule } from './courses/courses.module';
import { InstructorsModule } from './instructors/instructors.module';
import { StudentsModule } from './students/students.module';
import { EnrollmentsModule } from './enrollments/enrollments.module';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [
    CoursesModule,
    InstructorsModule,
    StudentsModule,
    EnrollmentsModule,
    PrismaModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
