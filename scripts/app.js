/* ============================================
   JavaScript 가계부 앱 - 학습용 상세 주석 포함
   ============================================ */

// JavaScript 주석: 두 개의 슬래시(//)로 한 줄 주석 작성

/* ============================================
   전역 변수 선언
   ============================================ */
// let: 블록 스코프 변수 선언 키워드 (ES6+)
// var와 달리 블록 범위 내에서만 유효하고 재선언 불가
let transactions = [];     // 모든 거래 내역을 저장할 배열
let currentBalance = 0;    // 현재 잔액을 저장할 변수

/* ============================================
   DOM 요소 참조 가져오기
   ============================================ */
// document.getElementById(): HTML의 id 속성으로 요소를 찾아 반환
// const: 상수 선언 키워드 - 재할당 불가능 (참조는 변하지 않지만 객체/배열 내용은 변경 가능)

const transactionForm = document.getElementById('transaction-form');
// 거래 추가 폼 요소

const descriptionInput = document.getElementById('description');
// 거래 설명 입력 필드

const amountInput = document.getElementById('amount');
// 금액 입력 필드

const typeSelect = document.getElementById('type');
// 수입/지출 선택 드롭다운

const categorySelect = document.getElementById('category');
// 카테고리 선택 드롭다운

const dateInput = document.getElementById('date');
// 날짜 선택 입력 필드

const balanceElement = document.getElementById('balance');
// 잔액을 표시할 span 요소

const transactionList = document.getElementById('transaction-list');
// 거래 내역을 표시할 div 컨테이너

const filterType = document.getElementById('filter-type');
// 거래 유형 필터 드롭다운

const filterCategory = document.getElementById('filter-category');
// 카테고리 필터 드롭다운

/* ============================================
   초기화 함수
   ============================================ */
function init() {
    /* function: 함수 선언 키워드
       함수는 특정 작업을 수행하는 코드 블록을 정의합니다 */
    
    // 오늘 날짜를 기본값으로 설정
    const today = new Date().toISOString().split('T')[0];
    /* Date 객체와 메서드 체이닝:
       - new Date(): 현재 날짜/시간 객체 생성
       - .toISOString(): ISO 8601 형식 문자열로 변환 (예: "2023-12-25T10:30:00.000Z")
       - .split('T')[0]: 'T'로 문자열을 나누고 첫 번째 부분(날짜)만 가져오기 */
    
    dateInput.value = today;
    // input 요소의 value 속성에 오늘 날짜 설정
    
    // LocalStorage에서 데이터 불러오기
    loadTransactions();
    // 사용자 정의 함수 호출 - 저장된 거래 내역을 불러옴
    
    // 이벤트 리스너 등록
    setupEventListeners();
    // 사용자 정의 함수 호출 - 사용자 상호작용 이벤트 처리 설정
    
    // 화면 업데이트
    updateDisplay();
    // 사용자 정의 함수 호출 - 화면에 데이터 표시
}

/* ============================================
   이벤트 리스너 설정 함수
   ============================================ */
function setupEventListeners() {
    /* 이벤트 리스너: 특정 이벤트가 발생했을 때 실행될 함수를 등록
       addEventListener(이벤트타입, 실행할함수) 형식으로 사용 */
    
    // 폼 제출 이벤트
    transactionForm.addEventListener('submit', handleFormSubmit);
    /* 'submit' 이벤트: form이 제출될 때 발생 (버튼 클릭이나 Enter 키)
       handleFormSubmit: 폼 제출 시 실행될 콜백 함수 */
    
    // 구분(수입/지출) 선택 시 카테고리 필터링
    typeSelect.addEventListener('change', filterCategories);
    /* 'change' 이벤트: select 요소의 선택값이 변경될 때 발생
       filterCategories: 카테고리 옵션을 필터링하는 함수 */
    
    // 필터 변경 이벤트
    filterType.addEventListener('change', filterTransactions);
    filterCategory.addEventListener('change', filterTransactions);
    /* 필터 드롭다운 변경 시 거래 목록을 다시 렌더링 */
}

/* ============================================
   폼 제출 처리 함수
   ============================================ */
