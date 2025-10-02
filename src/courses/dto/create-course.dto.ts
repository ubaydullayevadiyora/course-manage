import {
  IsString,
  IsNotEmpty,
  IsInt,
  Min,
  IsDateString,
} from 'class-validator';

export class CreateCourseDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  description: string;

  @IsDateString()
  startDate: string; 

  @IsDateString()
  endDate: string;

  @IsInt()
  @Min(1)
  capacity: number;

  @IsInt()
  instructorId: number;
}
