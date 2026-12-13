import type { Application } from "../types/application";
import { formatDate } from "../utils/formatDate";
import { useState } from "react";
import { isValidDate } from "../utils/isValidDate";
import type { ApplicationEvent, ApplicationEventType } from "../types/applicationEvent";
import { getLocalDate } from "../utils/getLocalDate";
import { MIN_YEAR } from "../constants/dateConstants";
import { isPendingTooLong } from "../utils/applicationStats";
import "./ApplicationCard.css";
import { useTranslation } from "react-i18next";

interface ApplicationCardProps {
    application: Application;
    onDelete: (id: string) => void;
    onUpdate: (application: Application) => void;
    events: ApplicationEvent[];
    onAddEvent: (applicationId: string, type: ApplicationEventType, date: string) => void;
    onDeleteEvent: (eventId: string) => void;
    onUpdateEvent: (updatedEvent: ApplicationEvent) => void;
}
export const ApplicationCard = ({application, onDelete, onUpdate, events, onAddEvent, onDeleteEvent, onUpdateEvent}: ApplicationCardProps) => {

    const { t } = useTranslation();

    const translatedEventLabels: Record<ApplicationEventType, string> = {
    invitation_received: t("events.invitation_received"),
    hr_interview_completed: t("events.hr_interview_completed"),
    technical_interview_completed: t("events.technical_interview_completed"),
    hr_interview_invited: t("events.hr_interview_invited"),
    technical_interview_invited: t("events.technical_interview_invited"),
    final_interview_invited: t("events.final_interview_invited"),
    final_interview_completed: t("events.final_interview_completed"),
    offer_received: t("events.offer_received"),
    rejection_received: t("events.rejection_received"),
    application_withdrawn: t("events.application_withdrawn"),
    };
    
    const [isEditing, setIsEditing] = useState(false);
    const [company, setCompany] = useState(application.company);
    const [vacancy, setVacancy] = useState(application.vacancy);
    const [appliedAt, setAppliedAt] = useState(application.appliedAt);
    const [status, setStatus] = useState(application.status);
    const [error, setError] = useState('');
    const [isAddingEvent, setIsAddingEvent] = useState(false);
    const [eventType, setEventType] = useState<ApplicationEventType>("invitation_received");
    const [eventDate, setEventDate] = useState(getLocalDate);
    const [editingEventId, setEditingEventId] = useState<string | null>(null);
    const [editingEventType, setEditingEventType] = useState<ApplicationEventType>("invitation_received");
    const [editingEventDate, setEditingEventDate] = useState('');
    const [addEventError, setAddEventError] = useState('');
    const [editEventError, setEditEventError] = useState('');

    const applicationEvents = events.filter(event => event.applicationId === application.id).sort((a, b) => b.date.localeCompare(a.date));

    const resetAddEventForm = () => {
    setIsAddingEvent(false);
    setAddEventError('');
    setEventType('invitation_received');
    setEventDate(getLocalDate());
};
    const resetEditEventForm = () => {
    setEditEventError('');
    setEditingEventId(null);
};

const hasNoResponse = isPendingTooLong(application, 3);
const statusClass = hasNoResponse ? 'status-noResponse' : `status-${application.status}`;

    return (
        <div className="application-card">
            {isEditing ? (
    <div>
        <input
        value={company}
        onChange={(event) => setCompany(event.target.value)}
        placeholder={t("applicationCard.companyPlaceholder")}
    />

    <input
        value={vacancy}
        onChange={(event) => setVacancy(event.target.value)}
        placeholder={t("applicationCard.vacancyPlaceholder")}
    />

    <input
        type="date"
        value={appliedAt}
        onChange={(event) => setAppliedAt(event.target.value)}
    />
    <select
    value={status}
    onChange={(event) => setStatus(event.target.value as Application['status'])}>
    <option value="pending">{t("statuses.sent")}</option>
    <option value="invitation">{t("statuses.invitation")}</option>
    <option value="rejected">{t("statuses.rejected")}</option>
    </select>
{error && <p role="alert">{error}</p>}
    <button
    className="app-button app-button--primary"
    type="button"
    onClick={() => 
        {if (!company.trim() || !vacancy.trim() || !appliedAt) {
    setError(t("validation.fillAllFields"));
    return;
}

if (!isValidDate(appliedAt)) {
    setError(t("validation.invalidDateSpecify"));
    return;
}


const today = getLocalDate();
if (appliedAt > today) {
    setError(t("validation.applicationDateFuture"));
    return;
}
const applicationYear = Number(appliedAt.split('-')[0]);
if(applicationYear < MIN_YEAR) {
setError(t("validation.applicationDateTooOld"));
return;
}
setError('');

        onUpdate({
        ...application,
        company,
        vacancy,
        appliedAt,
        status,
    });

    setIsEditing(false);}}>{t("common.save")}</button>

    <button
    className="app-button app-button--secondary"
    type="button"
    onClick={() => {
    setError('');
    setCompany(application.company);
    setVacancy(application.vacancy);
    setAppliedAt(application.appliedAt);
    setStatus(application.status);
    setIsEditing(false);
}}>{t("common.cancel")}</button>

    </div>
) : (
    <div>
        <div className="application-card__header">
            <div className="application-card__main-info">
        <h3>{application.company}</h3>
        <p className="application-vacancy">{application.vacancy}</p>
            </div>
            <div className="application-card__meta">
        <p className="application-date">
            {formatDate(application.appliedAt)}
        </p>
        <p className={`application-status ${statusClass}`}>
           {hasNoResponse ? t("statuses.noResponse") : t(`statuses.${application.status}`)}
        </p>
            </div>
        </div>
        <div className="application-card__events">
        <h4 className="application-card__events-title">
            {t("applicationCard.eventHistory")}
        </h4>
        <ul className="application-card__events-list">
    {applicationEvents.map(event => (
        <li key={event.id} className ="application-event">
             
            
            {isAddingEvent === false && editingEventId === event.id ? (
            <>
    <select
        value={editingEventType}
        onChange={(event) => setEditingEventType(event.target.value as ApplicationEventType)}
    >
        {Object.entries(translatedEventLabels).map(([type, label]) => (
            <option key={type} value={type}>
                {label}
            </option>
        ))}
    </select>
    <input
    type="date"
    value={editingEventDate}
    onChange={(event) => setEditingEventDate(event.target.value)}
/>
{editEventError && <p role="alert">{editEventError}</p>}
<button
    className="app-button app-button--secondary"
    type="button"
    onClick={() => {
        resetEditEventForm();
    }}
>
    {t("common.cancel")}
</button>
<button
    className="app-button app-button--primary"
    type="button"
    onClick={() => {
        if (!isValidDate(editingEventDate)) {
    setEditEventError(t("validation.invalidDateSpecify"));
    return;
}
const eventYear = Number(editingEventDate.split('-')[0]);
if(eventYear < MIN_YEAR) {
setEditEventError(t("validation.yearTooOld"));
return;
}
const today = getLocalDate();

if (editingEventDate > today) {
    setEditEventError(t("validation.eventDateFuture"));
    return;
}
        onUpdateEvent({
            id: event.id,
            applicationId: event.applicationId,
            type: editingEventType,
            date: editingEventDate,
        });

        resetEditEventForm();
    }}
>
    {t("common.save")}
</button>
</>
) : editingEventId === null && isAddingEvent === false ? (
    <>
    <span className="application-event__info">
        {translatedEventLabels[event.type]} — {formatDate(event.date)}
    </span>

    <div className="application-event__actions">
        <button
            className="app-button app-button--secondary"
            type="button"
            onClick={() => {
                setEditEventError('');
                setEditingEventId(event.id);
                setEditingEventType(event.type);
                setEditingEventDate(event.date);
            }}
        >
            {t("common.edit")}
        </button>

        <button
            className="app-button app-button--danger"
            type="button"
            onClick={() => onDeleteEvent(event.id)}
        >
            {t("common.delete")}
        </button>
    </div>
</>
) :  (
    <span>
        {translatedEventLabels[event.type]} — {formatDate(event.date)}
    </span>
)}
        </li>
    ))}
</ul>
    </div>
{isAddingEvent && (
    <div>
        <h4>{t("applicationCard.newEvent")}</h4>
        <select
    value={eventType}
    onChange={(event) => setEventType(event.target.value as ApplicationEventType)}
>
    {Object.entries(translatedEventLabels).map(([type, label]) => (
        <option key={type} value={type}>
            {label}
        </option>
    ))}
</select>
<input
    type="date"
    value={eventDate}
    onChange={(event) => setEventDate(event.target.value)}
/>
{addEventError && <p role="alert">{addEventError}</p>}
<button
    className="app-button app-button--primary"
    type="button"
    onClick={() => {
        if(!isValidDate(eventDate)) {
            setAddEventError(t("validation.invalidDateSpecify"));
            return;
        }
        const eventYear = Number(eventDate.split('-')[0]);
        if (eventYear < MIN_YEAR) {
        setAddEventError(t("validation.yearTooOld"));
        return;
        }
        const today = getLocalDate();
        if(eventDate > today) {
            setAddEventError(t("validation.dateCannotBeFuture"));
            return;
        } 

        onAddEvent(application.id, eventType, eventDate);
        resetAddEventForm();
    }}
>
    {t("applicationCard.saveEvent")}
</button>
<button
className="app-button app-button--secondary"
type="button"
onClick={() => {
    resetAddEventForm();
}}
>
{t("common.cancel")}
</button>
    </div>
    
)}


    </div>
)}
            {!isEditing && (
    <>
    <div className="application-card__actions">
        {editingEventId === null && isAddingEvent === false && (<button
            className="app-button app-button--primary"
            type="button"
            onClick={() => setIsAddingEvent(true)}
            >{t("applicationCard.addEvent")}</button>) }
        <button 
            className="app-button app-button--danger"
            type="button"
            onClick={() => onDelete(application.id)
            }
        >
            {t("common.delete")}
        </button>

        <button
            className="app-button app-button--secondary"
            type="button"
            onClick={() => {
            setCompany(application.company);
            setVacancy(application.vacancy);
            setAppliedAt(application.appliedAt);
            setStatus(application.status);
            setError('');
            resetEditEventForm();
            resetAddEventForm();
            setIsEditing(true)}}
        >
            {t("common.edit")}
        </button>
        </div>
    </>
)}
        </div>
    )
}