import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateEnrollmentDto } from './dto/enrol.dto';
import { CompleteDto } from './dto/complete.dto';
import { UnenrollDto } from './dto/unenrol.dto';

@Injectable()
export class EnrollmentsService {
  constructor(private prisma: PrismaService) {}

  async enroll(dto: CreateEnrollmentDto) {
    return this.prisma.$transaction(async (tx) => {
      const course = await tx.course.findUnique({
        where: { id: dto.courseId },
        include: { enrollments: true },
      });

      if (!course) throw new NotFoundException('Course not found');

      if (course.seatsAvailable <= 0) {
        throw new BadRequestException('No seats available');
      }

      const student = await tx.student.findUnique({
        where: { id: dto.studentId },
      });
      if (!student) throw new NotFoundException('Student not found');

      const exists = await tx.enrollment.findUnique({
        where: {
          studentId_courseId: {
            studentId: dto.studentId,
            courseId: dto.courseId,
          },
        },
      });
      if (exists) throw new BadRequestException('Already enrolled');

      const enrollment = await tx.enrollment.create({
        data: {
          studentId: dto.studentId,
          courseId: dto.courseId,
        },
      });

      await tx.course.update({
        where: { id: dto.courseId },
        data: {
          seatsAvailable: course.seatsAvailable - 1,
        },
      });

      return enrollment;
    });
  }

  async complete(dto: CompleteDto) {
    return this.prisma.$transaction(async (tx) => {
      const enrollment = await tx.enrollment.findUnique({
        where: { id: dto.enrollmentId },
      });

      if (!enrollment) throw new NotFoundException('Enrollment not found');
      if (enrollment.completed)
        throw new BadRequestException('Already completed');

      return tx.enrollment.update({
        where: { id: dto.enrollmentId },
        data: {
          completed: true,
          completionDate: new Date(),
        },
      });
    });
  }

  async unenroll(dto: UnenrollDto) {
    return this.prisma.$transaction(async (tx) => {
      const enrollment = await tx.enrollment.findUnique({
        where: { id: dto.enrollmentId },
      });

      if (!enrollment) throw new NotFoundException('Enrollment not found');
      if (enrollment.completed) {
        throw new BadRequestException('Cannot unenroll a completed course');
      }

      await tx.enrollment.delete({
        where: { id: dto.enrollmentId },
      });

      await tx.course.update({
        where: { id: enrollment.courseId },
        data: {
          seatsAvailable: {
            increment: 1,
          },
        },
      });

      return { message: 'Unenrolled successfully' };
    });
  }

  async getActive() {
    return this.prisma.enrollment.findMany({
      where: { completed: false },
      include: {
        student: true,
        course: true,
      },
    });
  }
}
