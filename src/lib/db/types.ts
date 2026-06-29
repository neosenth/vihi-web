export interface WaitlistLeadMetadata {
  referrer?: string | null;
  timestamp: string;
}

export interface WaitlistLeadCreateInput {
  name: string;
  email: string;
  ipAddress: string;
  userAgent: string;
  source: string;
  metadata: WaitlistLeadMetadata;
}

export interface ContactSubmissionMetadata {
  referrer: string | null;
  timestamp: string;
}

export interface ContactSubmissionCreateInput {
  name: string;
  email: string;
  subject: string;
  message: string;
  ipAddress: string;
  userAgent: string;
  metadata: ContactSubmissionMetadata;
}
