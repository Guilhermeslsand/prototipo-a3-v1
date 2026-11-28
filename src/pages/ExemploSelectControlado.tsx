import { useState } from 'react';
import { CampoSelect } from '../components/Field';
import { MapPin } from 'lucide-react';

export default function ExemploSelectControlado() {
  const [cidade, setCidade] = useState('sp');
  return <CampoSelect rotulo="Cidade" name="cidade" icone={<MapPin size={16} />} value={cidade} onChange={e => setCidade(e.target.value)}><option value="sp">São Paulo</option><option value="rj">Rio de Janeiro</option></CampoSelect>;
}
