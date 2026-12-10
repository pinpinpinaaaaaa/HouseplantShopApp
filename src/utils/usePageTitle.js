import { useEffect } from 'react';

const usePageTitle = (title) => {
  useEffect(() => {
    document.title = title ? `${title} | Paradise Nursery` : 'Paradise Nursery';
  }, [title]);
};

export default usePageTitle;
