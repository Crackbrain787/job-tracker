import type { TranslationKeys } from "./ru";

const be: TranslationKeys = {
    common: {
        save: "Захаваць",
        cancel: "Скасаваць",
        delete: "Выдаліць",
        edit: "Рэдагаваць",
    },

    sidebar: {
        home: "Галоўная",
        settings: "Налады",
        language: "Мова",
        theme: "Тэма",
        light: "Светлая",
        dark: "Цёмная",
    },

    applicationsPage: {
        searchPlaceholder: "Пошук па кампаніі або вакансіі",
        resetStorage: "Скінуць захаваныя даныя",
        exportCsv: "Экспарт адгукаў (CSV)",
        exportExcel: "Экспарт адгукаў і падзей (Excel)",
    },

    messages: {
        loadApplicationsError: "Не ўдалося загрузіць адгукі",
        loadEventsError: "Не ўдалося загрузіць падзеі",
        confirmResetStorage: "Выдаліць пашкоджаныя захаваныя даныя? Гэта дзеянне нельга адмяніць.",
        saveApplicationsError: "Не ўдалося захаваць адгукі. Змены могуць быць страчаны пасля закрыцця або перазагрузкі старонкі!",
        saveEventsError: "Не ўдалося захаваць падзеі. Змены могуць быць страчаны пасля закрыцця або перазагрузкі старонкі!",
    },

    applicationForm: {
        title: "Форма дадання адгуку",
        companyPlaceholder: "Назва кампаніі",
        vacancyPlaceholder: "Назва вакансіі",
        addApplication: "Дадаць адгук",
    },

    filters: {
        all: "Усе",
        pending: "Адгукі",
        invitation: "Запрашэнні",
        rejected: "Адмовы",
        noResponse: "Няма адказу",
    },

    applicationCard: {
        companyPlaceholder: "Назва кампаніі",
        vacancyPlaceholder: "Назва вакансіі",
        eventHistory: "Гісторыя падзей",
        newEvent: "Новая падзея",
        addEvent: "Дадаць падзею",
        saveEvent: "Захаваць падзею",
    },

    statuses: {
        pending: "Чакае адказу",
        invitation: "Запрашэнне",
        rejected: "Адмова",
        noResponse: "Няма адказу",
        sent: "Адгук адпраўлены",
    },

    validation: {
        fillAllFields: "Запоўні ўсе палі",
        invalidDate: "Увядзі карэктную дату",
        invalidDateSpecify: "Укажы карэктную дату",
        yearTooOld: "Год не можа быць ранейшым за 2000",
        applicationDateTooOld: "Ты не мог адгукнуцца так даўно",
        applicationDateFuture: "Дата адгуку не можа быць у будучыні",
        eventDateFuture: "Дата падзеі не можа быць у будучыні",
        dateCannotBeFuture: "Не можа быць у будучыні",
    },

    emptyStates: {
        noApplications: "Пакуль няма адгукаў. Пачні адгукацца!",
        noSearchResults: "Па тваім запыце нічога не знойдзена.",
        noFilteredApplications: "Па выбраным фільтры адгукаў няма.",
    },

    events: {
        invitation_received: "Атрымана запрашэнне",
        hr_interview_completed: "HR-сумоўе пройдзена",
        technical_interview_completed: "Тэхнічнае сумоўе пройдзена",
        hr_interview_invited: "Запрашэнне на сумоўе з HR",
        technical_interview_invited: "Запрашэнне на тэхнічнае сумоўе",
        final_interview_invited: "Запрашэнне на фінальнае сумоўе",
        final_interview_completed: "Фінальнае сумоўе пройдзена",
        offer_received: "Атрыманы офер",
        rejection_received: "Атрымана адмова",
        application_withdrawn: "Адгук адкліканы",
    },

    statistics: {
        title: "Статыстыка",
        periodAnalytics: "Аналітыка за перыяд",
        applicationsForPeriod: "Адгукаў за перыяд",
        invitationsForPeriod: "Запрашэнняў за перыяд",
        rejectionsForPeriod: "Адмоў за перыяд",
        hrInvitations: "Запрашэнні на HR",
        completedHrInterviews: "Завершаныя HR-сумоўі",
        hrConversion: "Канверсія HR",
        technicalInvitations: "Запрашэнні на тэхнічнае сумоўе",
        completedTechnicalInterviews: "Завершаныя тэхнічныя сумоўі",
        technicalConversion: "Канверсія тэхнічнага сумоўя",
        finalInterviewInvitations: "Запрашэнні на фінальнае сумоўе",
        completedFinalInterviews: "Завершаныя фінальныя сумоўі",
        finalInterviewConversion: "Канверсія фінальных сумоўяў",
        totalApplications: "Усяго адгукаў",
        waitingForResponse: "Чакаюць адказу",
        invitations: "Запрашэнні",
        noResponse: "Няма адказу",
        rejections: "Адмовы",
        invitationConversion: "Канверсія ў запрашэнні",
        invitationConversionForPeriod: "Канверсія ў запрашэнні за перыяд",
        noData: "Няма даных",
        noStatisticsData: "Пакуль няма даных",
        totalApplicationsChart: "Усяго адгукаў",
        applicationsCount: "Колькасць адгукаў",
    },

    periodFilter: {
        last7Days: "7 дзён",
        last14Days: "14 дзён",
        last30Days: "30 дзён",
        currentMonth: "Бягучы месяц",
        previousMonth: "Папярэдні месяц",
        reset: "Скінуць перыяд",
        startDate: "Пачатак перыяду",
        endDate: "Канец перыяду",
        invalidRange: "Дата пачатку не можа быць пазнейшай за дату заканчэння",
    },

    languagePage: {
    title: "Налады мовы",
    description: "Выберыце мову інтэрфейсу праграмы",
},
};

export default be;