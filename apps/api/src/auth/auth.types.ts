import type { Request } from 'express';

/** Payload stored in access tokens. `sub` is the user id. */
export interface JwtPayload {
  sub: string;
}

export interface AuthenticatedUser {
  id: string;
}

export interface AuthenticatedRequest extends Request {
  user: AuthenticatedUser;
}
