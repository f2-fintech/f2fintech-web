import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollToTop = () => {
    const { pathname, hash, state } = useLocation();

    useEffect(() => {
        if (!hash && !window.location.hash && !state?.preserveScroll && !state?.scrollToId) {
            window.scrollTo(0, 0);
        }
    }, [pathname, hash]);

    return null;
};

export default ScrollToTop;
