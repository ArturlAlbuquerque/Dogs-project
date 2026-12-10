import React from 'react';
import { Link } from 'react-router';
import Input from '../Forms/Input';
import Button from '../Forms/Button';

const LoginForm = () => {
  const [username, setUsername] = React.useState('');
  const [password, setPassword] = React.useState('');

  function HandleSubmit(event) {
    event.preventDefault();
    async function fetchData() {
      const response = await fetch('https://dogsapi.origamid.dev/json/jwt-auth/v1/token', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ username, password })
      });
      const json = await response.json();
      console.log(json);
    }
    fetchData();
  }

  return (
    <section>
      <h1>Login</h1>
      <form action="" onSubmit={HandleSubmit}>
        <Input label='Usuário' type='text' name='username' />
        <Input label='Senha' type='password' name='password' />
        <Button>Entrar</Button>
      </form>
      <Link to="/login/criar">Cadastro</Link>
      <Link to="/login/perdeu">Perdeu a Senha?</Link>
      <Link to="/login/resetar">Resetar Senha</Link>
    </section>
  );
};

export default LoginForm;
