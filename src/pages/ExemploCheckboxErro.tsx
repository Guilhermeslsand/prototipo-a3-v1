import { CampoCheckbox } from '../components/Field';

export default function ExemploCheckboxErro() {
  return <CampoCheckbox rotulo="Aceito os termos" name="termos" required erro="Aceite os termos para continuar." />;
}
