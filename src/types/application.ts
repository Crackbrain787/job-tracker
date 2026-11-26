export type ApplicationStatus = 
| 'pending'
| 'invitation'
| 'rejected'

export type ApplicationFilterValue = | ApplicationStatus | 'all'| 'noResponse';

export interface Application {
    id: string;
    company: string;
    vacancy: string;
    appliedAt: string;
    status: ApplicationStatus;
}