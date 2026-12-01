// เก็บข้อมูลอุปกรณ์เริ่มต้นของห้องปฏิบัติการ
export type Equipment = {
    id: number;
    name: string;
    type: string;
    status: string;
    pricePerDay: number;
    year: number;
};

export const initialEquipments = [
    {
        id: 1,
        name: 'Canon EOS R6',
        type: 'camera',
        status: 'available',
        pricePerDay: 800,
        year: 2566,
    },
    {
        id: 2,
        name: 'MacBook Pro',
        type: 'laptop',
        status: 'borrowed',
        pricePerDay: 1200,
        year: 2567,
    },
    {
        id: 3,
        name: 'Epson Projector X500',
        type: 'projector',
        status: 'available',
        pricePerDay: 450,
        year: 2568,
    },
];