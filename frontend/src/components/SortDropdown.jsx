import { ChevronDown } from 'lucide-react';

const SortDropdown = ({ value, onChange }) => (
  <label className="relative block" data-testid="sort-dropdown">
    <span className="sr-only">Sort brews</span>
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="appearance-none w-full sm:w-44 rounded-xl border border-latte bg-white px-4 py-2.5 pr-10 text-sm font-medium text-espresso shadow-sm focus:border-caramel focus:outline-none focus:ring-2 focus:ring-caramel/30 transition-colors"
      data-testid="sort-select"
    >
      <option value="newest">Newest first</option>
      <option value="oldest">Oldest first</option>
    </select>
    <ChevronDown
      size={16}
      className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-espresso/60"
    />
  </label>
);

export default SortDropdown;
