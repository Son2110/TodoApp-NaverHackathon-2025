
import { Routes, Route, BrowserRouter } from 'react-router-dom';
import Navigation from './components/Navigation';
import ListView from './pages/ListView';
import CalendarView from './pages/CalendarView';
import AnalyticsView from './pages/AnalyticsView';
import FloatingActionButton from './components/FloatingActionButton';
import NotificationContainer from './components/NotificationContainer';
import { useEffect } from 'react';
import { useTaskStore } from './store/taskStore';
import { TaskProvider } from './context/TaskContext';
import { NotificationProvider, useNotification } from './context/NotificationContext';

// Extracted to a separate component to use the notification context
const SampleDataButton = () => {
  const { showNotification } = useNotification();
  
  return (
    <button 
      onClick={() => {
        if (window.confirm('Load 30 sample tasks? This will replace all existing tasks.')) {
          // Use dynamic import to avoid including the sample data in the main bundle
          import('./utils/sampleTasks').then(module => {
            module.addSampleTasks().then(() => {
              showNotification('Sample tasks loaded successfully! Refreshing page...', 'success');
              setTimeout(() => window.location.reload(), 1000);
            });
          });
        }
      }}
      className="text-blue-500 hover:text-blue-700 underline text-xs"
    >
      Load Sample Data
    </button>
  );
};

function App() {
  const { fetchTasks } = useTaskStore();
  
  // Load tasks when app starts
  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  return (
    <BrowserRouter>
      <NotificationProvider>
        <TaskProvider>
          <div className="min-h-screen bg-gray-50">
            <Navigation />
            
            <main className="py-4">
              <Routes>
                <Route path="/" element={<ListView />} />
                <Route path="/calendar" element={<CalendarView />} />
                <Route path="/analytics" element={<AnalyticsView />} />
              </Routes>
            </main>
            
            <footer className="bg-white py-4 border-t">
              <div className="container mx-auto px-4 text-center text-sm text-gray-500">
                <p className="mb-2">© 2025 StudyTime - NAVER Vietnam AI Hackathon Project</p>
                <SampleDataButton />
              </div>
            </footer>
            
            <FloatingActionButton />
            <NotificationContainer />
          </div>
        </TaskProvider>
      </NotificationProvider>
    </BrowserRouter>
  );
}

export default App;