import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { initialMenus } from './menus.data.js'; // ดึงข้อมูลจากไฟล์ data มาใช้

@Injectable()
export class MenusService {
    // ก๊อปปี้ข้อมูลจากไฟล์ data มาเก็บในตัวแปร (เวลารีเซ็ตเซิร์ฟเวอร์ ข้อมูลเริ่มต้นจะได้ไม่เพี้ยน)
    private items = [...initialMenus];
    private nextId = 4;
    private categories = ['rice', 'noodle', 'drink', 'dessert'];

    // เช็กความถูกต้องของข้อมูล
    private check(b: any) {
        if (typeof b.name !== 'string' || b.name.trim().length < 1 || b.name.trim().length > 120) {
            throw new BadRequestException('name ต้องยาว 1-120 อักขระ');
        }
        if (typeof b.shop !== 'string' || b.shop.trim().length < 1 || b.shop.trim().length > 60) {
            throw new BadRequestException('shop ต้องยาว 1-60 อักขระ');
        }
        if (!this.categories.includes(b.category)) throw new BadRequestException('category ไม่ถูกต้อง');
        if (!Number.isInteger(b.price) || b.price < 10 || b.price > 500) {
            throw new BadRequestException('price ต้องเป็นจำนวนเต็ม 10-500');
        }
        if (!Number.isInteger(b.spicyLevel) || b.spicyLevel < 0 || b.spicyLevel > 5) {
            throw new BadRequestException('spicyLevel ต้องเป็นจำนวนเต็ม 0-5');
        }
    }

    // ดึงทั้งหมด + กรอง shop และ maxPrice
    findAll(shop?: string, maxPrice?: string) {
        let max: number | undefined;
        if (maxPrice !== undefined) {
            max = Number(maxPrice);
            if (maxPrice.trim() === '' || !Number.isInteger(max) || max < 0) {
                throw new BadRequestException('maxPrice ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป');
            }
        }

        return this.items.filter(
            (x) => (!shop || x.shop === shop) && (max === undefined || x.price <= max),
        );
    }

    // ค้นหาจากชื่ออาหารและชื่อร้าน (ไม่สนพิมพ์เล็ก-ใหญ่)
    search(q?: string) {
        if (!q) return this.items;
        const kw = q.toLowerCase();
        return this.items.filter(
            (x) => x.name.toLowerCase().includes(kw) || x.shop.toLowerCase().includes(kw),
        );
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
        const newItem = { id: this.nextId++, ...body, name: body.name.trim(), shop: body.shop.trim() };
        this.items.push(newItem);
        return newItem;
    }

    // แก้ไข
    update(id: number, body: any) {
        const item = this.findOne(id);
        const updated = { ...item, ...body, id };
        this.check(updated);
        updated.name = updated.name.trim();
        updated.shop = updated.shop.trim();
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