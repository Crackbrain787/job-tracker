import type { TranslationKeys } from "./ru";

const en: TranslationKeys = {
    common: {
        save: "Save",
        cancel: "Cancel",
        delete: "Delete",
        edit: "Edit",
    },

    sidebar: {
        home: "Home",
        settings: "Settings",
        language: "Language",
        theme: "Theme",
        light: "Light",
        dark: "Dark",
    },

    applicationsPage: {
        searchPlaceholder: "Search by company or vacancy",
        resetStorage: "Reset saved data",
        exportCsv: "Export applications (CSV)",
        exportExcel: "Export applications and events (Excel)",
    },

    messages: {
        loadApplicationsError: "Failed to load applications",
        loadEventsError: "Failed to load events",
        confirmResetStorage: "Delete corrupted saved data? This action cannot be undone.",
        saveApplicationsError: "Failed to save applications. Changes may be lost after closing or reloading the page!",
        saveEventsError: "Failed to save events. Changes may be lost after closing or reloading the page!",
    },

    applicationForm: {
        title: "Add application",
        companyPlaceholder: "Company name",
        vacancyPlaceholder: "Vacancy title",
        addApplication: "Add application",
    },

    filters: {
        all: "All",
        pending: "Applications",
        invitation: "Invitations",
        rejected: "Rejections",
        noResponse: "No response",
    },

    applicationCard: {
        companyPlaceholder: "Company name",
        vacancyPlaceholder: "Vacancy title",
        eventHistory: "Event history",
        newEvent: "New event",
        addEvent: "Add event",
        saveEvent: "Save event",
    },

    statuses: {
        pending: "Awaiting response",
        invitation: "Invitation",
        rejected: "Rejected",
        noResponse: "No response",
        sent: "Application sent",
    },

    validation: {
        fillAllFields: "Fill in all fields",
        invalidDate: "Enter a valid date",
        invalidDateSpecify: "Specify a valid date",
        yearTooOld: "The year cannot be earlier than 2000",
        applicationDateTooOld: "You cannot have applied that long ago",
        applicationDateFuture: "Application date cannot be in the future",
        eventDateFuture: "Event date cannot be in the future",
        dateCannotBeFuture: "Cannot be in the future",
    },

    emptyStates: {
        noApplications: "No applications yet. Start applying!",
        noSearchResults: "No results found for your search.",
        noFilteredApplications: "No applications match the selected filter.",
    },

    events: {
        invitation_received: "Invitation received",
        hr_interview_completed: "HR interview completed",
        technical_interview_completed: "Technical interview completed",
        hr_interview_invited: "Invited to HR interview",
        technical_interview_invited: "Invited to technical interview",
        final_interview_invited: "Invited to final interview",
        final_interview_completed: "Final interview completed",
        offer_received: "Offer received",
        rejection_received: "Rejection received",
        application_withdrawn: "Application withdrawn",
    },

    statistics: {
        title: "Statistics",
        periodAnalytics: "Period analytics",
        applicationsForPeriod: "Applications during period",
        invitationsForPeriod: "Invitations during period",
        rejectionsForPeriod: "Rejections during period",
        hrInvitations: "HR interview invitations",
        completedHrInterviews: "Completed HR interviews",
        hrConversion: "HR conversion rate",
        technicalInvitations: "Technical interview invitations",
        completedTechnicalInterviews: "Completed technical interviews",
        technicalConversion: "Technical interview conversion rate",
        finalInterviewInvitations: "Final interview invitations",
        completedFinalInterviews: "Completed final interviews",
        finalInterviewConversion: "Final interview conversion rate",
        totalApplications: "Total applications",
        waitingForResponse: "Awaiting response",
        invitations: "Invitations",
        noResponse: "No response",
        rejections: "Rejections",
        invitationConversion: "Invitation conversion rate",
        invitationConversionForPeriod: "Invitation conversion rate for period",
        noData: "No data",
        noStatisticsData: "No data yet",
        totalApplicationsChart: "Total applications",
        applicationsCount: "Number of applications",
    },

    periodFilter: {
        last7Days: "7 days",
        last14Days: "14 days",
        last30Days: "30 days",
        currentMonth: "Current month",
        previousMonth: "Previous month",
        reset: "Reset period",
        startDate: "Start date",
        endDate: "End date",
        invalidRange: "Start date cannot be later than end date",
    },

    languagePage: {
    title: "Language settings",
    description: "Choose the application interface language",
    },
};

export default en;