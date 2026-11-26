import type { Application } from "../types/application";

export const filterApplicationsByDate = (
    applications: Application[],
    startDate: string,
    endDate: string
): Application[] => {
    return applications.filter(application => application.appliedAt >= startDate && application.appliedAt <= endDate);
};
