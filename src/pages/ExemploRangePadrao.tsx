import { Formulario } from '../components/Formulario';
import { CampoRange } from '../components/Field';

export default function ExemploRangePadrao() {
  return <Formulario><CampoRange rotulo="Mínimo" min={0} max={100} defaultValue={0} /><CampoRange rotulo="Meio" min={0} max={100} defaultValue={50} /><CampoRange rotulo="Máximo" min={0} max={100} defaultValue={100} /></Formulario>;
}
