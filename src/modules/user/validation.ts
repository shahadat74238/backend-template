import { z } from 'zod';

// Zod schema for user creation
export const CreateUserSchema = z.object({
  name: z.string()
    .min(2, 'Name must be at least 2 characters long')
    .max(50, 'Name cannot exceed 50 characters')
    .regex(/^[a-zA-Z\s]+$/, 'Name can only contain letters and spaces'),
  
  email: z.string()
    .email('Invalid email format')
    .max(100, 'Email cannot exceed 100 characters'),
  
  age: z.number()
    .int('Age must be a whole number')
    .min(0, 'Age cannot be negative')
    .max(150, 'Age seems unrealistic'),
});

// Zod schema for user update
export const UpdateUserSchema = CreateUserSchema.partial().refine(
  (data) => Object.keys(data).length > 0,
  {
    message: 'At least one field must be provided for update',
  }
);

// Zod schema for user ID parameter
export const UserIdSchema = z.object({
  id: z.string()
    .min(1, 'User ID is required')
    .regex(/^[0-9a-fA-F]{24}$/, 'Invalid user ID format'),
});

// Zod schema for query parameters
export const QueryParamsSchema = z.object({
  page: z.string()
    .optional()
    .transform((val) => val ? parseInt(val, 10) : 1)
    .refine((val) => val >= 1, 'Page must be a positive integer'),
  
  limit: z.string()
    .optional()
    .transform((val) => val ? parseInt(val, 10) : 10)
    .refine((val) => val >= 1 && val <= 100, 'Limit must be between 1 and 100'),
  
  search: z.string()
    .optional()
    .refine((val) => !val || val.length <= 100, 'Search query cannot exceed 100 characters'),
});

// Type exports for TypeScript
export type CreateUserInput = z.infer<typeof CreateUserSchema>;
export type UpdateUserInput = z.infer<typeof UpdateUserSchema>;
export type UserIdParams = z.infer<typeof UserIdSchema>;
export type QueryParams = z.infer<typeof QueryParamsSchema>;