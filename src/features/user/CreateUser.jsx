import { useState } from 'react';
import Button from '../../ui/Button';
import { useDispatch } from 'react-redux';
import { updateName } from './userSlice';
import { useNavigate } from 'react-router-dom';

function CreateUser() {
  const [username, setUsername] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();

    if (!username) return;
    dispatch(updateName(username));
    navigate('/menu');
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '45vh',
        padding: '1rem',
      }}
    >
      <p
        style={{
          color: 'black',
          fontSize: '25px',
          padding: '0.5rem',
          marginTop: '0.1rem',
        }}
      >
        👋 Welcome! Please start by telling us your name:
      </p>

      <input
        type="text"
        placeholder="Your full name"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        style={{
          display: 'block',
          padding: '0.5rem 0.75rem',
          border: '1px solid #e6e6e6',
          borderRadius: '2rem',
          marginBottom: '2rem',
          marginTop: '2rem',
          width: '16rem',
          boxSizing: 'border-box',
          textAlign: 'center',
        }}
      />

      {username !== '' && (
        <div>
          <Button type="primary">Start ordering</Button>
        </div>
      )}
    </form>
  );
}

export default CreateUser;
