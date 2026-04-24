/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Transaction {
  id: string;
  date: string;
  totalSales: number;
  credits: number;
  stockExpenses: number;
  notes?: string;
  imageUrl?: string;
  originalText?: string;
}

export type Language = 'fr' | 'en' | 'sw';

export interface Translations {
  title: string;
  tagline: string;
  scanButton: string;
  totalSales: string;
  credits: string;
  expenses: string;
  history: string;
  recentActivity: string;
  growth: string;
  captureTitle: string;
  processing: string;
  save: string;
  cancel: string;
  noData: string;
  certificateTitle: string;
  generateCertificate: string;
  scoreTitle: string;
  scoreDescription: string;
  certificateSubtitle: string;
  issuedTo: string;
  issuedOn: string;
  auditPeriod: string;
  healthLevel: string;
}
