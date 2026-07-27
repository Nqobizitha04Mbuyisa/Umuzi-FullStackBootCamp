import { Search } from 'lucide-react';

const SearchBar = ({ value, onChange }) => (
  <div className="relative flex-1" data-testid="search-bar">
    <Search
      size={16}
      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-espresso/50"
    />
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Search by coffee name…"
      className="w-full rounded-xl border border-latte bg-white pl-10 pr-4 py-2.5 text-sm text-espresso placeholder:text-espresso/40 shadow-sm focus:border-caramel focus:outline-none focus:ring-2 focus:ring-caramel/30 transition-colors"
      data-testid="search-input"
    />
  </div>
);

export default SearchBar;
