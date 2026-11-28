import { Formulario } from '../components/Formulario';
import { CampoCheckbox } from '../components/Field';

export default function ExemploCheckboxDesabilitado() {
  return <Formulario><CampoCheckbox rotulo="Bloqueado" disabled /><CampoCheckbox rotulo="Bloqueado e marcado" defaultChecked disabled /></Formulario>;
}
