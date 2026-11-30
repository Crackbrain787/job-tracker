import type { ApplicationEvent, ApplicationEventType } from "../types/applicationEvent";

    export const getUniqueApplicationCountByEventType = (events: ApplicationEvent[], eventType: ApplicationEventType): number => {
        const filteredEvents = events.filter(event => event.type === eventType);
        const applicationId = filteredEvents.map(event => event.applicationId);
        const uniqueIds = new Set(applicationId);
        const sizeId = uniqueIds.size
        return sizeId;
    } 

    export const filterEventsByDate = (events: ApplicationEvent[], startDate: string, endDate: string): ApplicationEvent[] => {
        return events.filter(event => event.date >= startDate && event.date <= endDate);
    }

    export const getInterviewStats = (
        periodEvents: ApplicationEvent[],
        allEvents: ApplicationEvent[],
        invitedType: ApplicationEventType,
        completedType: ApplicationEventType
    ) => {
        const invitedEvents = periodEvents.filter(
            event => event.type === invitedType
        );
        const invitedIds = new Set(
            invitedEvents.map(event => event.applicationId)
        );
        const completedEvents = allEvents.filter(
            event => event.type === completedType && invitedIds.has(event.applicationId)
        );
        const completedIds = new Set( completedEvents.map(event => event.applicationId)
        );
        const invitedCount = invitedIds.size;
        const completedCount = completedIds.size;
        const conversion = invitedCount === 0
        ? null
        : (completedCount / invitedCount) * 100;
    return {
        invited: invitedCount,
        completed: completedCount,
        conversion
    };
};