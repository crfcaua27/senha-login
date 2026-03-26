import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
  const [login, setLogin] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(false);
  const navigate = useNavigate();

const handleSubmit = async (e) => {
  e.preventDefault();
  setErro('');
  setCarregando(true);

  try {
    const response = await axios.post('http://localhost:3001/login', { login, senha });

    if (response.data.mensagem === 'sucesso') {
      localStorage.setItem('isLoggedIn', 'true');
      navigate('/admin');
    } else {
      setErro(response.data.erro || 'Erro no login');
    }
  } catch (error) {
    setErro(error.response?.data?.erro || 'Erro no login');
  } finally {
    setCarregando(false);
  }
};


  return (
    <div className="form-container">
      <h1 className="form-title">Login</h1>
      
      {erro && <div className="error">{erro}</div>}
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Login</label>
          <input
            type="text"
            value={login}
            onChange={(e) => setLogin(e.target.value)}
            className="form-input"
            required
            disabled={carregando}
          />
        </div>
        
        <div className="form-group">
          <label className="form-label">Senha</label>
          <input
            type="password"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            className="form-input"
            required
            disabled={carregando}
          />
        </div>
        
        <button type="submit" className="btn" disabled={carregando}>
          {carregando ? 'Entrando...' : 'Entrar'}
        </button>
      </form>
      
      <p style={{textAlign: 'center', marginTop: '20px'}}>
        Não tem conta? <Link to="/register" className="link">Cadastre-se</Link>
      </p>
    </div>
  );
};

export default Login;
