import { Body, Controller, Get, Post } from '@nestjs/common';
import { EnrollmentsService } from './enrollments.service';
import { CreateEnrollmentDto } from './dto/enrol.dto';
import { CompleteDto } from './dto/complete.dto';
import { UnenrollDto } from './dto/unenrol.dto';

@Controller('enrollments')
export class EnrollmentsController {
  constructor(private readonly enrollmentsService: EnrollmentsService) {}

  @Post('enroll')
  enroll(@Body() dto: CreateEnrollmentDto) {
    return this.enrollmentsService.enroll(dto);
  }

  @Post('complete')
  complete(@Body() dto: CompleteDto) {
    return this.enrollmentsService.complete(dto);
  }

  @Post('unenroll')
  unenroll(@Body() dto: UnenrollDto) {
    return this.enrollmentsService.unenroll(dto);
  }

  @Get('active')
  getActive() {
    return this.enrollmentsService.getActive();
  }
}
