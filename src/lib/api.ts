
const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8080";

export interface Destination {
  id: string;
  name: string;
  state: string;
  region: string;
  latitude: number;
  longitude: number;
  description: string;
  tagline: string;
}

export async function getDestinations(): Promise<Destination[]> {
  const response = await fetch(`${API_BASE_URL}/api/destinations`, {
    method: "GET",
    headers: { Accept: "application/json" },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Could not load destinations: ${response.status}`);
  }

  return response.json();
}

// Converts backend errors into user-friendly messages.
async function readError(response: Response): Promise<string> {
  // Friendly message for incorrect login credentials.
  if (response.status === 401) {
    return "Invalid username or password.";
  }

  if (response.status === 403) {
    return "You are not authorized to perform this action.";
  }

  const body = await response.text();

  if (body) {
    try {
      const data = JSON.parse(body);

      return (
        data.message ||
        data.detail ||
        data.error ||
        `Request failed: ${response.status}`
      );
    } catch {
      return body;
    }
  }

  return `Request failed: ${response.status}`;
}

export async function signup(username: string, password: string) {
  const response = await fetch(`${API_BASE_URL}/auth/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });

  if (!response.ok) {
    throw new Error(await readError(response));
  }

  return response.text();
}

export interface LoginResponse {
  token: string;
  tokenType: string;
  expiresInMs: number;
}

export async function login(
  username: string,
  password: string
): Promise<LoginResponse> {
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });

  if (!response.ok) {
    throw new Error(await readError(response));
  }

  const data = (await response.json()) as LoginResponse;

  if (!data.token) {
    throw new Error("Login succeeded, but the server returned no token.");
  }

  localStorage.setItem("token", data.token);

  return data;
}

export function logout() {
  localStorage.removeItem("token");
}
