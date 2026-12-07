import axios from 'axios';
import { api } from '@/lib/axios';
import { API_BASE_URL } from '@/config/api';
import type { ApiResponse } from '@/types/api.types';

const ADMIN_TOKEN_KEY = 'admin-token';

const adminAxios = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

adminAxios.interceptors.request.use((config) => {
  const token = localStorage.getItem(ADMIN_TOKEN_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

adminAxios.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem(ADMIN_TOKEN_KEY);
      window.location.href = '/admin';
    }
    return Promise.reject(error);
  }
);

export interface PackageItem {
  _id: string;
  key: string;
  title: string;
  englishTitle: string;
  price: number;
  compareAtPrice?: number;
  // Price test launch sale: compareAtPrice is then the normal price, struck
  // through, and launchSaleEnds the label's end date (e.g. "31.12").
  launchSale?: boolean;
  launchSaleEnds?: string;
  order: number;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

/**
 * Prices are the one thing on the page we must never guess at, and every screen
 * that shows one now renders nothing until this resolves. A backend restart is
 * a few seconds of connection refused, so it's worth waiting out rather than
 * leaving a visitor looking at a priceless package list.
 */
const RETRY_DELAYS_MS = [700, 1500, 3000];

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const packagesApi = {
  // `arm`: album price-test arm (lib/priceTest). Pass it where a couple is
  // quoted a price they will be charged; leave it out elsewhere (gift cards).
  getPublic: async (arm?: string): Promise<ApiResponse<PackageItem[]>> => {
    let lastError: unknown;
    for (let attempt = 0; ; attempt++) {
      try {
        const response = await api.get('/api/packages', arm ? { params: { arm } } : undefined);
        return response.data;
      } catch (error) {
        lastError = error;
        const delay = RETRY_DELAYS_MS[attempt];
        if (delay === undefined) throw lastError;
        await sleep(delay);
      }
    }
  },

  getAllAdmin: async (): Promise<ApiResponse<PackageItem[]>> => {
    const response = await adminAxios.get('/api/packages/admin');
    return response.data;
  },

  update: async (
    key: string,
    data: Partial<Pick<PackageItem, 'title' | 'englishTitle' | 'price' | 'order' | 'isActive' | 'compareAtPrice'>>
  ): Promise<ApiResponse<PackageItem>> => {
    const response = await adminAxios.patch(`/api/packages/admin/${key}`, data);
    return response.data;
  },
};
