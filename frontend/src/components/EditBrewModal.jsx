import { useEffect } from 'react';
import { X } from 'lucide-react';
import BrewForm from './BrewForm';

const EditBrewModal = ({ open, brew, onClose, onSubmit }) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open || !brew) return null;

  const initial = {
    coffeeName: brew.coffeeName ?? '',
    brewMethod: brew.brewMethod ?? 'V60',
    coffeeGrams: brew.coffeeGrams ?? '',
    waterMl: brew.waterMl ?? '',
    brewTime: brew.brewTime ?? '',
    grindSize: brew.grindSize ?? 'Medium',
    rating: brew.rating ?? 5,
    notes: brew.notes ?? '',
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      data-testid="edit-brew-modal"
    >
      <div
        className="absolute inset-0 bg-espresso/50 backdrop-blur-sm animate-fade-up"
        onClick={onClose}
      />
      <div className="relative z-10 w-full max-w-2xl animate-fade-up">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display text-xl font-semibold text-cream drop-shadow">
            Edit brew
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="grid h-9 w-9 place-items-center rounded-full bg-cream text-espresso hover:bg-latte transition-colors"
            data-testid="edit-brew-close"
            aria-label="Close"
          >
            <X size={16} />
          </button>
        </div>
        <BrewForm
          initialValues={initial}
          onSubmit={onSubmit}
          submitLabel="Save changes"
          submittingLabel="Saving…"
          onCancel={onClose}
        />
      </div>
    </div>
  );
};

export default EditBrewModal;
