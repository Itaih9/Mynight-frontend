import { api } from '@/lib/axios';
import { API_ENDPOINTS } from '@/config/api';
import { getPriceArm } from '@/lib/priceTest';
import type { Payment, ApiResponse } from '@/types/api.types';

export interface CreatePaymentRequest {
  eventId: string;
  /** Optional for the Flash Plus (פלאש+) product — the server sets that price. */
  amount?: number;
  couponCode?: string;
  product?: string;
}

export interface ChargePaymentRequest {
  paymentId: string;
  token: string;
}

export interface PayWithCouponRequest {
  eventId: string;
  couponCode: string;
  amount: number;
}

export interface CreatePaymentResponse {
  success: boolean;
  message: string;
  paymentId?: string;
  publicKey?: string;
  companyId?: string;
  payment?: Payment;
}

export interface FlashPlusVerifyResult {
  success: boolean;
  message?: string;
  eventCode?: string;
  flashTier?: string;
}

export const paymentApi = {
  create: async (data: CreatePaymentRequest): Promise<ApiResponse<CreatePaymentResponse>> => {
    // The price-test arm goes with every album payment; the server stamps it on
    // the event and charges that arm's price. פלאש+ ignores it.
    const response = await api.post(API_ENDPOINTS.PAYMENT.CREATE, { ...data, priceArm: getPriceArm() });
    return response.data;
  },

  charge: async (data: ChargePaymentRequest): Promise<ApiResponse<Payment>> => {
    const response = await api.post(API_ENDPOINTS.PAYMENT.CHARGE, data);
    return response.data;
  },

  beginSumitRedirect: async (paymentId: string): Promise<ApiResponse<{ redirectUrl: string }>> => {
    const response = await api.post(API_ENDPOINTS.PAYMENT.SUMIT_REDIRECT_BEGIN, { paymentId });
    return response.data;
  },

  verifySumitRedirect: async (paymentId: string): Promise<ApiResponse<Payment> & { success: boolean; message?: string }> => {
    const response = await api.post(API_ENDPOINTS.PAYMENT.SUMIT_REDIRECT_VERIFY, { paymentId });
    return response.data;
  },

  // Public code-in-link Flash+ upgrade (no auth) — couple uses their event code from the QR/link.
  beginFlashPlus: async (code: string): Promise<ApiResponse<{ redirectUrl: string }>> => {
    const response = await api.post(API_ENDPOINTS.PAYMENT.FLASH_PLUS_BEGIN, { code });
    return response.data;
  },

  verifyFlashPlus: async (paymentId: string): Promise<ApiResponse<FlashPlusVerifyResult> & { success: boolean; message?: string }> => {
    const response = await api.post(API_ENDPOINTS.PAYMENT.FLASH_PLUS_VERIFY, { paymentId });
    return response.data;
  },

  payWithCoupon: async (data: PayWithCouponRequest): Promise<ApiResponse<Payment>> => {
    const response = await api.post(API_ENDPOINTS.PAYMENT.PAY_WITH_COUPON, { ...data, priceArm: getPriceArm() });
    return response.data;
  },

  getStatus: async (eventId: string): Promise<ApiResponse<{ isPaid: boolean; payment?: Payment }>> => {
    const response = await api.get(API_ENDPOINTS.PAYMENT.STATUS(eventId));
    return response.data;
  },

  getHistory: async (): Promise<ApiResponse<Payment[]>> => {
    const response = await api.get(API_ENDPOINTS.PAYMENT.HISTORY);
    return response.data;
  },

  getById: async (paymentId: string): Promise<ApiResponse<Payment>> => {
    const response = await api.get(API_ENDPOINTS.PAYMENT.BY_ID(paymentId));
    return response.data;
  },
};
