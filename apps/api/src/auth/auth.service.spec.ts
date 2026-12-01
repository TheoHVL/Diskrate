import { ConflictException, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { hash } from '@node-rs/argon2';
import { Prisma, type User } from '../generated/prisma/client.js';
import type { PrismaService } from '../prisma/prisma.service.js';
import { AuthService } from './auth.service.js';

function makeUser(overrides: Partial<User> = {}): User {
  return {
    id: '0193a1b2-0000-7000-8000-000000000001',
    email: 'digger@example.com',
    username: 'digger',
    passwordHash: '',
    displayName: null,
    createdAt: new Date('2026-01-01T00:00:00Z'),
    updatedAt: new Date('2026-01-01T00:00:00Z'),
    ...overrides,
  };
}

describe('AuthService', () => {
  const jwt = new JwtService({ secret: 'test-secret-test-secret-test-secret' });
  let prisma: {
    user: {
      create: ReturnType<typeof vi.fn>;
      findUnique: ReturnType<typeof vi.fn>;
    };
  };
  let service: AuthService;

  beforeEach(() => {
    prisma = { user: { create: vi.fn(), findUnique: vi.fn() } };
    service = new AuthService(prisma as unknown as PrismaService, jwt);
  });

  describe('register', () => {
    it('stores a hashed password and returns a token', async () => {
      prisma.user.create.mockImplementation(
        ({ data }: { data: Partial<User> }) => makeUser(data),
      );

      const result = await service.register({
        email: 'digger@example.com',
        username: 'digger',
        password: 'longenough',
      });

      const { data } = prisma.user.create.mock.calls[0][0];
      expect(data.passwordHash).not.toBe('longenough');
      expect(data.passwordHash).toMatch(/^\$argon2id\$/);
      expect(result.user).not.toHaveProperty('passwordHash');
      expect(jwt.verify(result.accessToken).sub).toBe(result.user.id);
    });

    it('throws a conflict when the email or username is taken', async () => {
      prisma.user.create.mockRejectedValue(
        new Prisma.PrismaClientKnownRequestError('Unique constraint failed', {
          code: 'P2002',
          clientVersion: 'test',
        }),
      );

      await expect(
        service.register({
          email: 'digger@example.com',
          username: 'digger',
          password: 'longenough',
        }),
      ).rejects.toBeInstanceOf(ConflictException);
    });
  });

  describe('login', () => {
    it('returns a token for valid credentials', async () => {
      prisma.user.findUnique.mockResolvedValue(
        makeUser({ passwordHash: await hash('longenough') }),
      );

      const result = await service.login({
        email: 'digger@example.com',
        password: 'longenough',
      });

      expect(result.user.username).toBe('digger');
    });

    it('rejects a wrong password', async () => {
      prisma.user.findUnique.mockResolvedValue(
        makeUser({ passwordHash: await hash('longenough') }),
      );

      await expect(
        service.login({ email: 'digger@example.com', password: 'wrong' }),
      ).rejects.toBeInstanceOf(UnauthorizedException);
    });

    it('rejects an unknown email with the same error', async () => {
      prisma.user.findUnique.mockResolvedValue(null);

      await expect(
        service.login({ email: 'nobody@example.com', password: 'whatever' }),
      ).rejects.toBeInstanceOf(UnauthorizedException);
    });
  });
});
