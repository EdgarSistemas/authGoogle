import { signOut } from 'firebase/auth';
import { useDispatch, useSelector } from 'react-redux';
import { auth } from '../firebase/config';
import { logout } from '../store/slices/authSlice';

const Home = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      dispatch(logout());
    } catch (error) {
      console.error('Error al cerrar sesión:', error);
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Bienvenido a Home</h1>
      {user && (
        <div>
          <img 
            src={user.photoURL} 
            alt="Profile" 
            style={{ width: '50px', borderRadius: '50%' }}
          />
          <p>Hola, {user.displayName}!</p>
          <p>Email: {user.email}</p>
        </div>
      )}
      <button 
        onClick={handleLogout}
        style={{
          padding: '10px 20px',
          backgroundColor: '#ff4444',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer',
          marginTop: '20px'
        }}
      >
        Cerrar Sesión
      </button>
    </div>
  );
};

export default Home;