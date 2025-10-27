import { Link } from 'react-router-dom';
import { useState } from 'react';

function Button({ children, disabled, to, type, onClick }) {
  // Hover and focus states handled with useState since inline CSS can't use :hover directly
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  // Shared base style
  const baseStyle = {
    display: 'inline-block',
    fontSize: '0.875rem',
    borderRadius: '9999px',
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    color: '#1c1917',
    transition: 'all 0.3s ease',
    outline: 'none',
    cursor: disabled ? 'not-allowed' : 'pointer',
  };

  // Define different types of buttons
  const typeStyles = {
    primary: {
      ...baseStyle,
      backgroundColor: isHovered || isFocused ? '#bd3680ff' : '#f9a8d4',
      color: isHovered || isFocused ? 'white' : 'black',
      padding: '0.75rem 1rem',
    },
    small: {
      ...baseStyle,
      backgroundColor: isHovered || isFocused ? '#bd3680ff' : '#f9a8d4',
      color: isHovered || isFocused ? 'white' : 'black',
      padding: '0.5rem 1rem',
      fontSize: '0.75rem',
    },
    round: {
      ...baseStyle,
      backgroundColor: isHovered || isFocused ? '#bd3680ff' : '#f9a8d4',
      color: isHovered || isFocused ? 'white' : 'black',
      padding: '0.25rem 0.625rem',
      fontSize: '0.875rem',
    },
    secondary: {
      ...baseStyle,
      border: '2px solid #d6d3d1',
      color: isHovered || isFocused ? '#1c1917' : '#a8a29e',
      backgroundColor: isHovered || isFocused ? '#d6d3d1' : 'transparent',
      padding: '0.625rem 1rem',
    },
  };

  const selectedStyle = typeStyles[type] || typeStyles.primary;

  const sharedEvents = {
    onMouseEnter: () => setIsHovered(true),
    onMouseLeave: () => setIsHovered(false),
    onFocus: () => setIsFocused(true),
    onBlur: () => setIsFocused(false),
  };

  // If it's a Link button
  if (to)
    return (
      <Link to={to} style={selectedStyle} {...sharedEvents}>
        {children}
      </Link>
    );

  // If it's a button with click handler
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={selectedStyle}
      {...sharedEvents}
    >
      {children}
    </button>
  );
}

export default Button;
