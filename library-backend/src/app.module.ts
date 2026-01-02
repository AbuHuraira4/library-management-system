import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { BooksModule } from './books/books.module';
import { MembersModule } from './members/members.module';
import { BorrowModule } from './borrow/borrow.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }), // 👈 LOAD .env
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT) || 5432,
      username: process.env.DB_USERNAME,
      password: String(process.env.DB_PASSWORD), // 👈 FORCE STRING
      database: process.env.DB_DATABASE,
      autoLoadEntities: true,
      synchronize: true, // LAB ONLY
    }),
    BooksModule,
    MembersModule,
    BorrowModule,
  ],
})
export class AppModule {}
