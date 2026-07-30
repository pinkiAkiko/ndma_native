import { API_CONFIG } from '@/constants/api';
import { apiPost, mockDelay } from './client';

export interface ContactFormInput {
  name: string;
  email: string;
  subject: string;
  message: string;
}

// Submits to Drupal core's Contact module ("feedback" form) via JSON:API.
export async function submitContactMessage(input: ContactFormInput): Promise<void> {
  if (API_CONFIG.USE_MOCK) {
    await mockDelay(800);
    return;
  }

  await apiPost(API_CONFIG.ENDPOINTS.CONTACT_SUBMIT, {
    data: {
      type: 'contact_message--feedback',
      attributes: {
        name: input.name,
        mail: input.email,
        subject: input.subject || 'Message from NDMA app',
        message: input.message,
      },
    },
  });
}
