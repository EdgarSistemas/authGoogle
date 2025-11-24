import { signInWithPopup } from 'firebase/auth';
import { useDispatch } from 'react-redux';
import { auth, googleProvider } from '../firebase/config';
import { setUser, setLoading } from '../store/slices/authSlice';

const Login = () => {
  const dispatch = useDispatch();

  const handleGoogleLogin = async () => {
    try {
      dispatch(setLoading(true));
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      
      dispatch(setUser({
        uid: user.uid,
        email: user.email,
        displayName: user.displayName,
        photoURL: user.photoURL
      }));
    } catch (error) {
      console.error('Error en login:', error);
      dispatch(setLoading(false));
    }
  };

  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center',
      height: '100vh' 
    }}>
      <h1>Iniciar Sesión</h1>
      <button 
        onClick={handleGoogleLogin}
        style={{
          padding: '10px 20px',
          fontSize: '16px',
          backgroundColor: '#4285f4',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer'
        }}
      >
        Iniciar sesión con Google
      </button>
    </div>
  );
};

export default Login;