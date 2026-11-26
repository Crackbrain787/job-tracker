import type { Application, ApplicationStatus } from "../types/application";

export function getApplicationCount(
    applications: Application[],
    status: ApplicationStatus
) {
    return applications.filter(
        application => application.status === status
    ).length;
}

export function isPendingTooLong(
    application: Application,
    days: number
): boolean {
    if (application.status !== 'pending') {
        return false;
    }

    const currentDate = new Date();
    currentDate.setHours(0, 0, 0, 0);

    const appliedDate = new Date(`${application.appliedAt}T00:00:00`);
    appliedDate.setHours(0, 0, 0, 0);

    const difference = currentDate.getTime() - appliedDate.getTime();
    const differenceInDays = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    return differenceInDays >= days;
}

export function getPendingApplicationCount(
    applications: Application[],
    days: number
) {
    return applications.filter(
        application => isPendingTooLong(application, days)
    ).length;
}