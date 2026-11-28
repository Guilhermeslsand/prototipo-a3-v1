import { useState } from 'react';
import { CampoTextarea } from '../components/Field';

export default function ExemploTextareaControlado() {
  const [texto, setTexto] = useState('');
  return <CampoTextarea rotulo="Comentário" name="comentario" value={texto} maxLength={100} descricao={`${texto.length}/100 caracteres`} onChange={e => setTexto(e.target.value)} />;
}
