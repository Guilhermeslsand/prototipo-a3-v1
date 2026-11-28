import { useState } from 'react';
import type { FormEvent } from 'react';
import { Formulario, FormularioSecao, FormularioAcoes } from '../components/Formulario';
import { CampoSelect, CampoTextarea, CampoCheckbox, CampoRadio, CampoArquivo, CampoRange } from '../components/Field';
import { Button } from '../components/Button/Button';

export default function FormularioCompleto() {
  const [orcamento, setOrcamento] = useState(2500);
  const [resultado, setResultado] = useState('');
  function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const dados = new FormData(evento.currentTarget);
    const arquivo = dados.get('documento');
    setResultado(JSON.stringify({
      destino: dados.get('destino'),
      observacoes: dados.get('observacoes'),
      transporte: dados.get('transporte'),
      termos: dados.has('termos'),
      orcamento: Number(dados.get('orcamento')),
      arquivo: arquivo instanceof File && arquivo.name ? arquivo.name : null,
    }, null, 2));
  }
  return (
    <Formulario onSubmit={enviar} encType="multipart/form-data" onReset={() => {setOrcamento(2500); setResultado('');}}>
      <CampoSelect rotulo="Destino" name="destino" defaultValue="" required>
        <option value="" disabled>Selecione um destino</option>
        <option value="Gramado">Gramado</option>
        <option value="Recife">Recife</option>
      </CampoSelect>
      <CampoTextarea rotulo="Observações" name="observacoes" rows={3} maxLength={250} />
      <FormularioSecao titulo="Transporte">
        <CampoRadio rotulo="Avião" name="transporte" value="aviao" defaultChecked />
        <CampoRadio rotulo="Ônibus" name="transporte" value="onibus" />
      </FormularioSecao>
      <CampoRange rotulo={`Orçamento: R$ ${orcamento}`} name="orcamento" min={1000} max={5000} step={100} value={orcamento} onChange={e => setOrcamento(Number(e.target.value))} />
      <CampoArquivo rotulo="Documento (opcional)" name="documento" accept=".pdf,.png,.jpg" descricao="Use um arquivo de teste. Nada será enviado." />
      <CampoCheckbox rotulo="Aceito os termos" name="termos" value="sim" required />
      <FormularioAcoes>
        <Button type="reset" variante="contorno">Limpar</Button>
        <Button type="submit">Simular envio</Button>
      </FormularioAcoes>
      {resultado && <pre className="demo-form-result" role="status">{resultado}</pre>}
    </Formulario>
  );
}
