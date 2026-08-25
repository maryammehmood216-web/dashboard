const BASE_URL = 'https://jsonplaceholder.typicode.com';

/**
 * Fetch all users from JSONPlaceholder API.
 * @param {AbortSignal} [signal] - Optional AbortController signal
 * @returns {Promise<Array>} Parsed user list
 */
export async function fetchUsers(signal) {
  const response = await fetch(`${BASE_URL}/users`, { signal });

  if (!response.ok) {
    throw new Error(`Failed to fetch users: HTTP ${response.status} ${response.statusText}`);
  }

  return response.json();
}