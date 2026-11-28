import { Formulario } from '../components/Formulario';
import { Campo } from '../components/Field';

export default function FormularioEspacoGrande() {
  return <Formulario espacamento="grande">
    <Campo rotulo="Nome" name="nome" />
    <Campo rotulo="E-mail" name="email" type="email" />
    <Campo rotulo="Telefone" name="telefone" type="tel" />
  </Formulario>;
}
