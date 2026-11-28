import { useState, useRef } from 'react';
import type { FormEvent } from 'react';
import { Formulario, FormularioAcoes } from '../components/Formulario';
import { Campo } from '../components/Field';
import { Button } from '../components/Button/Button';

export default function FormularioControlado() {
  const [email, setEmail] = useState('');
  const [erro, setErro] = useState('');
  const [mensagem, setMensagem] = useState('');
  const campoRef = useRef<HTMLInputElement>(null);
  function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    setMensagem('');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErro('Informe um e-mail válido.');
      campoRef.current?.focus();
      return;
    }
    setErro('');
    setMensagem('Dados validados (simulação).');
  }
  return (
    <Formulario noValidate onSubmit={enviar} onReset={() => {setEmail(''); setErro(''); setMensagem('');}}>
      <Campo ref={campoRef} rotulo="E-mail" name="email" type="email" value={email} required erro={erro} descricao="Informe um endereço válido." onChange={e => {setEmail(e.target.value); setErro(''); setMensagem('');}} />
      <FormularioAcoes>
        <Button type="reset" variante="contorno">Limpar</Button>
        <Button type="submit">Validar</Button>
      </FormularioAcoes>
      {mensagem && <p role="status">{mensagem}</p>}
    </Formulario>
  );
}
