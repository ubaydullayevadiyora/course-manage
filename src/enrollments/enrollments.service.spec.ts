import { Test, TestingModule } from '@nestjs/testing';
import { EnrollmentsService } from './enrollments.service';
import { PrismaService } from '../prisma/prisma.service';
import { BadRequestException } from '@nestjs/common';

describe('EnrollmentsService', () => {
  let service: EnrollmentsService;
  let prisma: PrismaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        EnrollmentsService,
        {
          provide: PrismaService,
          useValue: {
            $transaction: jest.fn(),
            course: {
              findUnique: jest.fn(),
              update: jest.fn(), 
            },
            student: { findUnique: jest.fn() },
            enrollment: {
              findUnique: jest.fn(),
              create: jest.fn(),
            },
          },
        },
      ],
    }).compile();

    service = module.get<EnrollmentsService>(EnrollmentsService);
    prisma = module.get<PrismaService>(PrismaService);
  });

  describe('enroll', () => {
    it('should enroll student successfully', async () => {
      (prisma.course.findUnique as jest.Mock).mockResolvedValue({
        id: 1,
        capacity: 2,
        seatsAvailable: 2,
        _count: { enrollments: 0 },
      });

      (prisma.student.findUnique as jest.Mock).mockResolvedValue({
        id: 2,
        name: 'Test Student',
      });

      (prisma.enrollment.findUnique as jest.Mock).mockResolvedValue(null);

      (prisma.enrollment.create as jest.Mock).mockResolvedValue({
        id: 1,
        courseId: 1,
        studentId: 2,
      });

      (prisma.course.update as jest.Mock).mockResolvedValue({
        id: 1,
        seatsAvailable: 1,
      });

      (prisma.$transaction as jest.Mock).mockImplementation(async (cb) =>
        cb(prisma),
      );

      const result = await service.enroll({ courseId: 1, studentId: 2 });

      expect(result).toEqual({ id: 1, courseId: 1, studentId: 2 });
    });

    it('should throw error when no seats available', async () => {
      (prisma.course.findUnique as jest.Mock).mockResolvedValue({
        id: 1,
        capacity: 1,
        seatsAvailable: 0,
        _count: { enrollments: 1 },
      });

      (prisma.student.findUnique as jest.Mock).mockResolvedValue({
        id: 2,
        name: 'Test Student',
      });

      (prisma.enrollment.findUnique as jest.Mock).mockResolvedValue(null);

      (prisma.$transaction as jest.Mock).mockImplementation(async (cb) =>
        cb(prisma),
      );

      await expect(
        service.enroll({ courseId: 1, studentId: 2 }),
      ).rejects.toThrow(BadRequestException);
    });
  });
});
