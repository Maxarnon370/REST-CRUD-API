import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { initialEquipments } from './equipments.data.js'; // ดึงข้อมูลจากไฟล์ data มาใช้

@Injectable()
export class EquipmentsService {
    // ก๊อปปี้ข้อมูลจากไฟล์ data มาเก็บในตัวแปร
    private items = [...initialEquipments];
    private nextId = 4;

    // รายการค่าที่อนุญาต
    private types = ['camera', 'laptop', 'sensor', 'projector'];
    private statuses = ['available', 'borrowed', 'repair'];

    // ฟังก์ชันเช็กข้อมูลตอนเพิ่ม/แก้ไข
    private check(b: any) {
        if (typeof b.name !== 'string' || b.name.trim().length < 1 || b.name.trim().length > 120) {
            throw new BadRequestException('name ต้องยาว 1-120 อักขระ');
        }
        if (!this.types.includes(b.type)) throw new BadRequestException('type ไม่ถูกต้อง');
        if (!this.statuses.includes(b.status)) throw new BadRequestException('status ไม่ถูกต้อง');
        if (!Number.isInteger(b.pricePerDay) || b.pricePerDay < 0 || b.pricePerDay > 5000) {
            throw new BadRequestException('pricePerDay ต้องเป็นจำนวนเต็ม 0-5000');
        }
        if (!Number.isInteger(b.year) || b.year < 2550 || b.year > 2569) {
            throw new BadRequestException('year ต้องเป็นจำนวนเต็ม 2550-2569');
        }
    }

    // ดึงทั้งหมด + กรอง (ถ้าส่งค่าผิดคืน 400)
    findAll(type?: string, status?: string) {
        if (type && !this.types.includes(type)) throw new BadRequestException('type ไม่ถูกต้อง');
        if (status && !this.statuses.includes(status)) throw new BadRequestException('status ไม่ถูกต้อง');

        return this.items.filter(
            (x) => (!type || x.type === type) && (!status || x.status === status),
        );
    }

    // ค้นหาจากชื่อ (ไม่สนพิมพ์เล็ก-ใหญ่)
    search(q?: string) {
        if (!q) return this.items;
        return this.items.filter((x) => x.name.toLowerCase().includes(q.toLowerCase()));
    }

    // ดูรายชิ้น
    findOne(id: number) {
        const item = this.items.find((x) => x.id === id);
        if (!item) throw new NotFoundException('ไม่พบข้อมูล');
        return item;
    }

    // เพิ่มใหม่
    create(body: any) {
        this.check(body);
        const newItem = { id: this.nextId++, ...body, name: body.name.trim() };
        this.items.push(newItem);
        return newItem;
    }

    // แก้ไข
    update(id: number, body: any) {
        const item = this.findOne(id);
        const updated = { ...item, ...body, id };
        this.check(updated);
        updated.name = updated.name.trim();
        Object.assign(item, updated);
        return item;
    }

    // ลบ
    remove(id: number) {
        const idx = this.items.findIndex((x) => x.id === id);
        if (idx === -1) throw new NotFoundException('ไม่พบข้อมูล');
        return this.items.splice(idx, 1)[0];
    }
}