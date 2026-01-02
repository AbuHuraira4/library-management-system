import { IsString, IsOptional } from 'class-validator';

export class CreateBorrowDto {
  @IsString()
  memberName: string;

  @IsString()
  bookTitle: string;

  @IsString()
  borrowDate: string;

  @IsOptional()
  @IsString()
  returnDate?: string;
}
