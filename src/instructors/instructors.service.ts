import {
  Injectable,
  NotFoundException,
  BadRequestException,
  Logger,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateInstructorDto } from './dto/create-instructor.dto';

@Injectable()
export class InstructorsService {
  private readonly logger = new Logger(InstructorsService.name);

  constructor(private prisma: PrismaService) {}

  async create(dto: CreateInstructorDto) {
    try {
      const instructor = await this.prisma.instructor.create({ data: dto });
      this.logger.log(`Instructor created: ${instructor.id}`);
      return instructor;
    } catch (err) {
      throw new BadRequestException('Email already exists');
    }
  }

  async findAll() {
    return this.prisma.instructor.findMany();
  }

  async findCourses(id: number) {
    const instructor = await this.prisma.instructor.findUnique({
      where: { id },
      include: { courses: true },
    });
    if (!instructor) throw new NotFoundException('Instructor not found');
    return instructor.courses;
  }
}
