// Balance 컴포넌트 - 현재 잔액을 표시하는 컴포넌트
// props로 balance(잔액) 값을 받아옵니다
function Balance({ balance }) {
  // 잔액에 따른 텍스트 색상을 결정하는 함수
  const getBalanceColor = () => {
    if (balance > 0) return 'text-white';    // 플러스일 때 흰색 (현재는 모두 동일)
    if (balance < 0) return 'text-white';    // 마이너스일 때 흰색
    return 'text-white';                     // 0일 때 흰색
    // 참고: 원래는 플러스는 녹색, 마이너스는 빨간색 등으로 구분할 수 있습니다
  };

  return (
    // 반투명한 흰색 배경의 카드 형태로 잔액 표시
    <div className="bg-white bg-opacity-10 rounded-lg p-4 backdrop-blur-sm">
      {/* 
        Tailwind CSS 클래스 설명:
        - bg-white: 흰색 배경
        - bg-opacity-10: 배경 투명도 10% (매우 투명)
        - rounded-lg: 모서리 둥글게
        - p-4: 전체 패딩 16px
        - backdrop-blur-sm: 배경 블러 효과
      */}
      <h2 className="text-lg font-medium mb-2">
        현재 잔액: 
        <span className={`text-2xl font-bold ${getBalanceColor()}`}>
          {/* 
            balance.toLocaleString(): 숫자를 현지 형식으로 변환
            예: 1000000 → "1,000,000" (천 단위 콤마)
          */}
          {balance.toLocaleString()}원
        </span>
      </h2>
    </div>
  );
}

// Balance 컴포넌트를 다른 파일에서 사용할 수 있도록 내보내기
export default Balance;