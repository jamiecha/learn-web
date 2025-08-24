import React, { useState, useCallback } from 'react';
import type { TransactionFormProps, TransactionType, TransactionCategory, NewTransaction } from '../types';
import { 
  TRANSACTION_TYPE_LABELS,
  INCOME_CATEGORIES,
  EXPENSE_CATEGORIES 
} from '../utils/constants';

/**
 * 새로운 거래를 추가하기 위한 폼 컴포넌트
 * 사용자로부터 거래 정보를 입력받아 부모 컴포넌트로 전달합니다
 */
const TransactionForm: React.FC<TransactionFormProps> = ({ onAddTransaction }) => {
  // 폼 상태 관리
  const [description, setDescription] = useState<string>('');
  const [amount, setAmount] = useState<string>('');
  const [type, setType] = useState<TransactionType>('expense');
  const [category, setCategory] = useState<TransactionCategory>('식비');
  const [date, setDate] = useState<string>(() => {
    // 오늘 날짜를 YYYY-MM-DD 형태로 기본값 설정
    return new Date().toISOString().split('T')[0];
  });

  /**
   * 현재 선택된 타입에 따른 카테고리 목록을 반환하는 함수
   * @returns 현재 타입에 해당하는 카테고리 배열
   */
  const getAvailableCategories = useCallback((): readonly TransactionCategory[] => {
    return type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
  }, [type]);

  /**
   * 거래 타입 변경 핸들러
   * 타입이 변경되면 해당 타입의 첫 번째 카테고리로 자동 설정
   * @param event - 라디오 버튼 변경 이벤트
   */
  const handleTypeChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    const newType = event.target.value as TransactionType;
    setType(newType);
    
    // 타입 변경 시 첫 번째 카테고리로 자동 설정
    const categories = newType === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
    setCategory(categories[0]);
  };

  /**
   * 금액 입력 핸들러 (숫자만 입력 가능)
   * @param event - 입력 필드 변경 이벤트
   */
  const handleAmountChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    const value = event.target.value;
    // 숫자와 소수점만 허용하는 정규식
    if (/^\d*\.?\d*$/.test(value) || value === '') {
      setAmount(value);
    }
  };

  /**
   * 폼 제출 핸들러
   * 입력값을 검증한 후 새로운 거래 객체를 생성하여 부모에게 전달
   * @param event - 폼 제출 이벤트
   */
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>): void => {
    event.preventDefault();

    // 입력값 검증
    if (!description.trim()) {
      alert('거래 내용을 입력해주세요.');
      return;
    }

    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount <= 0) {
      alert('올바른 금액을 입력해주세요.');
      return;
    }

    if (!date) {
      alert('날짜를 선택해주세요.');
      return;
    }

    // 새로운 거래 객체 생성
    const newTransaction: NewTransaction = {
      description: description.trim(),
      amount: numAmount,
      type,
      category,
      date
    };

    // 부모 컴포넌트에 전달
    onAddTransaction(newTransaction);

    // 폼 초기화
    resetForm();
  };

  /**
   * 폼을 초기 상태로 리셋하는 함수
   */
  const resetForm = (): void => {
    setDescription('');
    setAmount('');
    setType('expense');
    setCategory('식비');
    setDate(new Date().toISOString().split('T')[0]);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* 거래 내용 입력 */}
      <div>
        <label 
          htmlFor="description" 
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          거래 내용 *
        </label>
        <input
          type="text"
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="예: 점심식사, 버스요금, 월급 등"
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-xs
                   focus:outline-hidden focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500
                   placeholder-gray-400"
          required
        />
      </div>

      {/* 금액과 날짜 입력 (반응형 그리드) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* 금액 입력 */}
        <div>
          <label 
            htmlFor="amount" 
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            금액 (원) *
          </label>
          <input
            type="text"
            id="amount"
            value={amount}
            onChange={handleAmountChange}
            placeholder="0"
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-xs
                     focus:outline-hidden focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500
                     placeholder-gray-400"
            required
          />
        </div>

        {/* 날짜 입력 */}
        <div>
          <label 
            htmlFor="date" 
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            날짜 *
          </label>
          <input
            type="date"
            id="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-xs
                     focus:outline-hidden focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            required
          />
        </div>
      </div>

      {/* 거래 타입 선택 (라디오 버튼) */}
      <div>
        <fieldset>
          <legend className="block text-sm font-medium text-gray-700 mb-3">
            거래 타입 *
          </legend>
          <div className="flex gap-6">
            {(Object.entries(TRANSACTION_TYPE_LABELS) as [TransactionType, string][]).map(([value, label]) => (
              <label key={value} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="type"
                  value={value}
                  checked={type === value}
                  onChange={handleTypeChange}
                  className="w-4 h-4 text-indigo-600 border-gray-300 
                           focus:ring-indigo-500 focus:ring-2"
                />
                <span className="text-sm font-medium text-gray-700">{label}</span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      {/* 카테고리 선택 */}
      <div>
        <label 
          htmlFor="category" 
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          카테고리 *
        </label>
        <select
          id="category"
          value={category}
          onChange={(e) => setCategory(e.target.value as TransactionCategory)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-xs
                   focus:outline-hidden focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500
                   bg-white"
          required
        >
          {getAvailableCategories().map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* 제출 및 초기화 버튼 */}
      <div className="flex gap-3">
        <button
          type="submit"
          className="flex-1 bg-indigo-600 text-white py-2 px-4 rounded-md shadow-xs
                   hover:bg-indigo-700 focus:outline-hidden focus:ring-2 focus:ring-indigo-500
                   focus:ring-offset-2 transition-colors font-medium"
        >
          거래 추가
        </button>
        
        <button
          type="button"
          onClick={resetForm}
          className="px-4 py-2 border border-gray-300 rounded-md shadow-xs text-gray-700
                   bg-white hover:bg-gray-50 focus:outline-hidden focus:ring-2 
                   focus:ring-indigo-500 focus:ring-offset-2 transition-colors"
        >
          초기화
        </button>
      </div>
    </form>
  );
};

export default TransactionForm;