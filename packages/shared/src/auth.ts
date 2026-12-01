import { z } from 'zod';

export const USERNAME_PATTERN = /^[a-z0-9_]{3,30}$/;

/** Trims and lowercases before validating, so that " Digger@Example.com " is accepted. */
const emailField = z.string().trim().toLowerCase().pipe(z.email());

export const registerSchema = z.object({
  email: emailField,
  username: z
    .string()
    .trim()
    .toLowerCase()
    .regex(
      USERNAME_PATTERN,
      'Username must be 3 to 30 characters: lowercase letters, digits or underscores',
    ),
  password: z.string().min(8).max(128),
});

export const loginSchema = z.object({
  email: emailField,
  password: z.string().min(1).max(128),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;

/** Public representation of a user, as returned by the API. Never contains the password hash. */
export interface PublicUser {
  id: string;
  email: string;
  username: string;
  displayName: string | null;
  createdAt: string;
}

export interface AuthResponse {
  accessToken: string;
  user: PublicUser;
}
