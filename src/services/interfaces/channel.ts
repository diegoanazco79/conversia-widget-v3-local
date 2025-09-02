export interface SendMessageRequestBody {
  session_id: string;
  content: Content;
  metadata?: Metadata;
}

export interface Metadata {
  lead_data?: string;
  message_initial: string;
}

export interface Content {
  text: string;
}

export interface GetConversationSessionRequestBody {
  business_unit: string;
}
