import { useId, useState } from 'react';
import { Formulario } from '../components/Formulario';
import { Button } from '../components/Button/Button';

export default function FormularioEstilosLegados() {
  const id = useId();
  const [orcamento, setOrcamento] = useState(2500);
  const [mensagem, setMensagem] = useState('');
  return (
    <Formulario onSubmit={e => {e.preventDefault(); setMensagem('Formulário enviado (simulação).');}}>
      <div className="form-group">
        <label className="form-label" htmlFor={`${id}-nome`}>Nome</label>
        <input id={`${id}-nome`} name="nome" className="form-input" required />
      </div>
      <div className="form-group">
        <label className="form-label" htmlFor={`${id}-destino`}>Destino</label>
        <select id={`${id}-destino`} name="destino" className="form-select"><option>Gramado</option><option>Recife</option></select>
      </div>
      <div className="form-group">
        <label className="form-label" htmlFor={`${id}-orcamento`}>Orçamento: {orcamento}</label>
        <input id={`${id}-orcamento`} name="orcamento" className="form-range" type="range" min={1000} max={5000} step={100} value={orcamento} onChange={e => setOrcamento(Number(e.target.value))} />
      </div>
      <label className="checkbox-group"><input type="checkbox" name="termos" required /> Aceito os termos</label>
      <Button type="submit">Enviar</Button>
      {mensagem && <p role="status">{mensagem}</p>}
    </Formulario>
  );
}
