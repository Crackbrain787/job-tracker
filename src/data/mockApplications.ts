import type { Application } from "../types/application";

export const mockApplications: Application[] = [
    {
        id: '1',
        company: 'Google',
        vacancy: 'Frontend - developer',
        appliedAt: '2026-09-20',
        status: 'pending'
    },
    {
        id: '2',
        company: 'Касперский',
        vacancy: 'JavaScript разработчик',
        appliedAt: '2026-10-20',
        status: 'invitation'
    },
    {
        id: '3',
        company: 'VK',
        vacancy: 'Frontend',
        appliedAt: '2026-09-11',
        status: 'invitation'
    },
    {
        id: '4',
        company: 'Ozon',
        vacancy: 'Frontend разработчик',
        appliedAt: '2026-09-25',
        status: 'invitation'
    },
    {
        id: '5',
        company: 'Wildberries',
        vacancy: 'Разработчик',
        appliedAt: '2026-09-27',
        status: 'pending'
    }
];