import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Only scroll to top when pathname changes (page navigation)
    window.scrollTo({
      top: 0,
      behavior: 'instant' // This ensures an immediate jump to top without smooth scrolling
    });
  }, [pathname]); // This effect only runs when the pathname (route) changes

  return null;
}

export default ScrollToTop; 