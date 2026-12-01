import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query } from '@nestjs/common';
import { MenusService } from './menus.service.js';

@Controller('v1/menus')
export class MenusController {
  constructor(private readonly service: MenusService) { }

  @Get('search') // ค้นหา (วางไว้บนสุดกันชนกับ :id)
  search(@Query('q') q?: string) {
    return this.service.search(q);
  }

  @Get() // ดูทั้งหมด + กรอง
  findAll(@Query('shop') shop?: string, @Query('maxPrice') maxPrice?: string) {
    return this.service.findAll(shop, maxPrice);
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