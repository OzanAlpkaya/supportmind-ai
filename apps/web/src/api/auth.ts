import { demoGetMe, demoLogin, isDemoMode } from '../demo/demoApi';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3000';

export type AuthUser = {
  id: string;
  email: string;
};

export type AuthResponse = {
  user: AuthUser;
  accessToken: string;
};

type AuthPayload = {
  email: string;
  password: string;
};

export const login = async (payload: AuthPayload): Promise<AuthResponse> => {
  if (isDemoMode) {
    return demoLogin();
  }

  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error('Login failed');
  }

  return response.json();
};

export const register = async (payload: AuthPayload): Promise<AuthResponse> => {
  if (isDemoMode) {
    return demoLogin();
  }

  const response = await fetch(`${API_BASE_URL}/auth/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error('Registration failed');
  }

  return response.json();
};

export const getMe = async (token: string): Promise<AuthUser> => {
  if (isDemoMode) {
    return demoGetMe();
  }

  const response = await fetch(`${API_BASE_URL}/auth/me`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error('Failed to fetch current user');
  }

  return response.json();
};
