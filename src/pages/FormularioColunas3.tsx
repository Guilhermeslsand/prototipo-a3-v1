import { Formulario, FormularioGrupo } from '../components/Formulario';
import { Campo } from '../components/Field';

export default function FormularioColunas3() {
  return <Formulario>
    <FormularioGrupo colunas={3}>
      <Campo rotulo="Campo 1" name="campo1" />
      <Campo rotulo="Campo 2" name="campo2" />
      <Campo rotulo="Campo 3" name="campo3" />
      <Campo rotulo="Campo 4" name="campo4" />
    </FormularioGrupo>
  </Formulario>;
}
