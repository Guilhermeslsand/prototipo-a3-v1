import { CampoTextarea } from '../components/Field';

export default function ExemploTextareaPadrao() {
  return <CampoTextarea rotulo="Observações" name="observacoes" rows={4} maxLength={250} placeholder="Escreva aqui" descricao="Máximo de 250 caracteres." />;
}
