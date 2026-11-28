import { useState } from 'react';
import type { FormEvent } from 'react';
import { Formulario } from '../components/Formulario';
import { Campo } from '../components/Field';
import { Button } from '../components/Button/Button';

export default function FormularioLogin() {
  const [mensagem, setMensagem] = useState('');
  function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const dados = new FormData(evento.currentTarget);
    // Simulação local: nunca exiba ou registre a senha.
    setMensagem(`Login simulado para ${dados.get('email')}.`);
  }
  return (
    <Formulario onSubmit={enviar} onReset={() => setMensagem('')}>
      <Campo rotulo="E-mail" name="email" type="email" autoComplete="email" required />
      <Campo rotulo="Senha" name="senha" type="password" autoComplete="current-password" minLength={6} required />
      <Button type="submit" larguraTotal>Entrar</Button>
      {mensagem && <p role="status">{mensagem}</p>}
    </Formulario>
  );
}
