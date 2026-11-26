import type {
  Application,
  ApplicationStatus,
} from '../types/application';

const statuses: ApplicationStatus[] = [
  'pending',
  'invitation',
  'rejected',
];

export function isApplication(value: unknown): value is Application {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  if (!('id' in value) || !('company' in value) ||
      !('vacancy' in value) || !('appliedAt' in value) ||
      !('status' in value)) {
    return false;
  }

  if (
    typeof value.id !== 'string' ||
    typeof value.company !== 'string' ||
    typeof value.vacancy !== 'string' ||
    typeof value.appliedAt !== 'string'
  ) {
    return false;
  }

  if (typeof value.status !== 'string' || !statuses.includes(value.status as ApplicationStatus)) {
    return false;
  }

  return true;
}