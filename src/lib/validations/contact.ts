import { z } from 'zod';

export const SERVICE_OPTIONS = [
  'AI Workflow Automation',
  'Managed Virtual Assistance',
  'CRM and Lead Operations',
  'Reporting and Business Intelligence',
  'Workflow Sprint ($199 Pilot)',
  'Managed Operations Retainer',
  'General Discovery Inquiry',
] as const;

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Please enter your name (at least 2 characters).')
    .max(100, 'Name must be 100 characters or fewer.'),
  email: z
    .string()
    .trim()
    .email('Please enter a valid work email address.')
    .max(254, 'Email must be 254 characters or fewer.'),
  company: z
    .string()
    .trim()
    .max(120, 'Company name must be 120 characters or fewer.')
    .optional()
    .or(z.literal('')),
  service: z.enum(SERVICE_OPTIONS, {
    message: 'Please select a service area.',
  }),
  problemDescription: z
    .string()
    .trim()
    .min(20, 'Please share a brief overview (at least 20 characters) of the workflow or tasks you want to improve.')
    .max(2000, 'Description must be 2,000 characters or fewer.'),
  website: z.string().max(0, 'Leave this field empty.').optional(),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;