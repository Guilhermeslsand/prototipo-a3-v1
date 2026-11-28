import { useId, useState } from 'react';
import { Formulario, FormularioSecao } from '../components/Formulario';
import { CampoRadio } from '../components/Field';

export default function ExemploRadioControlado() {
  const [valor, setValor] = useState('aviao');
  const grupo = useId();
  return <Formulario><FormularioSecao titulo="Transporte">
    <CampoRadio rotulo="Avião" name={grupo} value="aviao" checked={valor === 'aviao'} onChange={e => setValor(e.target.value)} />
    <CampoRadio rotulo="Ônibus" name={grupo} value="onibus" checked={valor === 'onibus'} onChange={e => setValor(e.target.value)} />
  </FormularioSecao></Formulario>;
}
