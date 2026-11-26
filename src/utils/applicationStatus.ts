import type { ApplicationStatus } from "../types/application"

export const statusLabels: Record<ApplicationStatus, string> = {
    pending: 'Ожидает ответа',
    invitation: 'Приглашение',
    rejected: 'Отказ',
}
