import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { ArrowLeft } from 'lucide-react';
import Header from '../components/Header';
import BrewForm from '../components/BrewForm';
import { brewApi } from '../api/brewApi';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const NewBrewPage = () => {
  const navigate = useNavigate();
  useDocumentTitle('New Brew • BrewLog');

  const handleSubmit = async (payload) => {
    await toast.promise(brewApi.create(payload), {
      loading: 'Saving brew…',
      success: 'Brew added',
      error: (err) => err?.message || 'Failed to save brew',
    });
    navigate('/');
  };

  return (
    <>
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="btn-ghost mb-4 -ml-2 text-sm"
        data-testid="new-brew-back"
      >
        <ArrowLeft size={14} />
        Back
      </button>

      <Header
        title="Log a new brew"
        subtitle="Capture the recipe while it’s fresh — you’ll thank yourself the next time you brew."
      />

      <BrewForm
        onSubmit={handleSubmit}
        submitLabel="Save brew"
        submittingLabel="Saving…"
        onCancel={() => navigate('/')}
      />
    </>
  );
};

export default NewBrewPage;
