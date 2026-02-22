import dotenv from 'dotenv';

dotenv.config();

const BASE_URL = process.env.BASE_URL || 'https://practice.expandtesting.com';

const rawApiUrl = process.env.API_BASE_URL || `${BASE_URL}/notes/api`;
const API_BASE_URL = rawApiUrl.endsWith('/') ? rawApiUrl : `${rawApiUrl}/`;

export const env = { BASE_URL, API_BASE_URL } as const;
