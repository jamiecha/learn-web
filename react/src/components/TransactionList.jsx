import { categoryNames } from '../utils/constants';

function TransactionList({ transactions, onDeleteTransaction }) {

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ko-KR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      weekday: 'short'
    });
  };

  if (transactions.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-600 text-lg mb-2">거래 내역이 없습니다.</div>
        <div className="text-gray-500">새로운 거래를 추가해보세요!</div>
      </div>
    );
  }

  // 날짜 기준 내림차순 정렬
  const sortedTransactions = [...transactions].sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <div className="space-y-2 min-h-[200px]">
      {sortedTransactions.map(transaction => (
        <div 
          key={transaction.id}
          className={`flex items-center justify-between p-4 border rounded-md hover:bg-gray-50 transition-colors ${
            transaction.type === 'income' ? 'border-l-4 border-l-green-500' : 'border-l-4 border-l-red-500'
          } border-gray-200`}
        >
          <div className="flex-1">
            <div className="mb-1">
              <h4 className="font-semibold text-gray-800">{transaction.description}</h4>
            </div>
            <div className="flex items-center text-sm text-gray-600 space-x-4">
              <span>{categoryNames[transaction.category] || transaction.category}</span>
              <span>{formatDate(transaction.date)}</span>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <span className={`text-lg font-bold ${
              transaction.type === 'income' ? 'text-green-600' : 'text-red-600'
            }`}>
              {transaction.type === 'income' ? '+' : '-'}
              {transaction.amount.toLocaleString()}원
            </span>
            <button
              onClick={() => onDeleteTransaction(transaction.id)}
              className="bg-red-500 text-white px-2 py-1 rounded-sm text-sm hover:bg-red-600 focus:outline-hidden transition-colors"
            >
              삭제
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default TransactionList;