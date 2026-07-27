import { useEffect, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { Save, Loader2 } from 'lucide-react';
import { BREW_METHODS, GRIND_SIZES } from '../utils/brewHelpers';

const NOTES_MAX = 1000;

const defaultValues = {
  coffeeName: '',
  brewMethod: 'V60',
  coffeeGrams: '',
  waterMl: '',
  brewTime: '',
  grindSize: 'Medium',
  rating: 5,
  notes: '',
};

/**
 * Shared brew form used for both create and edit flows.
 * Numeric fields are parsed to Number before submit so backend validation
 * receives proper JSON numeric types.
 */
const BrewForm = ({
  initialValues,
  onSubmit,
  submitLabel = 'Save brew',
  submittingLabel = 'Saving…',
  onCancel,
}) => {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues: initialValues || defaultValues });

  useEffect(() => {
    reset(initialValues || defaultValues);
  }, [initialValues, reset]);

  const notesValue = watch('notes') || '';

  const submit = async (values) => {
    const payload = {
      coffeeName: values.coffeeName.trim(),
      brewMethod: values.brewMethod,
      coffeeGrams: Number(values.coffeeGrams),
      waterMl: Number(values.waterMl),
      brewTime: Number(values.brewTime),
      grindSize: values.grindSize,
      rating: Number(values.rating),
      notes: values.notes?.trim() || null,
    };

    try {
      await onSubmit(payload);
    } catch (err) {
      if (err?.fieldErrors) {
        Object.entries(err.fieldErrors).forEach(([field, message]) =>
          setError(field, { type: 'server', message })
        );
      }
      throw err;
    }
  };

  const ratingOptions = useMemo(() => [1, 2, 3, 4, 5], []);

  return (
    <form
      onSubmit={handleSubmit(submit)}
      className="card p-6 sm:p-8 animate-fade-up"
      data-testid="brew-form"
      noValidate
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="coffeeName" className="field-label">
            Coffee name
          </label>
          <input
            id="coffeeName"
            type="text"
            placeholder="e.g. Ethiopia Yirgacheffe"
            className="field-input"
            data-testid="input-coffee-name"
            {...register('coffeeName', {
              required: 'Coffee name is required',
              maxLength: { value: 120, message: 'Max 120 characters' },
            })}
          />
          {errors.coffeeName && (
            <p className="field-error" data-testid="error-coffee-name">
              {errors.coffeeName.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="brewMethod" className="field-label">
            Brew method
          </label>
          <select
            id="brewMethod"
            className="field-input"
            data-testid="input-brew-method"
            {...register('brewMethod', { required: 'Brew method is required' })}
          >
            {BREW_METHODS.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
          {errors.brewMethod && (
            <p className="field-error">{errors.brewMethod.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="grindSize" className="field-label">
            Grind size
          </label>
          <select
            id="grindSize"
            className="field-input"
            data-testid="input-grind-size"
            {...register('grindSize', { required: 'Grind size is required' })}
          >
            {GRIND_SIZES.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
          {errors.grindSize && (
            <p className="field-error">{errors.grindSize.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="coffeeGrams" className="field-label">
            Coffee (grams)
          </label>
          <input
            id="coffeeGrams"
            type="number"
            step="0.1"
            min="0"
            placeholder="18.0"
            className="field-input"
            data-testid="input-coffee-grams"
            {...register('coffeeGrams', {
              required: 'Coffee grams is required',
              valueAsNumber: true,
              validate: (v) =>
                (typeof v === 'number' && v > 0) || 'Must be a positive number',
            })}
          />
          {errors.coffeeGrams && (
            <p className="field-error" data-testid="error-coffee-grams">
              {errors.coffeeGrams.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="waterMl" className="field-label">
            Water (ml)
          </label>
          <input
            id="waterMl"
            type="number"
            step="1"
            min="0"
            placeholder="300"
            className="field-input"
            data-testid="input-water-ml"
            {...register('waterMl', {
              required: 'Water is required',
              valueAsNumber: true,
              validate: (v) =>
                (typeof v === 'number' && v > 0) || 'Must be a positive number',
            })}
          />
          {errors.waterMl && (
            <p className="field-error">{errors.waterMl.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="brewTime" className="field-label">
            Brew time (seconds)
          </label>
          <input
            id="brewTime"
            type="number"
            step="1"
            min="0"
            placeholder="210"
            className="field-input"
            data-testid="input-brew-time"
            {...register('brewTime', {
              required: 'Brew time is required',
              valueAsNumber: true,
              validate: (v) =>
                (Number.isInteger(v) && v > 0) ||
                'Must be a positive whole number',
            })}
          />
          {errors.brewTime && (
            <p className="field-error">{errors.brewTime.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="rating" className="field-label">
            Rating
          </label>
          <select
            id="rating"
            className="field-input"
            data-testid="input-rating"
            {...register('rating', {
              required: 'Rating is required',
              valueAsNumber: true,
              min: { value: 1, message: 'Rating must be 1–5' },
              max: { value: 5, message: 'Rating must be 1–5' },
            })}
          >
            {ratingOptions.map((r) => (
              <option key={r} value={r}>
                {r} / 5
              </option>
            ))}
          </select>
          {errors.rating && (
            <p className="field-error">{errors.rating.message}</p>
          )}
        </div>

        <div className="sm:col-span-2">
          <div className="flex items-center justify-between">
            <label htmlFor="notes" className="field-label mb-0">
              Notes
            </label>
            <span
              className={`text-xs ${
                notesValue.length > NOTES_MAX
                  ? 'text-danger'
                  : 'text-espresso/50'
              }`}
              data-testid="notes-counter"
            >
              {notesValue.length}/{NOTES_MAX}
            </span>
          </div>
          <textarea
            id="notes"
            placeholder="Tasting notes, adjustments, next-time ideas…"
            className="field-textarea mt-1.5"
            data-testid="input-notes"
            {...register('notes', {
              maxLength: { value: NOTES_MAX, message: `Max ${NOTES_MAX} characters` },
            })}
          />
          {errors.notes && (
            <p className="field-error">{errors.notes.message}</p>
          )}
        </div>
      </div>

      <div className="mt-7 flex flex-col-reverse sm:flex-row sm:justify-end gap-2">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="btn-secondary"
            data-testid="brew-form-cancel"
            disabled={isSubmitting}
          >
            Cancel
          </button>
        )}
        <button
          type="submit"
          className="btn-primary"
          data-testid="brew-form-submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              {submittingLabel}
            </>
          ) : (
            <>
              <Save size={16} />
              {submitLabel}
            </>
          )}
        </button>
      </div>
    </form>
  );
};

export default BrewForm;
