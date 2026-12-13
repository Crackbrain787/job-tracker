const ru = {
    common: {
        save: "Сохранить",
        cancel: "Отмена",
        delete: "Удалить",
        edit: "Редактировать",
    },

    sidebar: {
        home: "Главная",
        settings: "Настройки",
        language: "Язык",
        theme: "Тема",
        light: "Светлая",
        dark: "Тёмная",
    },

    applicationsPage: {
        searchPlaceholder: "Поиск по компании или вакансии",
        resetStorage: "Сбросить сохранённые данные",
        exportCsv: "Экспорт откликов (CSV)",
        exportExcel: "Экспорт откликов и событий (Excel)",
    },

    messages: {
        loadApplicationsError: "Не удалось загрузить отклики",
        loadEventsError: "Не удалось загрузить события",

        confirmResetStorage:
            "Удалить повреждённые сохранённые данные? Это действие нельзя отменить.",

        saveApplicationsError:
            "Не удалось сохранить отклики. Изменения могут быть потеряны после закрытия или перезагрузки страницы!",

        saveEventsError:
            "Не удалось сохранить события. Изменения могут быть потеряны после закрытия или перезагрузки страницы!",
    },

    applicationForm: {
        title: "Форма добавления отклика",
        companyPlaceholder: "Название компании",
        vacancyPlaceholder: "Название вакансии",
        addApplication: "Добавить отклик",
    },

    filters: {
        all: "Все",
        pending: "Отклики",
        invitation: "Приглашения",
        rejected: "Отказы",
        noResponse: "Нет ответа",
    },

    applicationCard: {
        companyPlaceholder: "Название компании",
        vacancyPlaceholder: "Название вакансии",
        eventHistory: "История событий",
        newEvent: "Новое событие",
        addEvent: "Добавить событие",
        saveEvent: "Сохранить событие",
    },

    statuses: {
    pending: "Ожидает ответа",
    invitation: "Приглашение",
    rejected: "Отказ",
    noResponse: "Нет ответа",
    sent: "Отклик отправлен",
    },

    validation: {
        fillAllFields: "Заполни все поля",
        invalidDate: "Введи корректную дату",
        invalidDateSpecify: "Укажи корректную дату",
        yearTooOld: "Год не может быть раньше 2000",
        applicationDateTooOld: "Ты не мог откликаться так давно",
        applicationDateFuture: "Дата отклика не может быть в будущем",
        eventDateFuture: "Дата события не может быть в будущем",
        dateCannotBeFuture: "Не может быть в будущем",
    },

    emptyStates: {
        noApplications: "Откликов пока нет. Откликайся живее! Эйчарки не ждут!",
        noSearchResults: "По вашему запросу ничего не найдено.",
        noFilteredApplications: "По выбранному фильтру откликов нет.",
    },

    events: {
        invitation_received: "Получено приглашение",
        hr_interview_completed: "HR-собеседование пройдено",
        technical_interview_completed: "Техническое собеседование пройдено",
        hr_interview_invited: "Приглашение на интервью с HR",
        technical_interview_invited: "Приглашение на техническое интервью",
        final_interview_invited: "Приглашение на финальное интервью",
        final_interview_completed: "Финальное интервью пройдено",
        offer_received: "Оффер получен",
        rejection_received: "Получен отказ",
        application_withdrawn: "Отклик отозван",
    },

    statistics: {
        title: "Статистика",
        periodAnalytics: "Аналитика за период",

        applicationsForPeriod: "Откликов за период",
        invitationsForPeriod: "Приглашений за период",
        rejectionsForPeriod: "Отказов за период",

        hrInvitations: "Приглашения на HR",
        completedHrInterviews: "Завершённые HR-собеседования",
        hrConversion: "Конверсия HR",

        technicalInvitations: "Приглашения на техничку",
        completedTechnicalInterviews: "Завершённые технические собеседования",
        technicalConversion: "Конверсия технического собеседования",

        finalInterviewInvitations: "Приглашения на финальное интервью",
        completedFinalInterviews: "Завершённые финальные интервью",
        finalInterviewConversion: "Конверсия финальных интервью",

        totalApplications: "Всего заявок",
        waitingForResponse: "Ожидают ответа",
        invitations: "Приглашений",
        noResponse: "Нет ответа",
        rejections: "Отказов",
        invitationConversion: "Конверсия в приглашения",
        invitationConversionForPeriod: "Конверсия в приглашения за период",

        noData: "Нет данных",
        noStatisticsData: "Пока нет данных",
        totalApplicationsChart: "Всего откликов",
        applicationsCount: "Количество откликов",
    },

    periodFilter: {
    last7Days: "7 дней",
    last14Days: "14 дней",
    last30Days: "30 дней",
    currentMonth: "Текущий месяц",
    previousMonth: "Предыдущий месяц",
    reset: "Сбросить период",
    startDate: "Начало периода",
    endDate: "Конец периода",
    invalidRange: "Дата начала не может быть позже даты окончания",
},

    languagePage: {
    title: "Настройки языка",
    description: "Выберите язык интерфейса приложения",
},
};

export type TranslationKeys = typeof ru;

export default ru;