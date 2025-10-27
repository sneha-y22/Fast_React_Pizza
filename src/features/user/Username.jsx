import { useSelector } from 'react-redux';
import { useState, useEffect } from 'react';

function Username() {
  const username = useSelector((state) => state.user.username);

  const [isWide, setIsWide] = useState(
    typeof window !== 'undefined' &&
      window.matchMedia('(min-width:768px)').matches
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(min-width:768px)');
    const handler = (e) => setIsWide(e.matches);
    mq.addEventListener?.('change', handler);
    mq.addListener?.(handler);
    return () => {
      mq.removeEventListener?.('change', handler);
      mq.removeListener?.(handler);
    };
  }, []);

  if (!username) return null;
  if (!isWide) return null;

  return (
    <div
      style={{
        display: 'block',
        fontSize: '0.95rem',
        fontWeight: 600,
        margin: 0,
        color: 'white',
      }}
    >
      {username}
    </div>
  );
}

export default Username;
