// เก็บข้อมูลรายการอาหารเริ่มต้นของระบบ
export type Menu = {
    id: number;
    name: string;
    shop: string;
    category: string;
    price: number;
    spicyLevel: number;
};

export const initialMenus = [
    {
        id: 1,
        name: 'ข้าวกะเพราหมูสับ',
        shop: 'ป้าแจ่ม',
        category: 'rice',
        price: 45,
        spicyLevel: 3,
    },
    {
        id: 2,
        name: 'ก๋วยเตี๋ยวเรือ',
        shop: 'ลุงพล',
        category: 'noodle',
        price: 50,
        spicyLevel: 2,
    },
    {
        id: 3,
        name: 'ชาไทยเย็น',
        shop: 'มุมกาแฟ',
        category: 'drink',
        price: 25,
        spicyLevel: 0,
    },
];