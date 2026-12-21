import { AuthProvider } from './contexts/AuthContext';
import { PostProvider } from './contexts/PostContext';
import AuthView from './components/AuthView';
import AppView from './components/AppView';
import { useAuth } from './contexts/auth-context';

function AppContent() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="spinner"></div>
        <p>Loading...</p>
      </div>
    );
  }

  return user ? <AppView /> : <AuthView />;
}

function App() {
  return (
    <AuthProvider>
      <PostProvider>
        <AppContent />
      </PostProvider>
    </AuthProvider>
  );
}

export default App;
