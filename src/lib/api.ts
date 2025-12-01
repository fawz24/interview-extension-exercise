import type { User, Property, Document } from './types';

const BASE_URL = 'https://extension.bloom.is';

/**
 * Generic fetch wrapper with error handling
 */
async function fetchAPI<T>(endpoint: string): Promise<T> {
  const response = await fetch(`${BASE_URL}${endpoint}`);

  if (!response.ok) {
    throw new Error(`API Error: ${response.status} ${response.statusText}`);
  }

  return response.json();
}

/**
 * Fetch all users
 */
export async function getUsers(): Promise<User[]> {
  return fetchAPI<User[]>('/api/users');
}

/**
 * Fetch a single user by ID
 */
export async function getUserById(id: number): Promise<User> {
  return fetchAPI<User>(`/api/users/${id}`);
}

/**
 * Fetch all properties
 */
export async function getProperties(): Promise<Property[]> {
  return fetchAPI<Property[]>('/api/properties');
}

/**
 * Fetch a single property by ID
 */
export async function getPropertyById(id: string): Promise<Property> {
  return fetchAPI<Property>(`/api/properties/${id}`);
}

/**
 * Fetch documents for a specific property
 */
export async function getPropertyDocuments(propertyId: string): Promise<Document[]> {
  return fetchAPI<Document[]>(`/api/properties/${propertyId}/documents`);
}
