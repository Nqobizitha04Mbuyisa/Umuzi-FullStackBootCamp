import { ChevronDown } from 'lucide-react';
import { BREW_METHODS } from '../utils/brewHelpers';

const FilterDropdown = ({ value, onChange }) => {
  return (
    <label className="relative block" data-testid="filter-dropdown">
      <span className="sr-only">Filter by brew method</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="appearance-none w-full sm:w-56 rounded-xl border border-latte bg-white px-4 py-2.5 pr-10 text-sm font-medium text-espresso shadow-sm focus:border-caramel focus:outline-none focus:ring-2 focus:ring-caramel/30 transition-colors"
        data-testid="filter-select"
      >
        <option value="All">All methods</option>
        {BREW_METHODS.map((m) => (
          <option key={m} value={m}>
            {m}
          </option>
        ))}
      </select>
      <ChevronDown
        size={16}
        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-espresso/60"
      />
    </label>
  );
};

export default FilterDropdown;
