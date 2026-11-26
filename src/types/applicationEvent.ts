export type ApplicationEventType = 
  | "invitation_received"
  | "hr_interview_completed"
  | "technical_interview_completed"	
  | "hr_interview_invited"	
  | "technical_interview_invited"	
  | "final_interview_invited"
  | "final_interview_completed"	
  | "offer_received"	
  | "rejection_received"
  | "application_withdrawn";

  export type ApplicationEvent = {
    id: string
    applicationId: string
    type: ApplicationEventType
    date: string
  }