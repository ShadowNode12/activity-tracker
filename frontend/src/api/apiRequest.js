const configuredBaseURL = import.meta.env.VITE_API_BASE_URL
  ?? (import.meta.env.DEV ? "" : "http://localhost:8080");
const API_BASE_URL = configuredBaseURL.replace(/\/$/, "");

export class ApiError extends Error {
  constructor(message, status, details) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.details = details;
  }
}

export async function apiRequest(path, { method = "GET", body, token } = {}) {
  let response;

  try {
    response = await fetch(API_BASE_URL + path, {
      method,
      headers: {
        ...(body === undefined ? {} : { "Content-Type": "application/json" }),
        ...(token ? { Authorization: "Bearer " + token } : {}),
      },
      ...(body === undefined ? {} : { body: JSON.stringify(body) }),
    });
  } catch {
    throw new ApiError("Could not reach the backend. Make sure it is running and try again.", 0);
  }

  const responseBody = await response.json().catch(() => null);

  if (!response.ok) {
    throw new ApiError(
      responseBody?.message || "The request failed (" + response.status + ").",
      response.status,
      responseBody,
    );
  }

  return responseBody;
}
