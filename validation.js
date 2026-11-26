import { z } from 'zod';

export const applicationSchema = z.object({
  fullName: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(120),
  role: z.string().trim().min(2).max(80),
  message: z.string().trim().min(10).max(1000)
}).strict();

export function validationErrors(error) {
  return error.issues.map(issue => ({
    field: String(issue.path[0] || 'form'),
    message: issue.message
  }));
}
