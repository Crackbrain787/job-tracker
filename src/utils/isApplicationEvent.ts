import type { ApplicationEvent, ApplicationEventType } from "../types/applicationEvent";
import { isValidDate } from "./isValidDate";

const eventTypes: ApplicationEventType[] = [
  "invitation_received",
  "hr_interview_completed",
  "technical_interview_completed",	
  "hr_interview_invited",	
  "technical_interview_invited",	
  "final_interview_invited",
  "final_interview_completed",	
  "offer_received",	
  "rejection_received",
  "application_withdrawn"
];

export function isApplicationEvent(value: unknown): value is ApplicationEvent {
     if (typeof value !== 'object' || value === null) {
    return false;
  }
  if (
  !('id' in value) ||
  !('applicationId' in value) ||
  !('type' in value) ||
  !('date' in value)
) {
  return false;
}
if (typeof value.id !== 'string' || typeof value.applicationId !== 'string' || typeof value.date !== 'string' || !isValidDate(value.date) || !eventTypes.includes(value.type as ApplicationEventType)) {
    return false;
  }
  return true;
}