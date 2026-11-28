import { useState, useRef } from 'react';
import type { FormEvent } from 'react';
import { Formulario, FormularioAcoes } from '../components/Formulario';
import { Campo, CampoTextarea } from '../components/Field';
import { Button } from '../components/Button/Button';
import { Modal } from '../components/Modal/Modal';

export default function FormularioModalInterno() {
  const [aberto, setAberto] = useState(false);
  const [resultado, setResultado] = useState('');
  const formularioRef = useRef<HTMLFormElement>(null);
  function fechar() {
    formularioRef.current?.reset();
    setAberto(false);
  }
  function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const dados = new FormData(evento.currentTarget);
    setResultado(`Destino ${dados.get('destino')} salvo (simulação).`);
    fechar();
  }
  return <>
    <Button onClick={() => setAberto(true)}>Adicionar destino</Button>
    {resultado && <p role="status">{resultado}</p>}
    <Modal aberto={aberto} titulo="Novo destino" aoFechar={fechar}>
      <Formulario ref={formularioRef} onSubmit={enviar}>
        <Campo rotulo="Destino" name="destino" required />
        <CampoTextarea rotulo="Descrição" name="descricao" rows={3} />
        <FormularioAcoes>
          <Button type="button" variante="contorno" onClick={fechar}>Cancelar</Button>
          <Button type="submit">Salvar</Button>
        </FormularioAcoes>
      </Formulario>
    </Modal>
  </>;
}
