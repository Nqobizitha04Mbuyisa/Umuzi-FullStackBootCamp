import { useEffect } from 'react';
import { AlertTriangle } from 'lucide-react';

const DeleteConfirmDialog = ({ open, brew, onCancel, onConfirm, loading }) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && onCancel();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onCancel]);

  if (!open || !brew) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="alertdialog"
      aria-modal="true"
      data-testid="delete-confirm-dialog"
    >
      <div
        className="absolute inset-0 bg-espresso/50 backdrop-blur-sm"
        onClick={onCancel}
      />
      <div className="relative z-10 w-full max-w-md card p-6 animate-fade-up">
        <div className="flex items-start gap-3">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-danger/10 text-danger">
            <AlertTriangle size={20} />
          </span>
          <div>
            <h3 className="font-display text-lg font-semibold text-espresso">
              Delete this brew?
            </h3>
            <p className="mt-1 text-sm text-espresso/70">
              You’re about to permanently delete{' '}
              <span className="font-medium text-espresso">
                “{brew.coffeeName}”
              </span>
              . This action cannot be undone.
            </p>
          </div>
        </div>
        <div className="mt-6 flex justify-end gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="btn-secondary"
            data-testid="delete-cancel"
            disabled={loading}
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="btn-danger"
            data-testid="delete-confirm"
            disabled={loading}
          >
            {loading ? 'Deleting…' : 'Delete brew'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmDialog;
