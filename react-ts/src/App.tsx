// React 핵심 Hook들을 import - 상태 관리와 생명주기 관리를 위함
import React, { useState, useEffect, useCallback } from 'react';

// 타입 정의들을 import - TypeScript의 타입 안전성 확보
import type { 
  Transaction,        // 거래 내역 타입
  NewTransaction,     // 새 거래 입력 타입 (ID 제외)
  TransactionFilters, // 필터링 조건 타입
  Message as MessageType // 알림 메시지 타입
} from './types';

// 상수 정의를 import - 매직 넘버/문자열 방지
import { STORAGE_KEYS } from './utils/constants';

// UI 컴포넌트들을 import - 관심사의 분리와 재사용성
import TransactionForm from './components/TransactionForm';   // 거래 추가 폼
import TransactionList from './components/TransactionList';   // 거래 목록 표시
import Balance from './components/Balance';                   // 잔액 표시
import FilterControls from './components/FilterControls';     // 필터 컨트롤
import Message from './components/Message';                   // 알림 메시지

/**
 * 메인 App 컴포넌트 - 가계부 애플리케이션의 루트 컴포넌트
 * 
 * 이 컴포넌트는 다음과 같은 역할을 수행합니다:
 * 1. 전체 애플리케이션의 상태 관리 (거래내역, 필터, 메시지)
 * 2. localStorage를 통한 데이터 영속성 관리
 * 3. 하위 컴포넌트들 간의 데이터 흐름 조율
 * 4. 사용자 인터랙션에 따른 비즈니스 로직 처리
 */
