import type { TranslationKeys } from "./ru";

const kk: TranslationKeys = {
    common: {
        save: "Сақтау",
        cancel: "Болдырмау",
        delete: "Жою",
        edit: "Өңдеу",
    },

    sidebar: {
        home: "Басты бет",
        settings: "Баптаулар",
        language: "Тіл",
        theme: "Тақырып",
        light: "Ашық",
        dark: "Қараңғы",
    },

    applicationsPage: {
        searchPlaceholder: "Компания немесе бос орын бойынша іздеу",
        resetStorage: "Сақталған деректерді тазарту",
        exportCsv: "Өтінімдерді экспорттау (CSV)",
        exportExcel: "Өтінімдер мен оқиғаларды экспорттау (Excel)",
    },

    messages: {
        loadApplicationsError: "Өтінімдерді жүктеу мүмкін болмады",
        loadEventsError: "Оқиғаларды жүктеу мүмкін болмады",
        confirmResetStorage: "Бүлінген сақталған деректерді жою керек пе? Бұл әрекетті болдырмау мүмкін емес.",
        saveApplicationsError: "Өтінімдерді сақтау мүмкін болмады. Бет жабылғаннан немесе қайта жүктелгеннен кейін өзгерістер жоғалуы мүмкін!",
        saveEventsError: "Оқиғаларды сақтау мүмкін болмады. Бет жабылғаннан немесе қайта жүктелгеннен кейін өзгерістер жоғалуы мүмкін!",
    },

    applicationForm: {
        title: "Өтінім қосу формасы",
        companyPlaceholder: "Компания атауы",
        vacancyPlaceholder: "Бос орын атауы",
        addApplication: "Өтінім қосу",
    },

    filters: {
        all: "Барлығы",
        pending: "Өтінімдер",
        invitation: "Шақырулар",
        rejected: "Бас тартулар",
        noResponse: "Жауап жоқ",
    },

    applicationCard: {
        companyPlaceholder: "Компания атауы",
        vacancyPlaceholder: "Бос орын атауы",
        eventHistory: "Оқиғалар тарихы",
        newEvent: "Жаңа оқиға",
        addEvent: "Оқиға қосу",
        saveEvent: "Оқиғаны сақтау",
    },

    statuses: {
        pending: "Жауап күтілуде",
        invitation: "Шақыру",
        rejected: "Бас тарту",
        noResponse: "Жауап жоқ",
        sent: "Өтінім жіберілді",
    },

    validation: {
        fillAllFields: "Барлық өрістерді толтыр",
        invalidDate: "Дұрыс күнді енгіз",
        invalidDateSpecify: "Дұрыс күнді көрсет",
        yearTooOld: "Жыл 2000 жылдан ерте болмауы керек",
        applicationDateTooOld: "Сіз соншалықты ерте өтінім бере алмас едіңіз",
        applicationDateFuture: "Өтінім күні болашақта болмауы керек",
        eventDateFuture: "Оқиға күні болашақта болмауы керек",
        dateCannotBeFuture: "Болашақ күнді көрсетуге болмайды",
    },

    emptyStates: {
        noApplications: "Әзірге өтінімдер жоқ. Өтінім жіберуді баста!",
        noSearchResults: "Сұрауыңыз бойынша ештеңе табылмады.",
        noFilteredApplications: "Таңдалған сүзгі бойынша өтінімдер жоқ.",
    },

    events: {
        invitation_received: "Шақыру алынды",
        hr_interview_completed: "HR сұхбаты аяқталды",
        technical_interview_completed: "Техникалық сұхбат аяқталды",
        hr_interview_invited: "HR сұхбатына шақыру",
        technical_interview_invited: "Техникалық сұхбатқа шақыру",
        final_interview_invited: "Қорытынды сұхбатқа шақыру",
        final_interview_completed: "Қорытынды сұхбат аяқталды",
        offer_received: "Жұмыс ұсынысы алынды",
        rejection_received: "Бас тарту алынды",
        application_withdrawn: "Өтінім қайтарып алынды",
    },

    statistics: {
        title: "Статистика",
        periodAnalytics: "Кезең бойынша талдау",
        applicationsForPeriod: "Кезеңдегі өтінімдер",
        invitationsForPeriod: "Кезеңдегі шақырулар",
        rejectionsForPeriod: "Кезеңдегі бас тартулар",
        hrInvitations: "HR сұхбатына шақырулар",
        completedHrInterviews: "Аяқталған HR сұхбаттары",
        hrConversion: "HR конверсиясы",
        technicalInvitations: "Техникалық сұхбатқа шақырулар",
        completedTechnicalInterviews: "Аяқталған техникалық сұхбаттар",
        technicalConversion: "Техникалық сұхбат конверсиясы",
        finalInterviewInvitations: "Қорытынды сұхбатқа шақырулар",
        completedFinalInterviews: "Аяқталған қорытынды сұхбаттар",
        finalInterviewConversion: "Қорытынды сұхбат конверсиясы",
        totalApplications: "Барлық өтінімдер",
        waitingForResponse: "Жауап күтілуде",
        invitations: "Шақырулар",
        noResponse: "Жауап жоқ",
        rejections: "Бас тартулар",
        invitationConversion: "Шақыруға конверсия",
        invitationConversionForPeriod: "Кезеңдегі шақыруға конверсия",
        noData: "Деректер жоқ",
        noStatisticsData: "Әзірге деректер жоқ",
        totalApplicationsChart: "Барлық өтінімдер",
        applicationsCount: "Өтінімдер саны",
    },

    periodFilter: {
        last7Days: "7 күн",
        last14Days: "14 күн",
        last30Days: "30 күн",
        currentMonth: "Ағымдағы ай",
        previousMonth: "Алдыңғы ай",
        reset: "Кезеңді тазарту",
        startDate: "Кезеңнің басталуы",
        endDate: "Кезеңнің аяқталуы",
        invalidRange: "Басталу күні аяқталу күнінен кейін болмауы керек",
    },

    languagePage: {
    title: "Тіл баптаулары",
    description: "Қолданба интерфейсінің тілін таңдаңыз",
},
};

export default kk;