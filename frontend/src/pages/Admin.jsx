import { useNavigate } from 'react-router-dom';

const Admin = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    navigate('/');
  };

  return (
    <div className="form-container admin-welcome">
      <h1 className="form-title" style={{color: '#4CAF50'}}>
        Bem-vindo à Área Administrativa!
      </h1>
      <p style={{fontSize: '18px', color: '#666', marginBottom: '30px'}}>
        Login realizado com sucesso no sistema.
      </p>
      <button onClick={handleLogout} className="logout-btn">
        Sair
      </button>
    </div>
  );
};

export default Admin;
