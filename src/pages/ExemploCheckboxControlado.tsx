import { useState } from 'react';
import { CampoCheckbox } from '../components/Field';

export default function ExemploCheckboxControlado() {
  const [aceito, setAceito] = useState(false);
  return <CampoCheckbox rotulo="Aceito os termos" name="termos" checked={aceito} onChange={e => setAceito(e.target.checked)} />;
}
