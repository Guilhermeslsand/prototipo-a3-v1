import { CampoSelect } from '../components/Field';

export default function ExemploSelectDesabilitado() {
  return <CampoSelect rotulo="Cidade" name="cidade" disabled defaultValue="sp"><option value="">Selecione</option><option value="sp">São Paulo</option><option value="rj">Rio de Janeiro</option></CampoSelect>;
}
