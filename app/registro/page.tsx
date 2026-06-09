'use client';

import Link from 'next/link';
import { useRegister } from '../hooks/useRegistro';
import './registro.css';

export default function Registro() {

  // Puxamos as funções e variáveis do Hook
  const {
    name, setName,
    username, setUsername,
    password, setPassword,
    cadastrar
  } = useRegister();

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>Cadastro de Usuário</h1>

        {/* Quando o formulário for enviado, chama cadastrar */}
        <form onSubmit={cadastrar}>

          <div className="input-group">
            <input
              type="text"
              placeholder="Digite seu Nome"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="input-field"
              required
            />
          </div>

          <div className="input-group">
            <input
              type="text"
              placeholder="Digite seu Usuário"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="input-field"
              required
            />
          </div>

          <div className="input-group">
            <input
              type="password"
              placeholder="Digite sua Senha"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input-field"
              required
            />
          </div>

          <button type="submit" className="btn-login">
            Cadastrar Usuário
          </button>
        </form>

        <div className="footer-link">
          <span>Já possui conta? </span>
          <Link href="/">Entrar aqui</Link>
        </div>
      </div>
    </div>
  );
}