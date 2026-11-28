import { CampoSelect } from '../components/Field';

export default function ExemploSelectPadrao() {
  return <CampoSelect rotulo="Cidade" name="cidade" defaultValue=""><option value="">Selecione</option><option value="sp">São Paulo</option><option value="rj">Rio de Janeiro</option></CampoSelect>;
}
