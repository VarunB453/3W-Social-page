import { useEffect } from 'react';
import Header from './Header';
import Compose from './Compose';
import Feed from './Feed';
import BottomNav from './BottomNav';
import { usePosts } from '../contexts/post-context';
import './AppView.css';

function AppView() {
  const { loadPosts } = usePosts();

  useEffect(() => {
    loadPosts(1);
  }, [loadPosts]);

  return (
    <div className="app-view">
      <Header />
      <div className="app-content">
        <Compose />
        <Feed />
      </div>
      <BottomNav />
    </div>
  );
}

export default AppView;
