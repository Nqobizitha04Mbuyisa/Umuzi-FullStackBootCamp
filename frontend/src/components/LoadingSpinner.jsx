import { Loader2 } from 'lucide-react';

const LoadingSpinner = ({ label = 'Loading…' }) => (
  <div
    className="flex items-center justify-center gap-2 py-10 text-espresso/70"
    data-testid="loading-spinner"
  >
    <Loader2 className="animate-spin text-caramel" size={20} />
    <span className="text-sm font-medium">{label}</span>
  </div>
);

export default LoadingSpinner;
