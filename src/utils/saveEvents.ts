import type { ApplicationEvent } from "../types/applicationEvent";

export const saveEvents = (events: ApplicationEvent[]): boolean => {
    try {
        localStorage.setItem('events', JSON.stringify(events));
        return true;
    } catch {
        return false;
    }
};