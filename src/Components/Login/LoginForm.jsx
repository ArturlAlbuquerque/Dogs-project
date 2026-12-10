import React from 'react';
import { Link } from 'react-router';
import Input from '../Forms/Input';
import Button from '../Forms/Button';
import useForm from '../../Hooks/useForm';

const LoginForm = () => {
  const username = useForm();
  const password = useForm();

  function HandleSubmit(event) {
    event.preventDefault();
    if (username.validate() && password.validate()) {
      async function fetchData() {
        const response = await fetch(
          'https://dogsapi.origamid.dev/json/jwt-auth/v1/token',
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({}),
          },
        );
        const json = await response.json();
        console.log(json);
      }
      fetchData();
    }
  }

  return (
    <section>
      <h1>Login</h1>
      <form action="" onSubmit={HandleSubmit}>
        <Input label="Usuário" type="text" name="username" {...username} />
        <Input label="Senha" type="password" name="password" {...password} />
        <Button>Entrar</Button>
      </form>
      <Link to="/login/criar">Cadastro</Link>
      <Link to="/login/perdeu">Perdeu a Senha?</Link>
      <Link to="/login/resetar">Resetar Senha</Link>
    </section>
  );
};

export default LoginForm;
