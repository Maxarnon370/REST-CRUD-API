// เก็บข้อมูลการจองห้องประชุมเริ่มต้นของระบบ
export type Booking = {
    id: number;
    room: string;
    bookedBy: string;
    date: string;
    startHour: number;
    hours: number;
};

export const initialBookings = [
    {
        id: 1,
        room: 'R301',
        bookedBy: 'Somchai',
        date: '2026-12-01',
        startHour: 9,
        hours: 2,
    },
    {
        id: 2,
        room: 'R401',
        bookedBy: 'Nattapong',
        date: '2026-12-02',
        startHour: 13,
        hours: 3,
    },
];
