import type { TransactionCategory, TransactionType } from '../types';

/**
 * 거래 타입별 한글 라벨
 */
export const TRANSACTION_TYPE_LABELS: Record<TransactionType, string> = {
  income: '수입',
  expense: '지출'
} as const;

/**
 * 거래 타입별 색상 클래스 (Tailwind CSS)
 */
export const TRANSACTION_TYPE_COLORS: Record<TransactionType, string> = {
  income: 'text-green-600',
  expense: 'text-red-600'
} as const;

/**
 * 수입 카테고리 목록
 */
export const INCOME_CATEGORIES: readonly TransactionCategory[] = [
  '월급',
  '부업', 
  '용돈',
  '기타수입'
] as const;

/**
 * 지출 카테고리 목록
 */
export const EXPENSE_CATEGORIES: readonly TransactionCategory[] = [
  '식비',
  '교통비',
  '쇼핑',
  '문화생활',
  '의료비',
  '교육비',
  '기타지출'
] as const;

/**
 * 모든 카테고리 목록 (수입 + 지출)
 */
export const ALL_CATEGORIES: readonly TransactionCategory[] = [
  ...INCOME_CATEGORIES,
  ...EXPENSE_CATEGORIES
] as const;

/**
 * 카테고리별 아이콘 매핑
 */
export const CATEGORY_ICONS: Record<TransactionCategory, string> = {
  // 수입 카테고리
  '월급': '💼',
  '부업': '💻',
  '용돈': '🎁',
  '기타수입': '💰',
  // 지출 카테고리
  '식비': '🍽️',
  '교통비': '🚗',
  '쇼핑': '🛒',
  '문화생활': '🎬',
  '의료비': '🏥',
  '교육비': '📚',
  '기타지출': '💸'
} as const;

/**
 * LocalStorage 키 상수
 */
export const STORAGE_KEYS = {
  TRANSACTIONS: 'expense-tracker-data-ts'
} as const;

/**
 * 알림 메시지 표시 시간 (밀리초)
 */
export const MESSAGE_DURATION = 3000 as const;

/**
 * 기본 날짜 포맷 옵션
 */
export const DATE_FORMAT_OPTIONS: Intl.DateTimeFormatOptions = {
  year: 'numeric',
  month: '2-digit',
  day: '2-digit'
} as const;

/**
 * 통화 포맷 옵션 (한국 원화)
 */
export const CURRENCY_FORMAT_OPTIONS: Intl.NumberFormatOptions = {
  style: 'currency',
  currency: 'KRW',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0
} as const;