import { CampoSelect } from '../components/Field';

export default function ExemploSelectMultiplo() {
  return <CampoSelect rotulo="Destinos" name="destinos" multiple defaultValue={["sp", "rj"]}><option value="sp">São Paulo</option><option value="rj">Rio de Janeiro</option><option value="pe">Recife</option></CampoSelect>;
}
