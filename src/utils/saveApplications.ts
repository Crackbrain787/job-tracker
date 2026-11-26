import type { Application } from "../types/application";

export const saveApplications = (applications: Application[]): boolean => {
    try {
        localStorage.setItem('applications', JSON.stringify(applications));
        return true;
    } catch {
        return false;
    }
};