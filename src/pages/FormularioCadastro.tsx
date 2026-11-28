import { useState } from 'react';
import type { FormEvent } from 'react';
import { Formulario, FormularioGrupo, FormularioSecao, FormularioAcoes } from '../components/Formulario';
import { Campo } from '../components/Field';
import { Button } from '../components/Button/Button';

export default function FormularioCadastro() {
  const [resultado, setResultado] = useState('');
  function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const dados = new FormData(evento.currentTarget);
    setResultado(`Cadastro simulado: ${dados.get('nome')} ${dados.get('sobrenome')}.`);
  }
  return (
    <Formulario espacamento="grande" onSubmit={enviar} onReset={() => setResultado('')}>
      <FormularioSecao titulo="Dados pessoais" descricao="Preencha os dados de identificação.">
        <FormularioGrupo colunas={2}>
          <Campo rotulo="Nome" name="nome" required />
          <Campo rotulo="Sobrenome" name="sobrenome" required />
          <Campo rotulo="CPF" name="cpf" inputMode="numeric" />
          <Campo rotulo="Nascimento" name="nascimento" type="date" />
        </FormularioGrupo>
      </FormularioSecao>
      <FormularioSecao titulo="Contato">
        <FormularioGrupo colunas={2}>
          <Campo rotulo="E-mail" name="email" type="email" required />
          <Campo rotulo="Telefone" name="telefone" type="tel" />
        </FormularioGrupo>
      </FormularioSecao>
      <FormularioAcoes>
        <Button type="reset" variante="contorno">Limpar</Button>
        <Button type="submit">Cadastrar</Button>
      </FormularioAcoes>
      {resultado && <p role="status">{resultado}</p>}
    </Formulario>
  );
}
