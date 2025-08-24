import { categoryNames } from '../utils/constants';

function FilterControls({ filters, transactions, onFiltersChange }) {

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    onFiltersChange({
      ...filters,
      [name]: value
    });
  };

  // 사용된 카테고리 목록 생성
  const usedCategories = [...new Set(transactions.map(t => t.category))];

  return (
    <div className="mb-6">
      <div className="flex gap-4 flex-wrap">
        <div className="flex-1 min-w-[150px]">
          <select
            name="type"
            value={filters.type}
            onChange={handleFilterChange}
            className="w-full px-3 py-2 border-2 border-gray-300 rounded-md focus:outline-hidden focus:border-indigo-500 transition-colors text-base"
          >
            <option value="all">전체</option>
            <option value="income">수입만</option>
            <option value="expense">지출만</option>
          </select>
        </div>
        
        <div className="flex-1 min-w-[150px]">
          <select
            name="category"
            value={filters.category}
            onChange={handleFilterChange}
            className="w-full px-3 py-2 border-2 border-gray-300 rounded-md focus:outline-hidden focus:border-indigo-500 transition-colors text-base"
          >
            <option value="all">모든 카테고리</option>
            {usedCategories.map(category => (
              <option key={category} value={category}>
                {categoryNames[category] || category}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}

export default FilterControls;