import React from 'react';
import type { BalanceProps } from '../types';
import { CURRENCY_FORMAT_OPTIONS } from '../utils/constants';

/**
 * 잔액을 표시하는 컴포넌트
 * 수입에서 지출을 뺀 전체 잔액을 화면에 보여줍니다
 */
const Balance: React.FC<BalanceProps> = ({ balance }) => {
  /**
   * 숫자를 한국 원화 형태로 포맷팅하는 함수
   * @param amount - 포맷팅할 금액
   * @returns 포맷팅된 문자열 (예: "₩1,000")
   */
  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('ko-KR', CURRENCY_FORMAT_OPTIONS).format(amount);
  };

  /**
   * 잔액에 따른 CSS 클래스를 반환하는 함수
   * @param amount - 잔액 금액
   * @returns Tailwind CSS 클래스 문자열
   */
  const getBalanceColorClass = (amount: number): string => {
    if (amount > 0) return 'text-green-300';      // 양수: 연한 초록색
    if (amount < 0) return 'text-red-300';        // 음수: 연한 빨간색
    return 'text-white';                          // 0: 흰색
  };

  return (
    <div className="text-center">
      {/* 잔액 라벨 */}
      <p className="text-white/80 text-sm mb-2">현재 잔액</p>
      
      {/* 잔액 금액 표시 */}
      <p className={`text-2xl font-bold ${getBalanceColorClass(balance)}`}>
        {formatCurrency(balance)}
      </p>
      
      {/* 잔액 상태에 따른 메시지 */}
      {balance > 0 && (
        <p className="text-green-300 text-xs mt-1">💰 수입이 지출보다 많습니다</p>
      )}
      {balance < 0 && (
        <p className="text-red-300 text-xs mt-1">⚠️ 지출이 수입보다 많습니다</p>
      )}
      {balance === 0 && (
        <p className="text-white/60 text-xs mt-1">📊 수입과 지출이 균형을 이룹니다</p>
      )}
    </div>
  );
};

export default Balance;