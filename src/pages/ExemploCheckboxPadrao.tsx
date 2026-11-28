import { Formulario } from '../components/Formulario';
import { CampoCheckbox } from '../components/Field';

export default function ExemploCheckboxPadrao() {
  return <Formulario><CampoCheckbox rotulo="Receber ofertas" name="ofertas" /><CampoCheckbox rotulo="Receber notícias" name="noticias" defaultChecked /></Formulario>;
}
