'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '../lib/api';
import Cookies from 'js-cookie';

export function useRegister() {
  const router = useRouter();

  // Estados do formulário
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  // Função chamada ao cadastrar
  function cadastrar(evento: React.FormEvent) {
    evento.preventDefault();

    // Dados enviados para a API
    const dadosCadastro = {
      name: name,
      username: username,
      password: password
    };

    api.post('/users/register', dadosCadastro)
      .then(() => {
        alert('Usuário cadastrado com sucesso!');

        // Redireciona para login
        router.push('/');
      })
      .catch(() => {
        alert('Erro ao cadastrar usuário!');
      });
  }

  // Exporta os estados e funções
  return {
    name, setName,
    username, setUsername,
    password, setPassword,
    cadastrar
  };
}