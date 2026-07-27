import { useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import Header from '../components/Header';
import BrewList from '../components/BrewList';
import FilterDropdown from '../components/FilterDropdown';
import SortDropdown from '../components/SortDropdown';
import SearchBar from '../components/SearchBar';
import EditBrewModal from '../components/EditBrewModal';
import DeleteConfirmDialog from '../components/DeleteConfirmDialog';
import { useBrews } from '../hooks/useBrews';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { brewApi } from '../api/brewApi';

const HomePage = () => {
  const [brewMethod, setBrewMethod] = useState('All');
  const [sort, setSort] = useState('newest');
  const [search, setSearch] = useState('');

  const {
    brews,
    loading,
    error,
    refetch,
    replaceBrew,
    removeBrew,
  } = useBrews({ brewMethod, sort });

  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const visibleBrews = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return brews;
    return brews.filter((b) => b.coffeeName.toLowerCase().includes(q));
  }, [brews, search]);

  useDocumentTitle(`Brews: ${brews.length}`);

  const handleUpdate = async (payload) => {
    const updated = await toast.promise(
      brewApi.update(editing.id, payload),
      {
        loading: 'Updating brew…',
        success: 'Brew updated',
        error: (err) => err?.message || 'Failed to update brew',
      }
    );
    replaceBrew(updated);
    setEditing(null);
  };

  const handleDelete = async () => {
    setDeleteLoading(true);
    try {
      await brewApi.remove(deleting.id);
      removeBrew(deleting.id);
      toast.success('Brew deleted');
      setDeleting(null);
    } catch (err) {
      toast.error(err?.message || 'Failed to delete brew');
    } finally {
      setDeleteLoading(false);
    }
  };

  return (
    <>
      <Header
        title="Your brew journal"
        subtitle="Track every recipe, dial in ratios, and taste how small changes make a big difference."
        actions={
          <Link to="/new" className="btn-primary" data-testid="header-new-brew">
            <Plus size={16} />
            New Brew
          </Link>
        }
      />

      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center animate-fade-up">
        <SearchBar value={search} onChange={setSearch} />
        <div className="flex gap-2">
          <FilterDropdown value={brewMethod} onChange={setBrewMethod} />
          <SortDropdown value={sort} onChange={setSort} />
        </div>
      </div>

      <BrewList
        brews={visibleBrews}
        loading={loading}
        error={error}
        onEdit={setEditing}
        onDelete={setDeleting}
        onRetry={refetch}
      />

      <EditBrewModal
        open={!!editing}
        brew={editing}
        onClose={() => setEditing(null)}
        onSubmit={handleUpdate}
      />

      <DeleteConfirmDialog
        open={!!deleting}
        brew={deleting}
        onCancel={() => setDeleting(null)}
        onConfirm={handleDelete}
        loading={deleteLoading}
      />
    </>
  );
};

export default HomePage;
