import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';

function LinkButton({ children, to }) {
  const navigate = useNavigate();
  const [hover, setHover] = useState(false);

  const style = {
    fontSize: '0.875rem',
    color: hover ? '#2563eb' : '#3b82f6',
    textDecoration: hover ? 'underline' : 'none',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: 0,
    fontFamily: 'inherit',
  };

  if (to === '-1')
    return (
      <button
        style={style}
        onClick={() => navigate(-1)}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        {children}
      </button>
    );

  return (
    <Link
      to={to}
      style={style}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      {children}
    </Link>
  );
}

export default LinkButton;
