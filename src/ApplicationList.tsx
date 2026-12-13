import type { Application } from "./types/application";
import { ApplicationCard } from "./components/ApplicationCard";
import type { ApplicationEvent, ApplicationEventType } from "./types/applicationEvent";
import "./ApplicationList.css";
import { useTranslation } from "react-i18next";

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

    const { t } = useTranslation();

    if (applications.length === 0) {
    if (totalApplicationsCount === 0) {
        return <p>{t("emptyStates.noApplications")}</p>;
    }
    if (searchQuery.trim() !== '') {
    return <p>{t("emptyStates.noSearchResults")}</p>;
}

    return <p>{t("emptyStates.noFilteredApplications")}</p>;
}
    return (
        <div className="application-list">
            {applications.map(application => {return <ApplicationCard key={application.id} application={application} onDelete = {onDelete} onUpdate={onUpdate} events={events} onAddEvent={onAddEvent} onDeleteEvent={onDeleteEvent} onUpdateEvent={onUpdateEvent}/>})}
        </div>
    )
}