import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { initialBookings } from './bookings.data.js'; // ดึงข้อมูลจากไฟล์ data มาใช้

@Injectable()
export class BookingsService {
    // ก๊อปปี้ข้อมูลจากไฟล์ data มาเก็บในตัวแปร
    private items = [...initialBookings];
    private nextId = 3;
    private rooms = ['R301', 'R302', 'R401', 'R402'];

    // ฟังก์ชันเช็กรูปแบบ
    private isValidDate(dateStr: any) {
        if (typeof dateStr !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return false;
        const d = new Date(dateStr);
        return !Number.isNaN(d.getTime()) && d.toISOString().startsWith(dateStr);
    }

    // เช็กความถูกต้องข้อมูลตอนเพิ่มและแก้ไข
    private check(b: any) {
        if (!this.rooms.includes(b.room)) {
            throw new BadRequestException('room ต้องเป็น R301, R302, R401 หรือ R402 เท่านั้น');
        }
        if (typeof b.bookedBy !== 'string' || b.bookedBy.trim().length < 1 || b.bookedBy.trim().length > 80) {
            throw new BadRequestException('bookedBy ต้องยาว 1-80 อักขระ');
        }
        if (!this.isValidDate(b.date)) {
            throw new BadRequestException('date ต้องอยู่ในรูปแบบ YYYY-MM-DD');
        }
        if (!Number.isInteger(b.startHour) || b.startHour < 8 || b.startHour > 18) {
            throw new BadRequestException('startHour ต้องเป็นจำนวนเต็ม 8-18');
        }
        if (!Number.isInteger(b.hours) || b.hours < 1 || b.hours > 4) {
            throw new BadRequestException('hours ต้องเป็นจำนวนเต็ม 1-4');
        }
    }

    // ดึงทั้งหมด + กรอง room และ date
    findAll(room?: string, date?: string) {
        if (room && !this.rooms.includes(room)) {
            throw new BadRequestException('room ไม่ถูกต้อง');
        }
        if (date && !this.isValidDate(date)) {
            throw new BadRequestException('date ต้องอยู่ในรูปแบบ YYYY-MM-DD');
        }

        return this.items.filter(
            (x) => (!room || x.room === room) && (!date || x.date === date),
        );
    }

    // ค้นหาจากชื่อผู้จอง (ไม่สนพิมพ์เล็ก-ใหญ่)
    search(q?: string) {
        if (!q) return this.items;
        const kw = q.toLowerCase();
        return this.items.filter((x) => x.bookedBy.toLowerCase().includes(kw));
    }

    // ดูรายชิ้น
    findOne(id: number) {
        const item = this.items.find((x) => x.id === id);
        if (!item) throw new NotFoundException('ไม่พบข้อมูลการจอง');
        return item;
    }

    // เพิ่มการจองใหม่
    create(body: any) {
        this.check(body);
        const newItem = { id: this.nextId++, ...body, bookedBy: body.bookedBy.trim() };
        this.items.push(newItem);
        return newItem;
    }

    // แก้ไขการจอง
    update(id: number, body: any) {
        const item = this.findOne(id);
        const updated = { ...item, ...body, id };
        this.check(updated);
        updated.bookedBy = updated.bookedBy.trim();
        Object.assign(item, updated);
        return item;
    }

    // ลบการจอง
    remove(id: number) {
        const idx = this.items.findIndex((x) => x.id === id);
        if (idx === -1) throw new NotFoundException('ไม่พบข้อมูลการจอง');
        return this.items.splice(idx, 1)[0];
    }
}