function handleFormSubmit(e) {
    /* 매개변수 e: 이벤트 객체 - 발생한 이벤트에 대한 정보를 담고 있음 */
    
    e.preventDefault();
    /* preventDefault(): 기본 동작 방지
       폼 제출의 기본 동작(페이지 새로고침)을 막아 JavaScript로 처리 */
    
    // 입력값 검증
    if (!validateForm()) {
        /* if문: 조건부 실행
           !validateForm(): validateForm()이 false를 반환하면 true
           논리 연산자 !는 NOT을 의미 */
        return;
        // return: 함수 실행을 중단하고 함수를 빠져나감
    }
    
    // 새 거래 객체 생성
    const transaction = {
        /* 객체 리터럴: {}로 감싸서 객체를 생성
           key: value 쌍으로 속성을 정의 */
        id: Date.now(),    // Date.now(): 현재 시간을 밀리초로 반환 (고유 ID로 사용)
        description: descriptionInput.value.trim(),  // .trim(): 앞뒤 공백 제거
        amount: parseFloat(amountInput.value),       // parseFloat(): 문자열을 실수로 변환
        type: typeSelect.value,                      // select 요소의 선택된 값
        category: categorySelect.value,              // select 요소의 선택된 값
        date: dateInput.value                        // input[type="date"]의 값
    };
    
    // 거래 추가 함수 호출
    addTransaction(transaction);
    // 생성한 거래 객체를 배열에 추가하고 화면 업데이트
    
    // 폼 초기화 함수 호출
    resetForm();
    // 입력 필드들을 초기 상태로 되돌림
}

/* ============================================
   입력값 검증 함수
   ============================================ */
function validateForm() {
    /* 형식 검증(Validation): 사용자 입력을 검사하여 유효한 데이터인지 확인 */
    
    // 각 입력 필드의 값을 변수에 저장
    const description = descriptionInput.value.trim();
    // .trim(): 문자열 앞뒤의 공백문자 제거
    
    const amount = parseFloat(amountInput.value);
    // parseFloat(): 문자열을 부동소수점 숫자로 변환
    
    const type = typeSelect.value;
    const category = categorySelect.value;
    const date = dateInput.value;
    
    // 각 필드에 대한 검증 로직
    if (!description) {
        /* !description: description이 비어있거나 falsy 값이면 true
           falsy 값: false, 0, "", null, undefined, NaN */
        alert('내용을 입력해주세요.');
        // alert(): 브라우저에 경고 대화상자 표시
        return false;
        // false 반환: 검증 실패
    }
    
    if (isNaN(amount) || amount <= 0) {
        /* isNaN(): 숫자가 아니면 true 반환 (is Not a Number)
           ||는 OR 연산자: 둘 중 하나라도 true면 true */
        alert('올바른 금액을 입력해주세요.');
        return false;
    }
    
    if (!type) {
        alert('구분을 선택해주세요.');
        return false;
    }
    
    if (!category) {
        alert('카테고리를 선택해주세요.');
        return false;
    }
    
    if (!date) {
        alert('날짜를 선택해주세요.');
        return false;
    }
    
    return true;
    // 모든 검증을 통과하면 true 반환
}

/* ============================================
   거래 추가 함수
   ============================================ */
function addTransaction(transaction) {
    /* 매개변수 transaction: 추가할 거래 객체 */
    
    transactions.push(transaction);
    /* .push(): 배열의 끝에 새로운 요소 추가
       배열 메서드 - 원본 배열을 수정함 */
    
    saveTransactions();
    // LocalStorage에 데이터 저장
    
    updateDisplay();
    // 화면에 업데이트된 데이터 반영
    
    // 사용자에게 성공 메시지 표시
    showMessage('거래가 추가되었습니다!', 'success');
}

/* ============================================
   거래 삭제 함수
   ============================================ */
function deleteTransaction(id) {
    /* 매개변수 id: 삭제할 거래의 고유 식별자 */
    
    if (confirm('이 거래를 삭제하시겠습니까?')) {
        /* confirm(): 사용자에게 확인/취소 대화상자를 보여주고 boolean 반환
           확인 클릭: true, 취소 클릭: false */
        
        transactions = transactions.filter(transaction => transaction.id !== id);
        /* .filter(): 조건에 맞는 요소들만으로 새로운 배열 생성
           화살표 함수 (Arrow Function): (parameter) => expression
           transaction.id !== id: 거래 ID가 삭제하려는 ID와 다른 거래들만 남김 */
        
        saveTransactions();
        // 변경된 데이터를 LocalStorage에 저장
        
        updateDisplay();
        // 화면에 업데이트된 내용 반영
        
        showMessage('거래가 삭제되었습니다.', 'success');
        // 사용자에게 삭제 완료 메시지 표시
    }
}

/* ============================================
   잔액 계산 함수
   ============================================ */
