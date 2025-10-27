import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function SearchOrder() {
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);
  const [isWide, setIsWide] = useState(
    typeof window !== 'undefined' &&
      window.matchMedia('(min-width:640px)').matches
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(min-width:640px)');
    const handler = (e) => setIsWide(e.matches);
    mq.addEventListener?.('change', handler);
    // fallback for older browsers
    mq.addListener?.(handler);
    return () => {
      mq.removeEventListener?.('change', handler);
      mq.removeListener?.(handler);
    };
  }, []);

  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    debugger;
    if (!query) return;
    navigate(`/order/${query}`);
    setQuery('');
  }

  const width = isWide ? (focused ? '288px' : '256px') : '112px';

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Search order #"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          width,
          transition: 'width 300ms ease, box-shadow 300ms ease',
          borderRadius: '9999px',
          backgroundColor: '#FCE7F3',
          padding: '0.5rem 1rem',
          fontSize: '0.875rem',
          outline: 'none',
          border: '1px solid transparent',
          boxShadow: focused ? '0 0 0 6px rgba(245,158,11,0.12)' : 'none',
          color: '#111827',
        }}
      />
    </form>
  );
}

export default SearchOrder;
