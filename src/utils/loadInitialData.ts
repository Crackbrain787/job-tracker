import type { InitialData } from "../types/storage";
import type { Application } from "../types/application";
import { isApplication } from "./isApplication";
import type { ApplicationEvent } from "../types/applicationEvent";
import { isApplicationEvent } from "./isApplicationEvent";

export const loadInitialData = (): InitialData => {
    let applicationsError = false;
    let eventsError = false;
    let applications: Application[] = [];
    let events: ApplicationEvent[] = [];
try {
    const savedApplications = localStorage.getItem('applications');
    if (savedApplications !== null) {
        const parsedApplications = JSON.parse(savedApplications);
        if(Array.isArray(parsedApplications) && parsedApplications.every(isApplication)) {
            applications = parsedApplications  
        }else{
            applicationsError = true;
        }
    }
    } catch { 
         applicationsError = true;
    } 

try {
    const savedEvents = localStorage.getItem('events');
    if(savedEvents !== null) {
        const parsedEvents = JSON.parse(savedEvents);
        if(Array.isArray(parsedEvents) && parsedEvents.every(isApplicationEvent)) {
            events = parsedEvents;
        } else {
            eventsError = true;
        }
    }
} catch {
    eventsError = true;
}
return {
    applications,
    events,
    applicationsError,
    eventsError
}
}
