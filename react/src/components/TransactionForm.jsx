import { useState, useEffect } from 'react';
import { categories } from '../utils/constants';

function TransactionForm({ onAddTransaction }) {
  const [formData, setFormData] = useState({
    description: '',
    amount: '',
    type: '',
    category: '',
    date: ''
  });


  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    setFormData(prev => ({ ...prev, date: today }));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
      // 타입이 변경되면 카테고리 초기화
      ...(name === 'type' && { category: '' })
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    onAddTransaction({
      ...formData,
      amount: parseFloat(formData.amount)
    });

    // 폼 초기화 (날짜 제외)
    setFormData(prev => ({
      description: '',
      amount: '',
      type: '',
      category: '',
      date: prev.date
    }));
  };

  const validateForm = () => {
    const { description, amount, type, category, date } = formData;
    
    if (!description.trim()) {
      alert('내용을 입력해주세요.');
      return false;
    }
    if (!amount || isNaN(amount) || parseFloat(amount) <= 0) {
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
  };

  const availableCategories = formData.type ? categories[formData.type] : [];

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2 text-gray-600">내용</label>
          <input
            type="text"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="예: 점심식사, 월급"
            className="w-full px-3 py-3 border-2 border-gray-300 rounded-md focus:outline-hidden focus:border-indigo-500 transition-colors text-base"
            required
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2 text-gray-600">금액</label>
          <input
            type="number"
            name="amount"
            value={formData.amount}
            onChange={handleChange}
            placeholder="금액을 입력하세요"
            className="w-full px-3 py-3 border-2 border-gray-300 rounded-md focus:outline-hidden focus:border-indigo-500 transition-colors text-base"
            required
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2 text-gray-600">구분</label>
          <select
            name="type"
            value={formData.type}
            onChange={handleChange}
            className="w-full px-3 py-3 border-2 border-gray-300 rounded-md focus:outline-hidden focus:border-indigo-500 transition-colors text-base"
            required
          >
            <option value="">선택하세요</option>
            <option value="income">수입</option>
            <option value="expense">지출</option>
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2 text-gray-600">카테고리</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="w-full px-3 py-3 border-2 border-gray-300 rounded-md focus:outline-hidden focus:border-indigo-500 transition-colors text-base"
            required
          >
            <option value="">선택하세요</option>
            {availableCategories.map(cat => (
              <option key={cat.value} value={cat.value}>
                {cat.label}
              </option>
            ))}
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2 text-gray-600">날짜</label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className="w-full px-3 py-3 border-2 border-gray-300 rounded-md focus:outline-hidden focus:border-indigo-500 transition-colors text-base"
            required
          />
        </div>
      </div>
      
      <button
        type="submit"
        className="w-full bg-linear-to-r from-indigo-500 to-purple-600 text-white py-3 px-8 rounded-md hover:-translate-y-0.5 hover:shadow-lg focus:outline-hidden transition-all duration-200 text-base font-medium"
      >
        추가하기
      </button>
    </form>
  );
}

export default TransactionForm;