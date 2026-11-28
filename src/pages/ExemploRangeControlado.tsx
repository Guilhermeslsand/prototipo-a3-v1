import { useState } from 'react';
import { CampoRange } from '../components/Field';

export default function ExemploRangeControlado() {
  const [valor, setValor] = useState(50);
  return <CampoRange rotulo={`Valor: ${valor}`} name="valor" min={0} max={100} step={5} value={valor} onChange={e => setValor(Number(e.target.value))} />;
}
