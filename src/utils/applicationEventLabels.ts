import type { ApplicationEventType } from "../types/applicationEvent";

export const eventLabels: Record<ApplicationEventType, string> = {
    invitation_received: "Получено приглашение",
    hr_interview_completed: "HR-собеседование пройдено",
    technical_interview_completed: "Техническое собеседование пройдено",
    hr_interview_invited: "Приглашение на интервью с hr",
    technical_interview_invited: "Приглашение на техническое интервью",	
    final_interview_invited: "Приглашение на финальное интервью",
    final_interview_completed: "Финальное интервью пройдено",
    offer_received: "Оффер получен",
    rejection_received: "Получен отказ",
    application_withdrawn: "Отклик отозван"
};