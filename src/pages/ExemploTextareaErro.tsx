import { CampoTextarea } from '../components/Field';

export default function ExemploTextareaErro() {
  return <CampoTextarea rotulo="Descrição" name="descricao" rows={3} erro="A descrição é obrigatória" />;
}
