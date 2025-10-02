import {
  Injectable,
  NotFoundException,
  BadRequestException,
  Logger,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateStudentDto } from './dto/create-student.dto';

@Injectable()
export class StudentsService {
  private readonly logger = new Logger(StudentsService.name);

  constructor(private prisma: PrismaService) {}

  async create(dto: CreateStudentDto) {
    try {
      const student = await this.prisma.student.create({ data: dto });
      this.logger.log(`Student created: ${student.id}`);
      return student;
    } catch (err) {
      throw new BadRequestException('Email already exists');
    }
  }

  async findAll() {
    return this.prisma.student.findMany();
  }

  async findOne(id: number) {
    const student = await this.prisma.student.findUnique({
      where: { id },
      include: { enrollments: { include: { course: true } } },
    });
    if (!student) throw new NotFoundException('Student not found');
    return student;
  }

  async history(id: number) {
    const student = await this.prisma.student.findUnique({
      where: { id },
      include: { enrollments: { include: { course: true } } },
    });
    if (!student) throw new NotFoundException('Student not found');
    return student.enrollments; 
  }
}