function calculateBalance() {
    /* 모든 거래를 순회하며 수입과 지출을 계산 */
    
    currentBalance = transactions.reduce((balance, transaction) => {
        /* .reduce(): 배열의 모든 요소를 하나의 값으로 축약
           reduce(서학수함수, 초기값)
           서학수함수: (accumulator, currentValue) => newAccumulator
           - accumulator(여기서는 balance): 누적된 값
           - currentValue(여기서는 transaction): 현재 처리 중인 요소 */
        
        return transaction.type === 'income' 
            ? balance + transaction.amount    // 수입이면 더하기
            : balance - transaction.amount;   // 지출이면 빼기
        /* 삼항 연산자: 조건 ? 참일때_값 : 거짓일때_값
           if-else문의 간단한 형태 */
        
    }, 0);
    // 초기값 0에서 시작
}

/* ============================================
   화면 전체 업데이트 함수
   ============================================ */
function updateDisplay() {
    /* 데이터 변경 시 화면의 모든 부분을 업데이트 */
    
    calculateBalance();        // 1. 잔액 다시 계산
    updateBalance();           // 2. 화면에 잔액 표시 업데이트
    renderTransactions();      // 3. 거래 내역 리스트 재렌더링
    updateFilterCategories();  // 4. 필터 카테고리 옵션 업데이트
    
    /* 함수를 단계별로 나누어 코드를 모듈화하고 유지보수를 용이하게 함 */
}

/* ============================================
   잔액 표시 업데이트 함수
   ============================================ */
function updateBalance() {
    /* 계산된 잔액을 화면에 표시하고 색상 변경 */
    
    balanceElement.textContent = currentBalance.toLocaleString();
    /* .textContent: HTML 요소의 텍스트 내용을 설정/가져오기
       .toLocaleString(): 숫자를 지역에 맞는 형식으로 포맷팅 (예: 1,000,000) */
    
    // 잔액에 따른 색상 변경 (시각적 피드백)
    if (currentBalance > 0) {
        balanceElement.style.color = '#28a745';  // 양수: 녹색 (수익)
    } else if (currentBalance < 0) {
        balanceElement.style.color = '#dc3545';  // 음수: 빨간색 (손실)
    } else {
        balanceElement.style.color = '#fff';     // 0: 흰색 (중립)
    }
    /* .style.property: JavaScript에서 CSS 스타일을 직접 조작
       인라인 스타일로 적용되어 CSS보다 우선순위가 높음 */
}

// 거래 내역 렌더링
function renderTransactions() {
    const filteredTransactions = getFilteredTransactions();
    
    if (filteredTransactions.length === 0) {
        transactionList.innerHTML = `
            <div class="empty-state">
                <p>거래 내역이 없습니다.</p>
                <p>새로운 거래를 추가해보세요!</p>
            </div>
        `;
        return;
    }
    
    // 날짜 기준으로 내림차순 정렬
    const sortedTransactions = filteredTransactions.sort((a, b) => new Date(b.date) - new Date(a.date));
    
    const transactionsHTML = sortedTransactions.map(transaction => `
        <div class="transaction-item ${transaction.type}">
            <div class="transaction-info">
                <div class="transaction-description">${transaction.description}</div>
                <div class="transaction-category">${getCategoryName(transaction.category)}</div>
                <div class="transaction-date">${formatDate(transaction.date)}</div>
            </div>
            <div class="transaction-amount ${transaction.type}">
                ${transaction.type === 'income' ? '+' : '-'}${transaction.amount.toLocaleString()}원
            </div>
            <button class="delete-btn" onclick="deleteTransaction(${transaction.id})">삭제</button>
        </div>
    `).join('');
    
    transactionList.innerHTML = transactionsHTML;
}

// 필터링된 거래 내역 가져오기
function getFilteredTransactions() {
    return transactions.filter(transaction => {
        const typeFilter = filterType.value === 'all' || transaction.type === filterType.value;
        const categoryFilter = filterCategory.value === 'all' || transaction.category === filterCategory.value;
        return typeFilter && categoryFilter;
    });
}

// 구분에 따른 카테고리 필터링
function filterCategories() {
    const selectedType = typeSelect.value;
    const categoryOptions = categorySelect.querySelectorAll('option');
    
    categoryOptions.forEach(option => {
        if (option.value === '') {
            option.style.display = 'block';
        } else {
            const optionType = option.dataset.type;
            option.style.display = selectedType === '' || optionType === selectedType ? 'block' : 'none';
        }
    });
    
    // 현재 선택된 카테고리가 숨겨지면 초기화
    if (categorySelect.value && categorySelect.selectedOptions[0].style.display === 'none') {
        categorySelect.value = '';
    }
}

