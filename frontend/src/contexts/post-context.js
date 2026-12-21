import { createContext, useContext } from 'react';

export const PostContext = createContext(null);

export function usePosts() {
  const context = useContext(PostContext);
  if (!context) {
    throw new Error('usePosts must be used within PostProvider');
  }
  return context;
}