const App: React.FC = () => {
  // === 상태 관리 ===
  // 거래 내역 배열 - 모든 수입/지출 데이터를 저장
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  
  // 필터 조건 - 사용자가 선택한 필터링 옵션 (타입별, 카테고리별)
  const [filters, setFilters] = useState<TransactionFilters>({
    type: 'all',      // 'all' | 'income' | 'expense' - 거래 타입 필터
    category: 'all'   // 'all' | 카테고리명 - 카테고리 필터
  });
  
  // 사용자 알림 메시지 - 성공/에러/정보 메시지 표시용
  const [message, setMessage] = useState<MessageType | null>(null);

  // === 유틸리티 함수들 ===
  /**
   * 알림 메시지 표시 함수
   * useCallback으로 최적화 - 불필요한 재렌더링 방지
   * @param text - 표시할 메시지 텍스트
   * @param type - 메시지 타입 ('success' | 'error' | 'info')
   */
  const showMessage = useCallback((text: string, type: MessageType['type'] = 'info'): void => {
    setMessage({ text, type }); // 메시지 상태 업데이트
  }, []);

  // === 데이터 로드/저장 함수들 ===
  /**
   * localStorage에서 저장된 거래 내역을 불러오는 함수
   * 브라우저를 다시 열어도 데이터가 유지되도록 함
   */
  const loadTransactions = useCallback((): void => {
    try {
      // localStorage에서 저장된 데이터 조회
      const saved = localStorage.getItem(STORAGE_KEYS.TRANSACTIONS);
      
      if (saved) {
        // JSON 문자열을 객체로 변환
        const parsedTransactions: Transaction[] = JSON.parse(saved);
        
        // 데이터 타입 검증 - 배열인지 확인하여 런타임 오류 방지
        if (Array.isArray(parsedTransactions)) {
          setTransactions(parsedTransactions); // 상태 업데이트
        }
      }
    } catch (error) {
      // JSON 파싱 실패 등의 오류 처리
      console.error('거래 내역을 불러오는 중 오류 발생:', error);
      showMessage('저장된 데이터를 불러오는데 실패했습니다.', 'error');
    }
  }, [showMessage]); // showMessage 함수가 변경될 때만 재생성

  /**
   * localStorage에 거래 내역을 저장하는 함수
   * 상태가 변경될 때마다 자동으로 브라우저에 데이터 저장
   * @param newTransactions - 저장할 거래 내역 배열
   */
  const saveTransactions = useCallback((newTransactions: Transaction[]): void => {
    try {
      // 객체를 JSON 문자열로 변환하여 localStorage에 저장
      localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(newTransactions));
    } catch (error) {
      // 저장 용량 초과, 브라우저 오류 등의 예외 처리
      console.error('거래 내역 저장 중 오류 발생:', error);
      showMessage('데이터 저장에 실패했습니다.', 'error');
    }
  }, [showMessage]);

  // === 생명주기 관리 ===
  /**
   * 컴포넌트가 처음 렌더링될 때 저장된 데이터를 불러옴
   * useEffect는 컴포넌트의 생명주기를 관리하는 Hook
   */
  useEffect(() => {
    loadTransactions(); // 앱 시작 시 localStorage에서 데이터 로드
  }, [loadTransactions]); // loadTransactions 함수가 변경될 때만 실행

  // === 거래 관리 함수들 ===
  /**
   * 새로운 거래 내역을 추가하는 함수
   * 사용자가 폼에서 거래 정보를 입력하면 호출됨
   * @param transaction - 새 거래 정보 (ID는 자동 생성)
   */
  const addTransaction = useCallback((transaction: NewTransaction): void => {
    // 고유 ID 생성 - 타임스탬프 + 랜덤값으로 중복 방지
    const newTransaction: Transaction = {
      ...transaction,           // 사용자 입력 데이터 복사 (spread operator)
      id: Date.now() + Math.random() // 유니크 ID 생성
    };

    // 함수형 업데이트 사용 - 이전 상태를 기반으로 새 상태 생성
    setTransactions(prevTransactions => {
      const updatedTransactions = [...prevTransactions, newTransaction]; // 불변성 유지
      saveTransactions(updatedTransactions); // localStorage에 즉시 저장
      return updatedTransactions; // 새로운 배열 반환
    });

    // 사용자에게 성공 메시지 표시
    showMessage('거래가 성공적으로 추가되었습니다! 🎉', 'success');
  }, [saveTransactions, showMessage]); // 의존성 배열

  /**
   * 거래 내역을 삭제하는 함수
   * 사용자가 거래 목록에서 삭제 버튼을 클릭하면 호출됨
   * @param id - 삭제할 거래의 고유 ID
   */
  const deleteTransaction = useCallback((id: number): void => {
    // filter 메서드로 해당 ID를 제외한 새 배열 생성
    setTransactions(prevTransactions => {
      const updatedTransactions = prevTransactions.filter(t => t.id !== id);
      saveTransactions(updatedTransactions); // 변경사항 즉시 저장
      return updatedTransactions;
    });

    // 삭제 완료 알림
    showMessage('거래가 삭제되었습니다.', 'success');
  }, [saveTransactions, showMessage]);

  // === 필터링 관리 ===
  /**
   * 필터 조건을 업데이트하는 함수
   * 사용자가 필터 옵션을 변경할 때 호출됨
   * @param newFilters - 새로운 필터 조건 객체
   */
  const updateFilters = useCallback((newFilters: TransactionFilters): void => {
    setFilters(newFilters); // 필터 상태 업데이트
  }, []); // 의존성 없음 - 순수 상태 업데이트 함수

  /**
   * 알림 메시지를 닫는 함수
   * 사용자가 메시지 창의 X 버튼을 클릭하거나 자동으로 닫힐 때 호출
   */
  const closeMessage = useCallback((): void => {
    setMessage(null); // 메시지 상태를 null로 설정하여 메시지 숨김
  }, []);

  // === 계산 함수들 ===
  /**
   * 전체 잔액을 계산하는 함수
   * 모든 거래 내역을 순회하여 수입은 더하고 지출은 빼서 총액 계산
   * @returns 계산된 잔액 (수입 - 지출)
   */
  const calculateBalance = useCallback((): number => {
    // reduce로 배열을 순회하며 누적 계산
    return transactions.reduce((balance, transaction) => {
      // 거래 타입에 따라 덧셈 또는 뺄셈 수행
      return transaction.type === 'income' 
        ? balance + transaction.amount  // 수입: 잔액에 추가
        : balance - transaction.amount; // 지출: 잔액에서 차감
    }, 0); // 초기값 0에서 시작
  }, [transactions]); // transactions가 변경될 때마다 재계산

  /**
   * 필터 조건에 맞는 거래 내역만 반환하는 함수
   * 사용자가 설정한 필터(타입, 카테고리)에 따라 거래 목록 필터링
   * @returns 필터 조건에 맞는 거래 내역 배열
   */
  const getFilteredTransactions = useCallback((): Transaction[] => {
    // filter 메서드로 조건에 맞는 거래만 반환
    return transactions.filter(transaction => {
      // 타입 필터 처리: 'all'이면 모두 통과, 아니면 매칭되는 것만
      const typeFilter = filters.type === 'all' || transaction.type === filters.type;
      // 카테고리 필터 처리: 동일한 로직
      const categoryFilter = filters.category === 'all' || transaction.category === filters.category;
      // 두 조건을 모두 만족하는 경우만 통과 (AND 조건)
      return typeFilter && categoryFilter;
    });
  }, [transactions, filters]); // transactions 또는 filters가 변경될 때마다 재계산

  // === UI 렌더링 ===
  // JSX를 반환하여 컴포넌트의 UI 구조를 정의
  return (
    // 전체 화면 컴테이너 - 배경색과 최소 높이 설정
    <div className="min-h-screen bg-gray-100 text-gray-800">
      {/* 메인 컴테이너 - 최대 넓이 제한과 가운데 정렬 */}
      <div className="container mx-auto px-5 py-5 max-w-4xl">
        
        {/* === 헤더 영역 === */}
        <header className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white p-8 rounded-xl text-center mb-8 shadow-md">
          {/* 앱 제목 */}
          <h1 className="text-3xl font-bold mb-4">💰 내 가계부 (TypeScript)</h1>
          {/* 앱 설명 */}
          <p className="text-indigo-100 mb-4 text-sm">
            타입 안전성이 보장되는 현대적인 가계부 앱
          </p>
          {/* 잔액 표시 컴포넌트 - 계산된 잔액을 props로 전달 */}
          <Balance balance={calculateBalance()} />
        </header>

        {/* === 메인 콘텐츠 영역 === */}
        <main className="mb-8">
          
          {/* 거래 추가 섹션 - 사용자 입력 양식 */}
          <section className="bg-white rounded-xl p-8 shadow-sm mb-8">
            <h3 className="text-xl font-medium mb-6 text-gray-800 border-b-2 border-indigo-500 pb-2">
              거래 추가
            </h3>
            {/* 거래 추가 폼 - addTransaction 함수를 callback으로 전달 */}
            <TransactionForm onAddTransaction={addTransaction} />
          </section>

          {/* 거래 내역 섹션 - 저장된 거래 목록 표시 */}
          <section className="bg-white rounded-xl p-8 shadow-sm mb-8">
            <h3 className="text-xl font-medium mb-6 text-gray-800 border-b-2 border-indigo-500 pb-2">
              거래 내역
            </h3>
            
            {/* 필터 컨트롤 - 사용자가 보고 싶은 거래만 선택 */}
            <FilterControls 
              filters={filters}                    // 현재 필터 상태
              transactions={transactions}          // 전체 거래 내역
              onFiltersChange={updateFilters}      // 필터 변경 콜백
            />
            
            {/* 거래 목록 - 필터링된 거래들을 리스트 형태로 표시 */}
            <TransactionList 
              transactions={getFilteredTransactions()} // 필터링된 거래 배열
              onDeleteTransaction={deleteTransaction}  // 거래 삭제 콜백
            />
          </section>

          {/* TypeScript 교육용 정보 섹션 */}
          <section className="bg-white rounded-xl p-6 shadow-sm border-l-4 border-blue-500">
            <h4 className="text-lg font-medium text-gray-800 mb-3 flex items-center gap-2">
              🔧 TypeScript 프로젝트 특징
            </h4>
            <ul className="text-sm text-gray-600 space-y-2">
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span>
                컴파일 타임 타입 검사로 런타임 오류 예방
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span>
                인터페이스와 타입 정의로 코드 가독성 향상
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span>
                IDE 지원으로 개발 생산성 증대 - 자동완성, 리팩토링
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">✓</span>
                유지보수성과 확장성 향상
              </li>
            </ul>
          </section>
        </main>

        {/* 조건부 렌더링 - && 연산자를 사용하여 message가 있을 때만 UI 표시 */}
        {message && (
          <Message 
            text={message.text}    
            type={message.type}    
            onClose={closeMessage} 
          />
        )}
      </div>
    </div>
  );
};

export default App;
