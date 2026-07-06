export interface User {
  id: string;
  email: string;
  passwordHash: string;
  createdAt: Date;
}

export interface PublicUser {
  id: string;
  email: string;
}

export interface SessionPayload {
  userId: string;
  email: string;
  expiresAt: Date;
}

export interface ActionResult {
  error: string | null;
}
