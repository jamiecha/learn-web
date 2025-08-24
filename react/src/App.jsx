// React의 핵심 기능들을 import
// useState: 컴포넌트 상태를 관리하기 위한 Hook
// useEffect: 컴포넌트가 렌더링된 후 실행할 코드를 위한 Hook
import { useState, useEffect } from 'react';

// 하위 컴포넌트들을 import
import TransactionForm from './components/TransactionForm';   // 거래 추가 폼
import TransactionList from './components/TransactionList';   // 거래 목록 표시
import Balance from './components/Balance';                   // 잔액 표시
import FilterControls from './components/FilterControls';     // 필터링 컨트롤
import Message from './components/Message';                   // 알림 메시지

// App 컴포넌트 - 전체 애플리케이션의 루트 컴포넌트
function App() {
  // useState를 사용한 상태 관리
  // React에서 데이터가 변경되면 자동으로 화면이 다시 그려집니다
  
  // 모든 거래 내역을 저장하는 배열 상태
  const [transactions, setTransactions] = useState([]);
  
  // 필터링 조건을 저장하는 객체 상태
  const [filters, setFilters] = useState({
    type: 'all',        // 'all', 'income', 'expense' 중 하나
    category: 'all'     // 'all' 또는 특정 카테고리
  });
  
  // 사용자에게 보여줄 알림 메시지 상태
  const [message, setMessage] = useState(null);

  // useEffect: 컴포넌트가 처음 렌더링될 때 실행되는 코드
  // 두 번째 매개변수 []는 의존성 배열 - 빈 배열이므로 컴포넌트 마운트 시에만 실행
  useEffect(() => {
    loadTransactions();  // 페이지 로드 시 저장된 거래 내역을 불러옴
  }, []);

  // localStorage에서 거래 내역을 불러오는 함수
  // localStorage는 브라우저에 데이터를 영구 저장하는 기능
  const loadTransactions = () => {
    const saved = localStorage.getItem('expense-tracker-data');  // 저장된 데이터 가져오기
    if (saved) {
      setTransactions(JSON.parse(saved));  // JSON 문자열을 JavaScript 객체로 변환
    }
  };

  // localStorage에 거래 내역을 저장하는 함수
  const saveTransactions = (newTransactions) => {
    localStorage.setItem('expense-tracker-data', JSON.stringify(newTransactions));  // 객체를 JSON 문자열로 변환하여 저장
  };

  // 새로운 거래를 추가하는 함수
  const addTransaction = (transaction) => {
    // 새 거래 객체 생성 (스프레드 연산자 ...를 사용하여 기존 데이터 복사)
    const newTransaction = {
      ...transaction,           // 기존 transaction 객체의 모든 속성을 복사
      id: Date.now()           // 현재 시간을 ID로 사용 (유일한 값 보장)
    };
    // 기존 배열에 새 거래를 추가한 새 배열 생성 (스프레드 연산자 사용)
    const updatedTransactions = [...transactions, newTransaction];
    setTransactions(updatedTransactions);    // 상태 업데이트
    saveTransactions(updatedTransactions);   // localStorage에 저장
    showMessage('거래가 추가되었습니다!', 'success');  // 성공 메시지 표시
  };

  // 거래를 삭제하는 함수
  const deleteTransaction = (id) => {
    // 사용자에게 확인 대화상자 표시
    if (window.confirm('이 거래를 삭제하시겠습니까?')) {
      // filter 메서드로 해당 ID가 아닌 거래들만 남긴 새 배열 생성
      const updatedTransactions = transactions.filter(t => t.id !== id);
      setTransactions(updatedTransactions);    // 상태 업데이트
      saveTransactions(updatedTransactions);   // localStorage에 저장
      showMessage('거래가 삭제되었습니다.', 'success');  // 성공 메시지 표시
    }
  };

  // 필터 조건을 업데이트하는 함수
  const updateFilters = (newFilters) => {
    setFilters(newFilters);  // 필터 상태 업데이트
  };

  // 사용자에게 알림 메시지를 보여주는 함수
  const showMessage = (text, type = 'info') => {
    setMessage({ text, type });  // 메시지 상태 설정
    // 3초 후 자동으로 메시지 제거
    setTimeout(() => {
      setMessage(null);
    }, 3000);
  };

  // 전체 잔액을 계산하는 함수
  const calculateBalance = () => {
    // reduce 메서드: 배열의 모든 요소를 하나의 값으로 축약
    return transactions.reduce((balance, transaction) => {
      // 수입이면 더하고, 지출이면 뺀다
      return transaction.type === 'income' 
        ? balance + transaction.amount    // 수입: 잔액에 더함
        : balance - transaction.amount;   // 지출: 잔액에서 뺌
    }, 0);  // 초기값 0부터 시작
  };

  // 필터 조건에 맞는 거래 내역만 반환하는 함수
  const getFilteredTransactions = () => {
    // filter 메서드: 조건에 맞는 요소들만 새 배열로 반환
    return transactions.filter(transaction => {
      // 타입 필터 체크 (전체 또는 선택된 타입과 일치)
      const typeFilter = filters.type === 'all' || transaction.type === filters.type;
      // 카테고리 필터 체크 (전체 또는 선택된 카테고리와 일치)
      const categoryFilter = filters.category === 'all' || transaction.category === filters.category;
      // 두 조건 모두 만족해야 true 반환
      return typeFilter && categoryFilter;
    });
  };

  // JSX 반환 - 컴포넌트가 화면에 그릴 HTML 구조
  // JSX는 JavaScript 안에서 HTML을 작성할 수 있게 해주는 문법입니다
  return (
    // 전체 컨테이너 - Tailwind CSS 클래스 사용
    <div className="min-h-screen bg-gray-100 text-gray-800">
      {/* 
        Tailwind CSS 클래스 설명:
        - min-h-screen: 최소 높이를 화면 전체 높이로 설정
        - bg-gray-100: 연한 회색 배경
        - text-gray-800: 진한 회색 텍스트
      */}
      <div className="container mx-auto px-5 py-5 max-w-4xl">
        {/* 
          - container: 컨테이너 스타일 적용
          - mx-auto: 좌우 마진 자동 (중앙 정렬)
          - px-5: 좌우 패딩 20px
          - py-5: 상하 패딩 20px
          - max-w-4xl: 최대 너비 896px
        */}
        
        {/* 헤더 섹션 */}
        <header className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white p-8 rounded-xl text-center mb-8 shadow-md">
          {/* 
            - bg-gradient-to-br: 우하단으로 그라데이션
            - from-indigo-500 to-purple-600: 인디고에서 보라색으로
            - text-white: 흰색 텍스트
            - p-8: 전체 패딩 32px
            - rounded-xl: 모서리 둥글게
            - text-center: 텍스트 중앙 정렬
            - mb-8: 아래 마진 32px
            - shadow-md: 중간 그림자
          */}
          <h1 className="text-3xl font-bold mb-4">💰 내 가계부</h1>
          {/* Balance 컴포넌트에 계산된 잔액을 props로 전달 */}
          <Balance balance={calculateBalance()} />
        </header>

        {/* 메인 콘텐츠 영역 */}
        <main className="mb-8">
          {/* 거래 추가 섹션 */}
          <section className="bg-white rounded-xl p-8 shadow-sm mb-8">
            {/* 
              - bg-white: 흰색 배경
              - rounded-xl: 모서리 둥글게
              - p-8: 전체 패딩 32px
              - shadow-sm: 작은 그림자
              - mb-8: 아래 마진 32px
            */}
            <h3 className="text-xl font-medium mb-6 text-gray-800 border-b-2 border-indigo-500 pb-2">거래 추가</h3>
            {/* TransactionForm 컴포넌트에 거래 추가 함수를 props로 전달 */}
            <TransactionForm onAddTransaction={addTransaction} />
          </section>

          {/* 거래 내역 섹션 */}
          <section className="bg-white rounded-xl p-8 shadow-sm mb-8">
            <h3 className="text-xl font-medium mb-6 text-gray-800 border-b-2 border-indigo-500 pb-2">거래 내역</h3>
            {/* 필터 컨트롤 컴포넌트 */}
            <FilterControls 
              filters={filters}                    // 현재 필터 상태
              transactions={transactions}          // 전체 거래 내역
              onFiltersChange={updateFilters}      // 필터 변경 시 호출할 함수
            />
            {/* 거래 목록 컴포넌트 */}
            <TransactionList 
              transactions={getFilteredTransactions()}  // 필터링된 거래 내역
              onDeleteTransaction={deleteTransaction}    // 거래 삭제 시 호출할 함수
            />
          </section>
        </main>

        {/* 조건부 렌더링: message가 있을 때만 Message 컴포넌트 표시 */}
        {message && (
          <Message 
            text={message.text}                   // 메시지 텍스트
            type={message.type}                   // 메시지 타입 (success, error 등)
            onClose={() => setMessage(null)}      // 메시지 닫기 함수
          />
        )}
      </div>
    </div>
  );
}

// App 컴포넌트를 다른 파일에서 import할 수 있도록 기본 내보내기(default export)
// 이렇게 하면 다른 파일에서 import App from './App.jsx'로 사용할 수 있습니다
export default App;
