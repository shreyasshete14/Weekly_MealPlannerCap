import { AppBar, Toolbar, Typography, Avatar } from "@mui/material";

import { useAuth } from '../contexts/AuthContext';

const HeaderUserPreference = ({ onBack, showBack }) => {
  const { user } = useAuth();

  return (
    <header style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '1rem',
      backgroundColor: '#fff',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    }}>
      {showBack && <button onClick={onBack}>Back</button>}
      <div style={{ flexGrow: 1 }}></div>
      {user && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <span>Welcome, {user.username || user.email}</span>
          <Avatar sx={{ bgcolor: 'primary.main' }}>
            {user.username?.charAt(0) || user.email?.charAt(0)}
          </Avatar>
        </div>
      )}
    </header>
  );
};

export default HeaderUserPreference;
