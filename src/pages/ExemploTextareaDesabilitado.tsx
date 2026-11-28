import { Campo, CampoTextarea } from '../components/Field';

export default function ExemploTextareaDesabilitado() {
  return <CampoTextarea rotulo="Descrição" name="descricao" disabled defaultValue="Campo indisponível." />;
}
