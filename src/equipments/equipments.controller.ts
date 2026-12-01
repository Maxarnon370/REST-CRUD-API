import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query } from '@nestjs/common';
import { EquipmentsService } from './equipments.service.js';

@Controller('v1/equipments')
export class EquipmentsController {
  constructor(private readonly service: EquipmentsService) { }

  @Get('search') // ค้นหา (ต้องอยู่บน :id เสมอ)
  search(@Query('q') q?: string) {
    return this.service.search(q);
  }

  @Get() // ดูทั้งหมด + กรอง
  findAll(@Query('type') type?: string, @Query('status') status?: string) {
    return this.service.findAll(type, status);
  }

  @Get(':id') // ดูรายชิ้น
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Post() // เพิ่มใหม่
  create(@Body() body: any) {
    return this.service.create(body);
  }

  @Patch(':id') // แก้ไข
  update(@Param('id', ParseIntPipe) id: number, @Body() body: any) {
    return this.service.update(id, body);
  }

  @Delete(':id') // ลบ
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}