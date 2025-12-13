import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

// Simple guard: checks if a token exists; if not, redirects to /login and preserves the intended path.
export function RequireAuth({ children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('primus_token');
    if (!token) {
      navigate('/login', { replace: true, state: { from: location.pathname } });
      return;
    }
    setAllowed(true);
  }, [location.pathname, navigate]);

  if (!allowed) return null;
  return children;
}
