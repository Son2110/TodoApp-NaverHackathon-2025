import { useState } from 'react';
import { addSampleTasks } from '../utils/sampleTasks';
import Button from '../components/Button';
import { useNotification } from '../context/NotificationContext';

export const SampleDataLoader = () => {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { showNotification } = useNotification();

  const handleLoadSampleData = async () => {
    try {
      setLoading(true);
      setError(null);
      setSuccess(false);
      
      await addSampleTasks();
      
      showNotification('Sample tasks loaded successfully!', 'success');
      setSuccess(true);
      setTimeout(() => {
        window.location.reload(); // Reload the page to refresh data
      }, 1500);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred';
      setError(errorMessage);
      showNotification(`Error loading sample tasks: ${errorMessage}`, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 mb-4 border border-gray-300 rounded-lg bg-gray-50">
      <h3 className="mb-2 text-lg font-semibold">Sample Data</h3>
      <p className="mb-4 text-sm text-gray-600">
        Load 30 sample tasks to test all features of the application.
        This will replace all existing tasks.
      </p>
      
      <Button 
        onClick={handleLoadSampleData}
        disabled={loading}
        variant="primary"
        size="sm"
      >
        {loading ? 'Loading...' : 'Load Sample Tasks'}
      </Button>
      
      {success && (
        <p className="mt-2 text-sm text-green-600">
          Sample tasks loaded successfully! Refreshing page...
        </p>
      )}
      
      {error && (
        <p className="mt-2 text-sm text-red-600">
          Error: {error}
        </p>
      )}
    </div>
  );
};