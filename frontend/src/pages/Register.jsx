import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const Register = () => {
  const [login, setLogin] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [sucesso, setSucesso] = useState('');
  const [carregando, setCarregando] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErro('');
    setSucesso('');
    setCarregando(true);

    try {
        await axios.post('http://localhost:3001/register', { login, senha });
      setSucesso('Cadastro realizado! Redirecionando para login...');
      setTimeout(() => navigate('/'), 1500);
    } catch (error) {
      setErro(error.response?.data?.erro || 'Erro no cadastro');
    } finally {
      setCarregando(false);
    }
  };

  return (
    <div className="form-container">
      <h1 className="form-title">Cadastro</h1>
      
      {erro && <div className="error">{erro}</div>}
      {sucesso && <div className="success">{sucesso}</div>}
      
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
          {carregando ? 'Cadastrando...' : 'Cadastrar'}
        </button>
      </form>
      
      <p style={{textAlign: 'center', marginTop: '20px'}}>
        Já tem conta? <Link to="/" className="link">Fazer Login</Link>
      </p>
    </div>
  );
};

export default Register;
