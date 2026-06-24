export const API_BASE_URL =
  'https://205gfxigdl.execute-api.us-east-1.amazonaws.com/prod';

export const API_ENDPOINTS = {
  LOGIN: `${API_BASE_URL}/login`,
  REGISTER: `${API_BASE_URL}/register`,
};

export type AuthUser = {
  name?: string;
  email?: string;
};

async function postJson<T>(url: string, body: unknown): Promise<T> {
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || 'Request failed');
  }

  return res.json();
}

export async function loginUser(
  email: string,
  password: string
): Promise<AuthUser> {
  return postJson<AuthUser>(API_ENDPOINTS.LOGIN, {
    email,
    password,
  });
}

export async function registerUser(
  name: string,
  email: string,
  password: string
): Promise<AuthUser> {
  return postJson<AuthUser>(API_ENDPOINTS.REGISTER, {
    email,
    userName: name,
    password,
  });
}