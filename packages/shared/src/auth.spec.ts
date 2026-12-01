import { describe, expect, it } from 'vitest';
import { loginSchema, registerSchema } from './auth.js';

describe('registerSchema', () => {
  it('normalizes email and username to lowercase', () => {
    const result = registerSchema.parse({
      email: '  Digger@Example.com ',
      username: 'Crate_Digger',
      password: 'longenough',
    });

    expect(result.email).toBe('digger@example.com');
    expect(result.username).toBe('crate_digger');
  });

  it('rejects usernames with forbidden characters', () => {
    const result = registerSchema.safeParse({
      email: 'digger@example.com',
      username: 'crate digger!',
      password: 'longenough',
    });

    expect(result.success).toBe(false);
  });

  it('rejects passwords shorter than 8 characters', () => {
    const result = registerSchema.safeParse({
      email: 'digger@example.com',
      username: 'digger',
      password: 'short',
    });

    expect(result.success).toBe(false);
  });
});

describe('loginSchema', () => {
  it('rejects an invalid email', () => {
    expect(
      loginSchema.safeParse({ email: 'not-an-email', password: 'x' }).success,
    ).toBe(false);
  });
});
