import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query } from '@nestjs/common';
import { BookingsService } from './bookings.service.js';

@Controller('v1/bookings')
export class BookingsController {
  constructor(private readonly service: BookingsService) { }

  @Get('search') // ค้นหาจากชื่อผู้จอง
  search(@Query('q') q?: string) {
    return this.service.search(q);
  }

  @Get() // ดูทั้งหมด + กรองด้วย
  findAll(@Query('room') room?: string, @Query('date') date?: string) {
    return this.service.findAll(room, date);
  }

  @Get(':id') // ดูรายชิ้น
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Post() // เพิ่มการจองใหม่
  create(@Body() body: any) {
    return this.service.create(body);
  }

  @Patch(':id') // แก้ไขการจอง
  update(@Param('id', ParseIntPipe) id: number, @Body() body: any) {
    return this.service.update(id, body);
  }

  @Delete(':id') // ลบการจอง
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
