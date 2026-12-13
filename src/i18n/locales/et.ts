import type { TranslationKeys } from "./ru";

const et: TranslationKeys = {
    common: {
        save: "Salvesta",
        cancel: "Tühista",
        delete: "Kustuta",
        edit: "Muuda",
    },

    sidebar: {
        home: "Avaleht",
        settings: "Seaded",
        language: "Keel",
        theme: "Teema",
        light: "Hele",
        dark: "Tume",
    },

    applicationsPage: {
        searchPlaceholder: "Otsi ettevõtte või ametikoha järgi",
        resetStorage: "Lähtesta salvestatud andmed",
        exportCsv: "Ekspordi kandideerimised (CSV)",
        exportExcel: "Ekspordi kandideerimised ja sündmused (Excel)",
    },

    messages: {
        loadApplicationsError: "Kandideerimiste laadimine ebaõnnestus",
        loadEventsError: "Sündmuste laadimine ebaõnnestus",
        confirmResetStorage: "Kas kustutada rikutud salvestatud andmed? Seda toimingut ei saa tagasi võtta.",
        saveApplicationsError: "Kandideerimiste salvestamine ebaõnnestus. Muudatused võivad lehe sulgemisel või uuesti laadimisel kaduma minna!",
        saveEventsError: "Sündmuste salvestamine ebaõnnestus. Muudatused võivad lehe sulgemisel või uuesti laadimisel kaduma minna!",
    },

    applicationForm: {
        title: "Kandideerimise lisamine",
        companyPlaceholder: "Ettevõtte nimi",
        vacancyPlaceholder: "Ametikoha nimetus",
        addApplication: "Lisa kandideerimine",
    },

    filters: {
        all: "Kõik",
        pending: "Kandideerimised",
        invitation: "Kutsed",
        rejected: "Tagasilükkamised",
        noResponse: "Vastus puudub",
    },

    applicationCard: {
        companyPlaceholder: "Ettevõtte nimi",
        vacancyPlaceholder: "Ametikoha nimetus",
        eventHistory: "Sündmuste ajalugu",
        newEvent: "Uus sündmus",
        addEvent: "Lisa sündmus",
        saveEvent: "Salvesta sündmus",
    },

    statuses: {
        pending: "Vastuse ootel",
        invitation: "Kutse",
        rejected: "Tagasi lükatud",
        noResponse: "Vastus puudub",
        sent: "Kandideerimine saadetud",
    },

    validation: {
        fillAllFields: "Täida kõik väljad",
        invalidDate: "Sisesta kehtiv kuupäev",
        invalidDateSpecify: "Määra kehtiv kuupäev",
        yearTooOld: "Aasta ei saa olla varasem kui 2000",
        applicationDateTooOld: "Sa ei saanud nii kaua aega tagasi kandideerida",
        applicationDateFuture: "Kandideerimise kuupäev ei saa olla tulevikus",
        eventDateFuture: "Sündmuse kuupäev ei saa olla tulevikus",
        dateCannotBeFuture: "Kuupäev ei saa olla tulevikus",
    },

    emptyStates: {
        noApplications: "Kandideerimisi veel pole. Alusta kandideerimist!",
        noSearchResults: "Otsingule vastavaid tulemusi ei leitud.",
        noFilteredApplications: "Valitud filtri puhul kandideerimisi pole.",
    },

    events: {
        invitation_received: "Saabus kutse",
        hr_interview_completed: "HR-vestlus läbitud",
        technical_interview_completed: "Tehniline vestlus läbitud",
        hr_interview_invited: "Kutse HR-vestlusele",
        technical_interview_invited: "Kutse tehnilisele vestlusele",
        final_interview_invited: "Kutse lõppvestlusele",
        final_interview_completed: "Lõppvestlus läbitud",
        offer_received: "Tööpakkumine saadud",
        rejection_received: "Saabus äraütlemine",
        application_withdrawn: "Kandideerimine tagasi võetud",
    },

    statistics: {
        title: "Statistika",
        periodAnalytics: "Perioodi analüüs",
        applicationsForPeriod: "Kandideerimisi perioodil",
        invitationsForPeriod: "Kutseid perioodil",
        rejectionsForPeriod: "Äraütlemisi perioodil",
        hrInvitations: "Kutsed HR-vestlusele",
        completedHrInterviews: "Läbitud HR-vestlused",
        hrConversion: "HR-konversioon",
        technicalInvitations: "Kutsed tehnilisele vestlusele",
        completedTechnicalInterviews: "Läbitud tehnilised vestlused",
        technicalConversion: "Tehnilise vestluse konversioon",
        finalInterviewInvitations: "Kutsed lõppvestlusele",
        completedFinalInterviews: "Läbitud lõppvestlused",
        finalInterviewConversion: "Lõppvestluse konversioon",
        totalApplications: "Kandideerimisi kokku",
        waitingForResponse: "Vastuse ootel",
        invitations: "Kutsed",
        noResponse: "Vastus puudub",
        rejections: "Äraütlemised",
        invitationConversion: "Kutsele jõudmise konversioon",
        invitationConversionForPeriod: "Kutsele jõudmise konversioon perioodil",
        noData: "Andmed puuduvad",
        noStatisticsData: "Statistikaandmed veel puuduvad",
        totalApplicationsChart: "Kandideerimisi kokku",
        applicationsCount: "Kandideerimiste arv",
    },

    periodFilter: {
        last7Days: "Viimased 7 päeva",
        last14Days: "Viimased 14 päeva",
        last30Days: "Viimased 30 päeva",
        currentMonth: "Jooksev kuu",
        previousMonth: "Eelmine kuu",
        reset: "Lähtesta periood",
        startDate: "Perioodi algus",
        endDate: "Perioodi lõpp",
        invalidRange: "Alguskuupäev ei saa olla hilisem kui lõppkuupäev",
    },

    languagePage: {
    title: "Keele seaded",
    description: "Valige rakenduse kasutajaliidese keel",
},
};

export default et;