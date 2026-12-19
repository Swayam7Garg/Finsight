/**
 * Shared backend API base URL for browser and server requests.
 * Configure NEXT_PUBLIC_API_URL in local and hosted environments.
 */
const configuredApiUrl = process.env.NEXT_PUBLIC_API_URL;

if (!configuredApiUrl) {
  throw new Error("NEXT_PUBLIC_API_URL must be configured.");
}

export const API_BASE_URL = configuredApiUrl.replace(/\/+$/, "");