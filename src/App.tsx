import { ApplicationList } from "./ApplicationList";
import { ApplicationStats } from "./components/ApplicationStats";
import { useState } from "react";
import { ApplicationFilter } from "./components/ApplicationFilter";
import type { ApplicationFilterValue, Application, } from "./types/application";
import { ApplicationForm } from "./components/ApplicationForm";
import { isPendingTooLong } from "./utils/applicationStats";
import { exportApplications } from "./utils/exportApplications";
import type { ApplicationEvent, ApplicationEventType  } from "./types/applicationEvent";
import { loadInitialData } from "./utils/loadInitialData";
import { saveApplications } from "./utils/saveApplications";
import { saveEvents } from "./utils/saveEvents";
import { exportApplicationsToExcel } from "./utils/exportApplicationsToExcel";
import AppLayout from "./layout/AppLayout";

function App() {
  const[filter, setFilter] = useState<ApplicationFilterValue>(`all`);
  
  const [searchQuery, setSearchQuery] = useState('');
  const [initialData] = useState(() => loadInitialData());
  const [applications, setApplications] = useState<Application[]>(initialData.applications);
  const [events, setEvents] = useState<ApplicationEvent[]>(initialData.events);
  const [applicationsError, setApplicationsError] = useState<boolean>(initialData.applicationsError);
  const [eventsError, setEventsError] = useState<boolean>(initialData.eventsError);
  const [applicationsSaveError, setApplicationsSaveError] = useState(false);
  const [eventsSaveError, setEventsSaveError] = useState(false);
  
const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredApplications =
    filter === 'all'
        ? applications
        : filter === 'noResponse'
            ? applications.filter(application =>
                isPendingTooLong(application, 3)
            )
            : applications.filter(
                application => application.status === filter
            );

            const searchedApplications = filteredApplications.filter(application => {
    return (
        application.company.toLowerCase().includes(normalizedQuery) ||
        application.vacancy.toLowerCase().includes(normalizedQuery)
    );
});

const sortedApplications = [...searchedApplications].sort((a, b) =>
  b.appliedAt.localeCompare(a.appliedAt)
);

  const handleAddApplication = (company: string, vacancy: string, appliedAt: string) => {
    const newApplication: Application = {
      id: crypto.randomUUID(),
      company,
      vacancy,
      appliedAt,
      status: 'pending', 
    }
    const updatedApplications = [...applications, newApplication];
    setApplications(updatedApplications); 
    setApplicationsSaveError(!saveApplications(updatedApplications));
  }

  const handleAddEvent = (applicationId: string, type: ApplicationEventType, date: string) => {
     const newEvent: ApplicationEvent = {
      id: crypto.randomUUID(),
      applicationId,
      type,
      date,
     }
     const updatedEvents = [...events, newEvent];
     setEvents(updatedEvents);
     setEventsSaveError(!saveEvents(updatedEvents));
  }

  const handleDeleteApplication = (id: string) => {
      const updatedApplications = applications.filter(application => application.id !== id);
      setApplications(updatedApplications);
      setApplicationsSaveError(!saveApplications(updatedApplications));
    
    const updatedEvents = events.filter(event => event.applicationId !== id);
    setEvents(updatedEvents);
    setEventsSaveError(!saveEvents(updatedEvents));
  }

  const handleDeleteEvent = (id: string) => {
    const updatedEvents = events.filter(event => event.id !== id);
    setEvents(updatedEvents);
    setEventsSaveError(!saveEvents(updatedEvents));
  }

  const handleUpdateApplication = (updatedApplication: Application) => {
    const updatedApplications = applications.map(application =>
            application.id === updatedApplication.id
                ? updatedApplication
                : application
        )
        setApplications(updatedApplications);
        setApplicationsSaveError(!saveApplications(updatedApplications));
};

const handleResetStorage = () => {
  if(applicationsError === true) {
  localStorage.removeItem('applications'); 
  setApplications([]);
  setApplicationsError(false);
  setApplicationsSaveError(!saveApplications([]));
}
  if(eventsError === true) {
  localStorage.removeItem('events');
  setEvents([]);
  setEventsError(false);
  setEventsSaveError(!saveEvents([]));
  }
}

const handleUpdateEvent = (updateEvent: ApplicationEvent) => {
  const updatedEvents = events.map(event => {
            return event.id === updateEvent.id ? updateEvent : event;
        });
        setEvents(updatedEvents);
        setEventsSaveError(!saveEvents(updatedEvents));
}

  return (
    <AppLayout>
    
      <ApplicationForm 
    onAdd={handleAddApplication}
    />

      <ApplicationStats applications={applications} events={events} />

      {applicationsError || eventsError ? (
  <div>
    {applicationsError && (
  <p role="alert">
    Не удалось загрузить отклики
  </p>
)}
    {eventsError && (
      <p role="alert">
        Не удалось загрузить события
      </p>
    )}

    <button
      type="button"
      onClick={() => {
        const confirmed = window.confirm(
          'Удалить повреждённые сохранённые данные? Это действие нельзя отменить.'
        );

        if (confirmed) {
          handleResetStorage();
        }
      }}
    >
      Сбросить сохранённые данные
    </button>
  </div>
): null}
<div className="app-data-controls">
<input
  className="app-search"
  type="text"
  value={searchQuery}
  onChange={event => setSearchQuery(event.target.value)}
  placeholder="Поиск по компании или вакансии"
/>
<div className="app-export-actions">
<button
className="app-button app-button--secondary" 
onClick={() => exportApplications(applications)}>
  Экспорт откликов (CSV)
</button>

<button
  className="app-button app-button--secondary"
  type="button"
  onClick={() => exportApplicationsToExcel(applications, events)}
>
  Экспорт откликов и событий (Excel)
</button>
</div>
</div>

      <ApplicationFilter value = {filter} onChange={setFilter}/>

      {applicationsSaveError && (
        <p role="alert">
    Не удалось сохранить отклики. Изменения могут быть потеряны после закрытия или перезагрузки страницы!
  </p>
      )}

      {eventsSaveError && (
        <p role="alert">
    Не удалось сохранить события. Изменения могут быть потеряны после закрытия или перезагрузки страницы!
  </p>
      )}

      <ApplicationList applications={sortedApplications} onDelete={handleDeleteApplication} onUpdate={handleUpdateApplication} totalApplicationsCount={applications.length} searchQuery={searchQuery} events={events}
onAddEvent={handleAddEvent} onDeleteEvent={handleDeleteEvent} onUpdateEvent={handleUpdateEvent}/>
    
    </AppLayout>
  )
}

export default App
