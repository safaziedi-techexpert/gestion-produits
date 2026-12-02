import { ApiProperty } from "@nestjs/swagger";

export class CreateStudentDto {
      @ApiProperty({ example: 'Laptop' })
  name: string;

  @ApiProperty({ example: 2500 })
  price: number;

}
