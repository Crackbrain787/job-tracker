import type { Application } from "./types/application";
import { ApplicationCard } from "./components/ApplicationCard";
import type { ApplicationEvent, ApplicationEventType } from "./types/applicationEvent";
import "./ApplicationList.css";

interface ApplicationListProps {
    applications: Application[];
    onDelete: (id: string) => void;
    onUpdate: (application: Application) => void;
    totalApplicationsCount: number;
    searchQuery: string;
    events: ApplicationEvent[];
    onAddEvent: (applicationId: string, type: ApplicationEventType, date: string) => void;
    onDeleteEvent: (eventId: string) => void;
    onUpdateEvent: (updatedEvent: ApplicationEvent) => void;
}
export const ApplicationList = ({applications, onDelete, onUpdate, totalApplicationsCount, searchQuery, events, onAddEvent, onDeleteEvent, onUpdateEvent}: ApplicationListProps) => {
    if (applications.length === 0) {
    if (totalApplicationsCount === 0) {
        return <p>Откликов пока нет. Откликайся живее! Эйчарки не ждут!</p>;
    }
    if (searchQuery.trim() !== '') {
    return <p>По вашему запросу ничего не найдено.</p>;
}

    return <p>По выбранному фильтру откликов нет.</p>;
}
    return (
        <div className="application-list">
            {applications.map(application => {return <ApplicationCard key={application.id} application={application} onDelete = {onDelete} onUpdate={onUpdate} events={events} onAddEvent={onAddEvent} onDeleteEvent={onDeleteEvent} onUpdateEvent={onUpdateEvent}/>})}
        </div>
    )
}