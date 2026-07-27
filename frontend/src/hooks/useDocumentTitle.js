import { useEffect } from 'react';

/**
 * Sets `document.title` to the given value while the component is mounted.
 */
export const useDocumentTitle = (title) => {
  useEffect(() => {
    if (!title) return;
    const previous = document.title;
    document.title = title;
    return () => {
      document.title = previous;
    };
  }, [title]);
};
