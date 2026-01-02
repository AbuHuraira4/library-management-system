import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Borrow {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  memberName: string;

  @Column()
  bookTitle: string;

  @Column()
  borrowDate: string;

  @Column({ nullable: true })
  returnDate: string;
}
