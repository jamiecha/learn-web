// 가계부 앱에서 사용할 모든 TypeScript 타입 정의

/**
 * 거래 타입 - 수입 또는 지출
 */
export type TransactionType = 'income' | 'expense';

/**
 * 메시지 타입 - 알림 메시지의 종류
 */
export type MessageType = 'success' | 'error' | 'info';

/**
 * 거래 카테고리 타입
 */
export type TransactionCategory = 
  // 수입 카테고리
  | '월급' 
  | '부업' 
  | '용돈' 
  | '기타수입'
  // 지출 카테고리
  | '식비' 
  | '교통비' 
  | '쇼핑' 
  | '문화생활' 
  | '의료비' 
  | '교육비' 
  | '기타지출';

/**
 * 개별 거래 내역의 인터페이스
 */
export interface Transaction {
  /** 거래의 고유 ID (타임스탬프 사용) */
  id: number;
  /** 거래 설명 */
  description: string;
  /** 거래 금액 (양수로 저장, 타입으로 수입/지출 구분) */
  amount: number;
  /** 거래 타입 (수입 또는 지출) */
  type: TransactionType;
  /** 거래 카테고리 */
  category: TransactionCategory;
  /** 거래 날짜 (ISO 문자열 형태) */
  date: string;
}

/**
 * 새로운 거래 추가 시 사용하는 인터페이스 (ID 제외)
 */
export interface NewTransaction {
  description: string;
  amount: number;
  type: TransactionType;
  category: TransactionCategory;
  date: string;
}

/**
 * 필터링 조건을 위한 인터페이스
 */
export interface TransactionFilters {
  /** 거래 타입 필터 ('all' 또는 특정 타입) */
  type: TransactionType | 'all';
  /** 카테고리 필터 ('all' 또는 특정 카테고리) */
  category: TransactionCategory | 'all';
}

/**
 * 알림 메시지를 위한 인터페이스
 */
export interface Message {
  /** 메시지 내용 */
  text: string;
  /** 메시지 타입 */
  type: MessageType;
}

/**
 * 컴포넌트 Props 타입들
 */

// Balance 컴포넌트 Props
export interface BalanceProps {
  balance: number;
}

// TransactionForm 컴포넌트 Props
export interface TransactionFormProps {
  onAddTransaction: (transaction: NewTransaction) => void;
}

// TransactionList 컴포넌트 Props
export interface TransactionListProps {
  transactions: Transaction[];
  onDeleteTransaction: (id: number) => void;
}

// FilterControls 컴포넌트 Props
export interface FilterControlsProps {
  filters: TransactionFilters;
  transactions: Transaction[];
  onFiltersChange: (filters: TransactionFilters) => void;
}

// Message 컴포넌트 Props
export interface MessageProps {
  text: string;
  type: MessageType;
  onClose: () => void;
}

/**
 * 유틸리티 타입들
 */

// 선택적 ID를 가진 Transaction (업데이트 시 사용)
export type TransactionWithOptionalId = Omit<Transaction, 'id'> & {
  id?: number;
};

// 통계 정보를 위한 인터페이스
export interface TransactionStats {
  totalIncome: number;
  totalExpense: number;
  balance: number;
  transactionCount: number;
}