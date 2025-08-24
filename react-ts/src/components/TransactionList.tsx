import React from 'react';
import type { TransactionListProps, Transaction } from '../types';
import { 
  TRANSACTION_TYPE_COLORS,
  CATEGORY_ICONS,
  CURRENCY_FORMAT_OPTIONS,
  DATE_FORMAT_OPTIONS 
} from '../utils/constants';

/**
 * 거래 내역 목록을 표시하는 컴포넌트
 * 모든 거래 내역을 카드 형태로 표시하고 삭제 기능을 제공합니다
 */
const TransactionList: React.FC<TransactionListProps> = ({ 
  transactions, 
  onDeleteTransaction 
}) => {
  /**
   * 숫자를 한국 원화 형태로 포맷팅하는 함수
   * @param amount - 포맷팅할 금액
   * @returns 포맷팅된 문자열 (예: "₩1,000")
   */
  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('ko-KR', CURRENCY_FORMAT_OPTIONS).format(amount);
  };

  /**
   * 날짜를 한국어 형태로 포맷팅하는 함수
   * @param dateString - ISO 날짜 문자열
   * @returns 포맷팅된 날짜 문자열 (예: "2024.01.15")
   */
  const formatDate = (dateString: string): string => {
    try {
      const date = new Date(dateString);
      return new Intl.DateTimeFormat('ko-KR', DATE_FORMAT_OPTIONS)
        .format(date)
        .replace(/\./g, '.') // 점으로 구분
        .slice(0, -1); // 마지막 점 제거
    } catch {
      return dateString; // 파싱 실패 시 원본 반환
    }
  };

  /**
   * 거래 삭제 확인 및 실행 함수
   * @param id - 삭제할 거래의 ID
   * @param description - 거래 설명 (확인 메시지용)
   */
  const handleDelete = (id: number, description: string): void => {
    if (window.confirm(`"${description}" 거래를 삭제하시겠습니까?`)) {
      onDeleteTransaction(id);
    }
  };

  /**
   * 개별 거래 카드 컴포넌트
   * @param transaction - 거래 정보
   * @returns JSX 엘리먼트
   */
  const TransactionCard: React.FC<{ transaction: Transaction }> = ({ transaction }) => {
    const { id, description, amount, type, category, date } = transaction;
    const colorClass = TRANSACTION_TYPE_COLORS[type];
    const categoryIcon = CATEGORY_ICONS[category];

    return (
      <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-xs 
                    hover:shadow-md transition-shadow">
        {/* 카드 헤더: 카테고리 아이콘과 설명 */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3 flex-1">
            {/* 카테고리 아이콘 */}
            <span className="text-2xl" role="img" aria-label={category}>
              {categoryIcon}
            </span>
            
            {/* 거래 설명 */}
            <div>
              <h4 className="font-medium text-gray-900 text-base leading-tight">
                {description}
              </h4>
              <p className="text-sm text-gray-500 mt-1">{category}</p>
            </div>
          </div>

          {/* 삭제 버튼 */}
          <button
            onClick={() => handleDelete(id, description)}
            className="text-gray-400 hover:text-red-500 focus:text-red-500 
                     p-1 rounded transition-colors focus:outline-hidden"
            aria-label={`${description} 거래 삭제`}
          >
            <svg 
              className="w-5 h-5" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" 
              />
            </svg>
          </button>
        </div>

        {/* 카드 하단: 금액과 날짜 */}
        <div className="flex items-center justify-between">
          {/* 금액 (타입에 따른 색상) */}
          <span className={`font-bold text-lg ${colorClass}`}>
            {type === 'expense' ? '-' : '+'}
            {formatCurrency(amount)}
          </span>

          {/* 날짜 */}
          <span className="text-sm text-gray-500">
            {formatDate(date)}
          </span>
        </div>
      </div>
    );
  };

  // 거래 내역이 없는 경우
  if (transactions.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">📝</div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          아직 거래 내역이 없습니다
        </h3>
        <p className="text-gray-500">
          첫 번째 거래를 추가해보세요!
        </p>
      </div>
    );
  }

  // 거래 내역을 날짜순(최신순)으로 정렬
  const sortedTransactions = [...transactions].sort((a, b) => {
    const dateA = new Date(a.date).getTime();
    const dateB = new Date(b.date).getTime();
    return dateB - dateA; // 최신순 정렬
  });

  return (
    <div className="space-y-3">
      {/* 헤더 정보 */}
      <div className="flex items-center justify-between mb-4">
        <h4 className="text-lg font-medium text-gray-700">
          거래 목록
        </h4>
        <span className="text-sm text-gray-500">
          총 {transactions.length}건
        </span>
      </div>

      {/* 거래 카드 목록 */}
      <div className="space-y-3">
        {sortedTransactions.map((transaction) => (
          <TransactionCard 
            key={transaction.id} 
            transaction={transaction} 
          />
        ))}
      </div>

      {/* 목록 하단 통계 정보 */}
      <div className="mt-6 pt-4 border-t border-gray-200 text-center">
        <p className="text-sm text-gray-500">
          💡 카드를 클릭하여 거래를 삭제할 수 있습니다
        </p>
      </div>
    </div>
  );
};

export default TransactionList;