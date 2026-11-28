import { useState, useRef } from 'react';
import type { FormEvent } from 'react';
import { Formulario, FormularioGrupo, FormularioSecao, FormularioAcoes } from '../components/Formulario';
import { Campo } from '../components/Field';
import { Button } from '../components/Button/Button';

export default function FormularioPassageiros() {
  const [passageiros, setPassageiros] = useState([1]);
  const proximoId = useRef(2);
  const [resultado, setResultado] = useState('');
  function adicionar() {
    const id = proximoId.current++;
    setPassageiros(anteriores => [...anteriores, id]);
    setResultado('');
  }
  function remover(id: number) {
    setPassageiros(anteriores => anteriores.length > 1 ? anteriores.filter(item => item !== id) : anteriores);
    setResultado('');
  }
  function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const dados = new FormData(evento.currentTarget);
    const lista = passageiros.map(id => ({ nome: dados.get(`nome-${id}`), cpf: dados.get(`cpf-${id}`) }));
    setResultado(`${lista.length} passageiro(s) registrado(s) na simulação.`);
  }
  return (
    <Formulario onSubmit={enviar}>
      {passageiros.map((id, index) => (
        <FormularioSecao key={id} titulo={`Passageiro ${index + 1}`}>
          <FormularioGrupo colunas={2}>
            <Campo rotulo="Nome completo" name={`nome-${id}`} required />
            <Campo rotulo="CPF" name={`cpf-${id}`} required />
          </FormularioGrupo>
          <Button type="button" variante="perigo" disabled={passageiros.length === 1} onClick={() => remover(id)}>Remover passageiro</Button>
        </FormularioSecao>
      ))}
      <FormularioAcoes alinhamento="entre">
        <Button type="button" variante="contorno" onClick={adicionar}>Adicionar passageiro</Button>
        <Button type="submit">Continuar</Button>
      </FormularioAcoes>
      {resultado && <p role="status">{resultado}</p>}
    </Formulario>
  );
}
