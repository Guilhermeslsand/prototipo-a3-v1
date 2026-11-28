import { Formulario, FormularioSecao } from '../components/Formulario';
import { CampoRadio } from '../components/Field';

export default function ExemploRadioGrupo() {
  return <Formulario><FormularioSecao titulo="Transporte"><CampoRadio rotulo="Avião" name="transporte" value="aviao" defaultChecked /><CampoRadio rotulo="Ônibus" name="transporte" value="onibus" /><CampoRadio rotulo="Trem (indisponível)" name="transporte" value="trem" disabled /></FormularioSecao></Formulario>;
}
