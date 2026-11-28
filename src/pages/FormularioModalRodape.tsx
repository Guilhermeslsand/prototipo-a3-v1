import { useId, useState, useRef } from 'react';
import type { FormEvent } from 'react';
import { Formulario } from '../components/Formulario';
import { Campo, CampoSelect } from '../components/Field';
import { Button } from '../components/Button/Button';
import { Modal } from '../components/Modal/Modal';

export default function FormularioModalRodape() {
  const [aberto, setAberto] = useState(false);
  const [resultado, setResultado] = useState('');
  const formularioId = useId();
  const formularioRef = useRef<HTMLFormElement>(null);
  function fechar() {
    formularioRef.current?.reset();
    setAberto(false);
  }
  function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const dados = new FormData(evento.currentTarget);
    setResultado(`Usuário ${dados.get('nome')} cadastrado como ${dados.get('perfil')} (simulação).`);
    fechar();
  }
  return (
    <>
      <Button onClick={() => setAberto(true)}>Novo usuário</Button>
      {resultado && <p role="status">{resultado}</p>}
      <Modal aberto={aberto} titulo="Cadastrar usuário" aoFechar={fechar}
        rodape={<>
          <Button type="button" variante="contorno" onClick={fechar}>Cancelar</Button>
          <Button type="submit" form={formularioId}>Cadastrar</Button>
        </>}>
        <Formulario id={formularioId} ref={formularioRef} onSubmit={enviar}>
          <Campo rotulo="Nome completo" name="nome" required />
          <Campo rotulo="E-mail" name="email" type="email" required />
          <CampoSelect rotulo="Perfil" name="perfil" defaultValue="cliente" required>
            <option value="cliente">Cliente</option>
            <option value="administrador">Administrador</option>
          </CampoSelect>
        </Formulario>
      </Modal>
    </>
  );
}
