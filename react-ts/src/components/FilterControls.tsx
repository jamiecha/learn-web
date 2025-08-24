import React from 'react';
import type { FilterControlsProps, TransactionFilters, TransactionType, TransactionCategory } from '../types';
import { 
  TRANSACTION_TYPE_LABELS, 
  ALL_CATEGORIES,
  INCOME_CATEGORIES,
  EXPENSE_CATEGORIES 
} from '../utils/constants';

/**
 * 거래 내역 필터링을 위한 컨트롤 컴포넌트
 * 타입별, 카테고리별로 거래 내역을 필터링할 수 있습니다
 */
const FilterControls: React.FC<FilterControlsProps> = ({ 
  filters, 
  transactions, 
  onFiltersChange 
}) => {
  /**
   * 거래 타입 필터 변경 핸들러
   * @param event - 셀렉트 박스 변경 이벤트
   */
  const handleTypeChange = (event: React.ChangeEvent<HTMLSelectElement>): void => {
    const newType = event.target.value as TransactionType | 'all';
    const newFilters: TransactionFilters = {
      ...filters,
      type: newType,
      // 타입 변경 시 카테고리도 'all'로 초기화
      category: 'all'
    };
    onFiltersChange(newFilters);
  };

  /**
   * 카테고리 필터 변경 핸들러
   * @param event - 셀렉트 박스 변경 이벤트
   */
  const handleCategoryChange = (event: React.ChangeEvent<HTMLSelectElement>): void => {
    const newCategory = event.target.value as TransactionCategory | 'all';
    const newFilters: TransactionFilters = {
      ...filters,
      category: newCategory
    };
    onFiltersChange(newFilters);
  };

  /**
   * 현재 선택된 타입에 맞는 카테고리 목록을 반환하는 함수
   * @returns 현재 타입에 해당하는 카테고리 배열
   */
  const getAvailableCategories = (): readonly TransactionCategory[] => {
    switch (filters.type) {
      case 'income':
        return INCOME_CATEGORIES;
      case 'expense':
        return EXPENSE_CATEGORIES;
      default:
        return ALL_CATEGORIES;
    }
  };

  /**
   * 현재 필터 조건에 맞는 거래 개수를 반환하는 함수
   * @returns 필터링된 거래 개수
   */
  const getFilteredCount = (): number => {
    return transactions.filter(transaction => {
      const typeMatch = filters.type === 'all' || transaction.type === filters.type;
      const categoryMatch = filters.category === 'all' || transaction.category === filters.category;
      return typeMatch && categoryMatch;
    }).length;
  };

  return (
    <div className="mb-6 p-4 bg-gray-50 rounded-lg border">
      {/* 필터 제목 */}
      <div className="flex items-center justify-between mb-4">
        <h4 className="text-lg font-medium text-gray-700 flex items-center gap-2">
          🔍 필터링
        </h4>
        <span className="text-sm text-gray-500">
          {getFilteredCount()}개 항목
        </span>
      </div>

      {/* 필터 컨트롤들 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* 거래 타입 필터 */}
        <div>
          <label 
            htmlFor="type-filter" 
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            거래 타입
          </label>
          <select
            id="type-filter"
            value={filters.type}
            onChange={handleTypeChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-xs 
                     focus:outline-hidden focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500
                     bg-white text-gray-900"
          >
            <option value="all">전체</option>
            <option value="income">{TRANSACTION_TYPE_LABELS.income}</option>
            <option value="expense">{TRANSACTION_TYPE_LABELS.expense}</option>
          </select>
        </div>

        {/* 카테고리 필터 */}
        <div>
          <label 
            htmlFor="category-filter" 
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            카테고리
          </label>
          <select
            id="category-filter"
            value={filters.category}
            onChange={handleCategoryChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-xs 
                     focus:outline-hidden focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500
                     bg-white text-gray-900"
          >
            <option value="all">전체</option>
            {getAvailableCategories().map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* 필터 초기화 버튼 */}
      {(filters.type !== 'all' || filters.category !== 'all') && (
        <div className="mt-4">
          <button
            onClick={() => onFiltersChange({ type: 'all', category: 'all' })}
            className="px-4 py-2 text-sm text-gray-600 bg-white border border-gray-300 
                     rounded-md hover:bg-gray-50 focus:outline-hidden focus:ring-2 
                     focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
          >
            🔄 필터 초기화
          </button>
        </div>
      )}
    </div>
  );
};

export default FilterControls;