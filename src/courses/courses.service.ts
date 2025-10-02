import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';

@Injectable()
export class CoursesService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateCourseDto) {
    return this.prisma.course.create({
      data: {
        title: dto.title,
        description: dto.description,
        startDate: new Date(dto.startDate), 
        endDate: new Date(dto.endDate),
        capacity: dto.capacity,
        instructorId: dto.instructorId,
        seatsAvailable: dto.capacity,
      },
    });
  }

  async findAll(filter?: 'upcoming' | 'ongoing' | 'ended') {
    const now = new Date();
    let where = {};
    if (filter === 'upcoming') where = { startDate: { gt: now } };
    if (filter === 'ongoing')
      where = { startDate: { lte: now }, endDate: { gte: now } };
    if (filter === 'ended') where = { endDate: { lt: now } };

    return this.prisma.course.findMany({ where });
  }

  async findOne(id: number) {
    const course = await this.prisma.course.findUnique({ where: { id } });
    if (!course) throw new NotFoundException('Course not found');
    return course;
  }

  async update(id: number, dto: UpdateCourseDto) {
    const course = await this.findOne(id);

    let seatsAvailable = course.seatsAvailable;
    if (dto.capacity && dto.capacity !== course.capacity) {
      const enrolledCount = await this.prisma.enrollment.count({
        where: { courseId: id },
      });
      seatsAvailable = Math.max(0, dto.capacity - enrolledCount);
    }

    return this.prisma.course.update({
      where: { id },
      data: { ...dto, seatsAvailable },
    });
  }

  async remove(id: number) {
    const enrollments = await this.prisma.enrollment.findFirst({
      where: { courseId: id },
    });
    if (enrollments)
      throw new BadRequestException('Cannot delete course with enrollments');
    return this.prisma.course.delete({ where: { id } });
  }
}
