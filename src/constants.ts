/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Language, Translations } from './types';

export const TRANSLATIONS: Record<Language, Translations> = {
  fr: {
    title: 'VisionLedger',
    tagline: 'Transformez votre cahier en identité financière',
    scanButton: 'Scanner un cahier',
    totalSales: 'Ventes Totales',
    credits: 'Crédits Accordés',
    expenses: 'Dépenses Stock',
    history: 'Historique',
    recentActivity: 'Activité Récente',
    growth: 'Croissance',
    captureTitle: 'Prendre une photo',
    processing: 'Analyse par IA en cours...',
    save: 'Enregistrer',
    cancel: 'Annuler',
    noData: 'Aucune donnée enregistrée',
  },
  en: {
    title: 'VisionLedger',
    tagline: 'Turn your notebook into a financial identity',
    scanButton: 'Scan Notebook',
    totalSales: 'Total Sales',
    credits: 'Credits Given',
    expenses: 'Stock Expenses',
    history: 'History',
    recentActivity: 'Recent Activity',
    growth: 'Growth',
    captureTitle: 'Take a Photo',
    processing: 'AI Analysis in progress...',
    save: 'Save',
    cancel: 'Cancel',
    noData: 'No data recorded',
  },
  sw: {
    title: 'VisionLedger',
    tagline: 'Badilisha daftari lako kuwa utambulisho wa kifedha',
    scanButton: 'Skani Daftari',
    totalSales: 'Mauzo Jumla',
    credits: 'Mikopo Inayotolewa',
    expenses: 'Gharama za Bidhaa',
    history: 'Historia',
    recentActivity: 'Shughuli za Hivi Karibuni',
    growth: 'Ukuaji',
    captureTitle: 'Chukua Picha',
    processing: 'Uchambuzi wa AI unaendelea...',
    save: 'Hifadhi',
    cancel: 'Ghairi',
    noData: 'Hakuna data iliyorekodiwa',
  },
};
