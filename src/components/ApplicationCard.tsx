import type { Application } from "../types/application";
import { statusLabels } from "../utils/applicationStatus";
import { formatDate } from "../utils/formatDate";
import { useState } from "react";
import { isValidDate } from "../utils/isValidDate";
import type { ApplicationEvent, ApplicationEventType } from "../types/applicationEvent";
import { eventLabels } from "../utils/applicationEventLabels";
import { getLocalDate } from "../utils/getLocalDate";
import { MIN_YEAR } from "../constants/dateConstants";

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

    return (
        <div className="application-card">
            {isEditing ? (
    <div>
        <input
        value={company}
        onChange={(event) => setCompany(event.target.value)}
        placeholder="Название компании"
    />

    <input
        value={vacancy}
        onChange={(event) => setVacancy(event.target.value)}
        placeholder="Название вакансии"
    />

    <input
        type="date"
        value={appliedAt}
        onChange={(event) => setAppliedAt(event.target.value)}
    />
    <select
    value={status}
    onChange={(event) => setStatus(event.target.value as Application['status'])}>
    <option value="pending">Отклик отправлен</option>
    <option value="invitation">Приглашение</option>
    <option value="rejected">Отказ</option>
    </select>
{error && <p role="alert">{error}</p>}
    <button
    type="button"
    onClick={() => 
        {if (!company.trim() || !vacancy.trim() || !appliedAt) {
    setError('Заполни все поля');
    return;
}

if (!isValidDate(appliedAt)) {
    setError('Укажи корректную дату');
    return;
}


const today = getLocalDate();
if (appliedAt > today) {
    setError('Дата отклика не может быть в будущем');
    return;
}
const applicationYear = Number(appliedAt.split('-')[0]);
if(applicationYear < MIN_YEAR) {
setError('Ты не мог откликаться так давно');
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

    setIsEditing(false);}}>Сохранить</button>

    <button
    type="button"
    onClick={() => {
    setError('');
    setCompany(application.company);
    setVacancy(application.vacancy);
    setAppliedAt(application.appliedAt);
    setStatus(application.status);
    setIsEditing(false);
}}>Отмена</button>

    </div>
) : (
    <div>
        <h3>{application.company}</h3>
        <p className="application-vacancy">{application.vacancy}</p>
        <p className="application-date">
            {formatDate(application.appliedAt)}
        </p>
        <p className={`application-status status-${application.status}`}>
            {statusLabels[application.status]}
        </p>
        <h4>История событий</h4>
        <ul>
    {applicationEvents.map(event => (
        <li key={event.id}>
             
            
            {isAddingEvent === false && editingEventId === event.id ? (
            <>
    <select
        value={editingEventType}
        onChange={(event) => setEditingEventType(event.target.value as ApplicationEventType)}
    >
        {Object.entries(eventLabels).map(([type, label]) => (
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
    type="button"
    onClick={() => {
        resetEditEventForm();
    }}
>
    Отмена
</button>
<button
    type="button"
    onClick={() => {
        if (!isValidDate(editingEventDate)) {
    setEditEventError('Укажи корректную дату');
    return;
}
const eventYear = Number(editingEventDate.split('-')[0]);
if(eventYear < MIN_YEAR) {
setEditEventError('Год не может быть раньше 2000');
return;
}
const today = getLocalDate();

if (editingEventDate > today) {
    setEditEventError('Дата события не может быть в будущем');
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
    Сохранить
</button>
</>
) : editingEventId === null && isAddingEvent === false ? (
    <>
    <button onClick={ () => onDeleteEvent(event.id)}>
                 Удалить
            </button>
            <button
    onClick={() => {
        setEditEventError('');
        setEditingEventId(event.id);
        setEditingEventType(event.type);
        setEditingEventDate(event.date);
    }}
>
    Редактировать
</button>
<span>
        {eventLabels[event.type]} — {formatDate(event.date)}
    </span>
    </>
) :  (
    <span>
        {eventLabels[event.type]} — {formatDate(event.date)}
    </span>
)}
        </li>
    ))}
</ul>
{editingEventId === null && isAddingEvent === false && (<button
    type="button"
    onClick={() => setIsAddingEvent(true)}
>
    Добавить событие
</button>) }
{isAddingEvent && (
    <div>
        <h4>Новое событие</h4>
        <select
    value={eventType}
    onChange={(event) => setEventType(event.target.value as ApplicationEventType)}
>
    {Object.entries(eventLabels).map(([type, label]) => (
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
    type="button"
    onClick={() => {
        if(!isValidDate(eventDate)) {
            setAddEventError('Укажи корректную дату');
            return;
        }
        const eventYear = Number(eventDate.split('-')[0]);
        if (eventYear < MIN_YEAR) {
        setAddEventError('Год не может быть раньше 2000');
        return;
        }
        const today = getLocalDate();
        if(eventDate > today) {
            setAddEventError('Не может быть в будущем');
            return;
        } 

        onAddEvent(application.id, eventType, eventDate);
        resetAddEventForm();
    }}
>
    Сохранить событие
</button>
<button
type="button"
onClick={() => {
    resetAddEventForm();
}}
>
Отмена
</button>
    </div>
    
)}


    </div>
)}
            {!isEditing && (
    <>
        <button
            type="button"
            onClick={() => onDelete(application.id)
            }
        >
            Удалить
        </button>

        <button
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
            Редактировать
        </button>
    </>
)}
        </div>
    )
}