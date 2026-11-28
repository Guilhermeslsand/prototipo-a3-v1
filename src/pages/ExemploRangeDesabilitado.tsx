import { CampoRange } from '../components/Field';

export default function ExemploRangeDesabilitado() {
  return <CampoRange rotulo="Orçamento bloqueado" disabled min={0} max={100} defaultValue={50} />;
}