// 필터 카테고리 옵션 업데이트
function updateFilterCategories() {
    const categories = [...new Set(transactions.map(t => t.category))];
    const filterCategoryHTML = '<option value="all">모든 카테고리</option>' +
        categories.map(category => `<option value="${category}">${getCategoryName(category)}</option>`).join('');
    
    filterCategory.innerHTML = filterCategoryHTML;
}

// 거래 필터링
function filterTransactions() {
    renderTransactions();
}

// 카테고리 이름 가져오기
function getCategoryName(categoryValue) {
    const categoryNames = {
        'salary': '월급',
        'bonus': '보너스',
        'other-income': '기타수입',
        'food': '식비',
        'transport': '교통비',
        'shopping': '쇼핑',
        'entertainment': '유흥/오락',
        'utilities': '공과금',
        'other-expense': '기타지출'
    };
    
    return categoryNames[categoryValue] || categoryValue;
}

// 날짜 포맷팅
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('ko-KR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        weekday: 'short'
    });
}

// 폼 초기화
function resetForm() {
    transactionForm.reset();
    const today = new Date().toISOString().split('T')[0];
    dateInput.value = today;
    filterCategories(); // 카테고리 필터링 초기화
}

// 메시지 표시 (선택적 기능)
function showMessage(message, type = 'info') {
    // 간단한 알림 표시 - 나중에 더 예쁘게 개선 가능
    const messageDiv = document.createElement('div');
    messageDiv.textContent = message;
    messageDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#28a745' : '#17a2b8'};
        color: white;
        padding: 1rem;
        border-radius: 5px;
        z-index: 1000;
        box-shadow: 0 2px 4px rgba(0,0,0,0.2);
    `;
    
    document.body.appendChild(messageDiv);
    
    setTimeout(() => {
        document.body.removeChild(messageDiv);
    }, 3000);
}

/* ============================================
   데이터 저장 함수 (LocalStorage)
   ============================================ */
function saveTransactions() {
    /* LocalStorage: 브라우저에 데이터를 영구적으로 저장하는 Web API
       브라우저를 닫아도 데이터가 유지됨 */
    
    localStorage.setItem('expense-tracker-data', JSON.stringify(transactions));
    /* localStorage.setItem(key, value): 데이터 저장
       - key: 'expense-tracker-data' - 데이터를 식별할 키
       - value: JSON.stringify(transactions) - JavaScript 객체/배열을 JSON 문자열로 변환
       
       JSON.stringify(): JavaScript 값을 JSON 문자열로 변환
       LocalStorage는 문자열만 저장 가능하므로 변환 필요 */
}

/* ============================================
   데이터 불러오기 함수 (LocalStorage)
   ============================================ */
function loadTransactions() {
    /* 애플리케이션 시작 시 저장된 데이터를 불러온 */
    
    const saved = localStorage.getItem('expense-tracker-data');
    /* localStorage.getItem(key): 저장된 데이터 가져오기
       데이터가 없으면 null 반환 */
    
    if (saved) {
        /* saved가 존재하는지 확인 (점석 첫 사용이 아닌 경우) */
        transactions = JSON.parse(saved);
        /* JSON.parse(): JSON 문자열을 JavaScript 객체/배열로 변환
           stringify()의 역연산 */
    }
    // 데이터가 없으면 transactions 배열은 빈 상태로 유지
}

/* ============================================
   애플리케이션 시작점
   ============================================ */
document.addEventListener('DOMContentLoaded', init);
/* DOMContentLoaded 이벤트: HTML 문서의 로딩과 파싱이 완료된 후 발생
   (CSS, 이미지 등은 기다리지 않고 DOM만 준비되면 발생)
   
   init 함수를 여기서 호출하여 애플리케이션이 시작됨
   
   이는 일반적인 JavaScript 애플리케이션의 엔트리 포인트 패턴입니다:
   1. HTML 로드 대기
   2. DOM 준비 완료
   3. init() 함수 실행
   4. 애플리케이션 작동 시작 */

/* ============================================
   JavaScript 학습 핵심 개념 정리:
   
   1. 변수 선언: var, let, const
   2. 데이터 타입: string, number, boolean, object, array
   3. 함수: function declaration, arrow function
   4. 조건문: if, switch
   5. 반복문: for, while, forEach
   6. DOM 조작: getElementById, addEventListener, innerHTML
   7. 이벤트: 사용자 상호작용 처리
   8. 비동기: setTimeout, fetch, Promise
   9. 오류 처리: try-catch
   10. 모듈: import, export
   ============================================ */