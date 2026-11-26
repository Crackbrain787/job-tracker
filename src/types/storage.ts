import type { Application } from "./application";
import type { ApplicationEvent } from "./applicationEvent";

export interface InitialData {
  applications: Application[];
  events: ApplicationEvent[];
  applicationsError: boolean;
  eventsError: boolean;
}