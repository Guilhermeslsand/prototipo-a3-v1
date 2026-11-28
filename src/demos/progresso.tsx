import { useState } from 'react';
import { ArrowRight, Plus, Mail, Search, Check, MapPin, Plane, Home } from 'lucide-react';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { Button } from '../components/Button/Button';
import { portrait, logoImage, destination, landscape, groups } from '../demos/data';
import { paths } from '../constants/navegacao';
import { BarraProgresso } from '../components/BarraProgresso/BarraProgresso';
import { useId } from 'react';
import type { CatalogPage } from './types';

function RotaAtual() { const { pathname } = useLocation(); return <p className="demo-route-current">Rota atual: {pathname}</p>; }

function Example0() {
  return (
    <BarraProgresso valor={65} rotulo="Progresso" variante="primaria" tamanho="pequeno" exibirPercentual={true} />
  );
}

function Example1() {
  return (
    <BarraProgresso valor={65} rotulo="Progresso" variante="primaria" tamanho="pequeno" exibirPercentual={false} />
  );
}

function Example2() {
  return (
    <BarraProgresso valor={65} rotulo="Progresso" variante="primaria" tamanho="medio" exibirPercentual={true} />
  );
}

function Example3() {
  return (
    <BarraProgresso valor={65} rotulo="Progresso" variante="primaria" tamanho="medio" exibirPercentual={false} />
  );
}

function Example4() {
  return (
    <BarraProgresso valor={65} rotulo="Progresso" variante="primaria" tamanho="grande" exibirPercentual={true} />
  );
}

function Example5() {
  return (
    <BarraProgresso valor={65} rotulo="Progresso" variante="primaria" tamanho="grande" exibirPercentual={false} />
  );
}

function Example6() {
  return (
    <BarraProgresso valor={65} rotulo="Progresso" variante="sucesso" tamanho="pequeno" exibirPercentual={true} />
  );
}

function Example7() {
  return (
    <BarraProgresso valor={65} rotulo="Progresso" variante="sucesso" tamanho="pequeno" exibirPercentual={false} />
  );
}

function Example8() {
  return (
    <BarraProgresso valor={65} rotulo="Progresso" variante="sucesso" tamanho="medio" exibirPercentual={true} />
  );
}

function Example9() {
  return (
    <BarraProgresso valor={65} rotulo="Progresso" variante="sucesso" tamanho="medio" exibirPercentual={false} />
  );
}

function Example10() {
  return (
    <BarraProgresso valor={65} rotulo="Progresso" variante="sucesso" tamanho="grande" exibirPercentual={true} />
  );
}

function Example11() {
  return (
    <BarraProgresso valor={65} rotulo="Progresso" variante="sucesso" tamanho="grande" exibirPercentual={false} />
  );
}

function Example12() {
  return (
    <BarraProgresso valor={65} rotulo="Progresso" variante="atencao" tamanho="pequeno" exibirPercentual={true} />
  );
}

function Example13() {
  return (
    <BarraProgresso valor={65} rotulo="Progresso" variante="atencao" tamanho="pequeno" exibirPercentual={false} />
  );
}

function Example14() {
  return (
    <BarraProgresso valor={65} rotulo="Progresso" variante="atencao" tamanho="medio" exibirPercentual={true} />
  );
}

function Example15() {
  return (
    <BarraProgresso valor={65} rotulo="Progresso" variante="atencao" tamanho="medio" exibirPercentual={false} />
  );
}

function Example16() {
  return (
    <BarraProgresso valor={65} rotulo="Progresso" variante="atencao" tamanho="grande" exibirPercentual={true} />
  );
}

function Example17() {
  return (
    <BarraProgresso valor={65} rotulo="Progresso" variante="atencao" tamanho="grande" exibirPercentual={false} />
  );
}

function Example18() {
  return (
    <BarraProgresso valor={65} rotulo="Progresso" variante="perigo" tamanho="pequeno" exibirPercentual={true} />
  );
}

function Example19() {
  return (
    <BarraProgresso valor={65} rotulo="Progresso" variante="perigo" tamanho="pequeno" exibirPercentual={false} />
  );
}

function Example20() {
  return (
    <BarraProgresso valor={65} rotulo="Progresso" variante="perigo" tamanho="medio" exibirPercentual={true} />
  );
}

function Example21() {
  return (
    <BarraProgresso valor={65} rotulo="Progresso" variante="perigo" tamanho="medio" exibirPercentual={false} />
  );
}

function Example22() {
  return (
    <BarraProgresso valor={65} rotulo="Progresso" variante="perigo" tamanho="grande" exibirPercentual={true} />
  );
}

function Example23() {
  return (
    <BarraProgresso valor={65} rotulo="Progresso" variante="perigo" tamanho="grande" exibirPercentual={false} />
  );
}

function Example24() {
  return (
    <BarraProgresso valor={0} maximo={100} rotulo="Zero" />
  );
}

function Example25() {
  return (
    <BarraProgresso valor={100} maximo={100} rotulo="Completo" />
  );
}

function Example26() {
  return (
    <BarraProgresso valor={150} maximo={100} rotulo="Acima do máximo" />
  );
}

function Example27() {
  return (
    <BarraProgresso valor={-10} maximo={100} rotulo="Negativo" />
  );
}

function Example28() {
  return (
    <BarraProgresso valor={3} maximo={8} rotulo="Máximo personalizado" />
  );
}

function Example29() {
  return (
    <BarraProgresso valor={40} maximo={0} rotulo="Máximo inválido" />
  );
}

function Example30() {
  return (
    <BarraProgresso valor={NaN} maximo={100} rotulo="Valor não finito" />
  );
}

function Example31() {
  return (
    <BarraProgresso valor={50} maximo={Infinity} rotulo="Máximo não finito" />
  );
}

function Example32() {
  const [valor, setValor] = useState(45);
  return (
    <><input type="range" aria-label="Progresso" min={0} max={100} value={valor} onChange={e => setValor(Number(e.target.value))}/><BarraProgresso valor={valor} rotulo="Progresso" /></>
  );
}

const page: CatalogPage = { ...{"id": "progresso", "name": "BarraProgresso", "category": "Ações e feedback", "description": "Indicador de progresso com valor, limite, cor, tamanho e percentual.", "componentPath": "src/components/BarraProgresso/BarraProgresso.tsx"}, demos: [
{ title: "primaria · pequeno · com percentual", Preview: Example0, code: "import { BarraProgresso } from '../components/BarraProgresso/BarraProgresso';\n\nexport default function ExemploPage() {\n  return (\n    <BarraProgresso valor={65} rotulo=\"Progresso\" variante=\"primaria\" tamanho=\"pequeno\" exibirPercentual={true} />\n  );\n}\n" },
{ title: "primaria · pequeno · sem percentual", Preview: Example1, code: "import { BarraProgresso } from '../components/BarraProgresso/BarraProgresso';\n\nexport default function ExemploPage() {\n  return (\n    <BarraProgresso valor={65} rotulo=\"Progresso\" variante=\"primaria\" tamanho=\"pequeno\" exibirPercentual={false} />\n  );\n}\n" },
{ title: "primaria · medio · com percentual", Preview: Example2, code: "import { BarraProgresso } from '../components/BarraProgresso/BarraProgresso';\n\nexport default function ExemploPage() {\n  return (\n    <BarraProgresso valor={65} rotulo=\"Progresso\" variante=\"primaria\" tamanho=\"medio\" exibirPercentual={true} />\n  );\n}\n" },
{ title: "primaria · medio · sem percentual", Preview: Example3, code: "import { BarraProgresso } from '../components/BarraProgresso/BarraProgresso';\n\nexport default function ExemploPage() {\n  return (\n    <BarraProgresso valor={65} rotulo=\"Progresso\" variante=\"primaria\" tamanho=\"medio\" exibirPercentual={false} />\n  );\n}\n" },
{ title: "primaria · grande · com percentual", Preview: Example4, code: "import { BarraProgresso } from '../components/BarraProgresso/BarraProgresso';\n\nexport default function ExemploPage() {\n  return (\n    <BarraProgresso valor={65} rotulo=\"Progresso\" variante=\"primaria\" tamanho=\"grande\" exibirPercentual={true} />\n  );\n}\n" },
{ title: "primaria · grande · sem percentual", Preview: Example5, code: "import { BarraProgresso } from '../components/BarraProgresso/BarraProgresso';\n\nexport default function ExemploPage() {\n  return (\n    <BarraProgresso valor={65} rotulo=\"Progresso\" variante=\"primaria\" tamanho=\"grande\" exibirPercentual={false} />\n  );\n}\n" },
{ title: "sucesso · pequeno · com percentual", Preview: Example6, code: "import { BarraProgresso } from '../components/BarraProgresso/BarraProgresso';\n\nexport default function ExemploPage() {\n  return (\n    <BarraProgresso valor={65} rotulo=\"Progresso\" variante=\"sucesso\" tamanho=\"pequeno\" exibirPercentual={true} />\n  );\n}\n" },
{ title: "sucesso · pequeno · sem percentual", Preview: Example7, code: "import { BarraProgresso } from '../components/BarraProgresso/BarraProgresso';\n\nexport default function ExemploPage() {\n  return (\n    <BarraProgresso valor={65} rotulo=\"Progresso\" variante=\"sucesso\" tamanho=\"pequeno\" exibirPercentual={false} />\n  );\n}\n" },
{ title: "sucesso · medio · com percentual", Preview: Example8, code: "import { BarraProgresso } from '../components/BarraProgresso/BarraProgresso';\n\nexport default function ExemploPage() {\n  return (\n    <BarraProgresso valor={65} rotulo=\"Progresso\" variante=\"sucesso\" tamanho=\"medio\" exibirPercentual={true} />\n  );\n}\n" },
{ title: "sucesso · medio · sem percentual", Preview: Example9, code: "import { BarraProgresso } from '../components/BarraProgresso/BarraProgresso';\n\nexport default function ExemploPage() {\n  return (\n    <BarraProgresso valor={65} rotulo=\"Progresso\" variante=\"sucesso\" tamanho=\"medio\" exibirPercentual={false} />\n  );\n}\n" },
{ title: "sucesso · grande · com percentual", Preview: Example10, code: "import { BarraProgresso } from '../components/BarraProgresso/BarraProgresso';\n\nexport default function ExemploPage() {\n  return (\n    <BarraProgresso valor={65} rotulo=\"Progresso\" variante=\"sucesso\" tamanho=\"grande\" exibirPercentual={true} />\n  );\n}\n" },
{ title: "sucesso · grande · sem percentual", Preview: Example11, code: "import { BarraProgresso } from '../components/BarraProgresso/BarraProgresso';\n\nexport default function ExemploPage() {\n  return (\n    <BarraProgresso valor={65} rotulo=\"Progresso\" variante=\"sucesso\" tamanho=\"grande\" exibirPercentual={false} />\n  );\n}\n" },
{ title: "atencao · pequeno · com percentual", Preview: Example12, code: "import { BarraProgresso } from '../components/BarraProgresso/BarraProgresso';\n\nexport default function ExemploPage() {\n  return (\n    <BarraProgresso valor={65} rotulo=\"Progresso\" variante=\"atencao\" tamanho=\"pequeno\" exibirPercentual={true} />\n  );\n}\n" },
{ title: "atencao · pequeno · sem percentual", Preview: Example13, code: "import { BarraProgresso } from '../components/BarraProgresso/BarraProgresso';\n\nexport default function ExemploPage() {\n  return (\n    <BarraProgresso valor={65} rotulo=\"Progresso\" variante=\"atencao\" tamanho=\"pequeno\" exibirPercentual={false} />\n  );\n}\n" },
{ title: "atencao · medio · com percentual", Preview: Example14, code: "import { BarraProgresso } from '../components/BarraProgresso/BarraProgresso';\n\nexport default function ExemploPage() {\n  return (\n    <BarraProgresso valor={65} rotulo=\"Progresso\" variante=\"atencao\" tamanho=\"medio\" exibirPercentual={true} />\n  );\n}\n" },
{ title: "atencao · medio · sem percentual", Preview: Example15, code: "import { BarraProgresso } from '../components/BarraProgresso/BarraProgresso';\n\nexport default function ExemploPage() {\n  return (\n    <BarraProgresso valor={65} rotulo=\"Progresso\" variante=\"atencao\" tamanho=\"medio\" exibirPercentual={false} />\n  );\n}\n" },
{ title: "atencao · grande · com percentual", Preview: Example16, code: "import { BarraProgresso } from '../components/BarraProgresso/BarraProgresso';\n\nexport default function ExemploPage() {\n  return (\n    <BarraProgresso valor={65} rotulo=\"Progresso\" variante=\"atencao\" tamanho=\"grande\" exibirPercentual={true} />\n  );\n}\n" },
{ title: "atencao · grande · sem percentual", Preview: Example17, code: "import { BarraProgresso } from '../components/BarraProgresso/BarraProgresso';\n\nexport default function ExemploPage() {\n  return (\n    <BarraProgresso valor={65} rotulo=\"Progresso\" variante=\"atencao\" tamanho=\"grande\" exibirPercentual={false} />\n  );\n}\n" },
{ title: "perigo · pequeno · com percentual", Preview: Example18, code: "import { BarraProgresso } from '../components/BarraProgresso/BarraProgresso';\n\nexport default function ExemploPage() {\n  return (\n    <BarraProgresso valor={65} rotulo=\"Progresso\" variante=\"perigo\" tamanho=\"pequeno\" exibirPercentual={true} />\n  );\n}\n" },
{ title: "perigo · pequeno · sem percentual", Preview: Example19, code: "import { BarraProgresso } from '../components/BarraProgresso/BarraProgresso';\n\nexport default function ExemploPage() {\n  return (\n    <BarraProgresso valor={65} rotulo=\"Progresso\" variante=\"perigo\" tamanho=\"pequeno\" exibirPercentual={false} />\n  );\n}\n" },
{ title: "perigo · medio · com percentual", Preview: Example20, code: "import { BarraProgresso } from '../components/BarraProgresso/BarraProgresso';\n\nexport default function ExemploPage() {\n  return (\n    <BarraProgresso valor={65} rotulo=\"Progresso\" variante=\"perigo\" tamanho=\"medio\" exibirPercentual={true} />\n  );\n}\n" },
{ title: "perigo · medio · sem percentual", Preview: Example21, code: "import { BarraProgresso } from '../components/BarraProgresso/BarraProgresso';\n\nexport default function ExemploPage() {\n  return (\n    <BarraProgresso valor={65} rotulo=\"Progresso\" variante=\"perigo\" tamanho=\"medio\" exibirPercentual={false} />\n  );\n}\n" },
{ title: "perigo · grande · com percentual", Preview: Example22, code: "import { BarraProgresso } from '../components/BarraProgresso/BarraProgresso';\n\nexport default function ExemploPage() {\n  return (\n    <BarraProgresso valor={65} rotulo=\"Progresso\" variante=\"perigo\" tamanho=\"grande\" exibirPercentual={true} />\n  );\n}\n" },
{ title: "perigo · grande · sem percentual", Preview: Example23, code: "import { BarraProgresso } from '../components/BarraProgresso/BarraProgresso';\n\nexport default function ExemploPage() {\n  return (\n    <BarraProgresso valor={65} rotulo=\"Progresso\" variante=\"perigo\" tamanho=\"grande\" exibirPercentual={false} />\n  );\n}\n" },
{ title: "Zero", Preview: Example24, code: "import { BarraProgresso } from '../components/BarraProgresso/BarraProgresso';\n\nexport default function ExemploPage() {\n  return (\n    <BarraProgresso valor={0} maximo={100} rotulo=\"Zero\" />\n  );\n}\n" },
{ title: "Completo", Preview: Example25, code: "import { BarraProgresso } from '../components/BarraProgresso/BarraProgresso';\n\nexport default function ExemploPage() {\n  return (\n    <BarraProgresso valor={100} maximo={100} rotulo=\"Completo\" />\n  );\n}\n" },
{ title: "Acima do máximo", Preview: Example26, code: "import { BarraProgresso } from '../components/BarraProgresso/BarraProgresso';\n\nexport default function ExemploPage() {\n  return (\n    <BarraProgresso valor={150} maximo={100} rotulo=\"Acima do máximo\" />\n  );\n}\n" },
{ title: "Negativo", Preview: Example27, code: "import { BarraProgresso } from '../components/BarraProgresso/BarraProgresso';\n\nexport default function ExemploPage() {\n  return (\n    <BarraProgresso valor={-10} maximo={100} rotulo=\"Negativo\" />\n  );\n}\n" },
{ title: "Máximo personalizado", Preview: Example28, code: "import { BarraProgresso } from '../components/BarraProgresso/BarraProgresso';\n\nexport default function ExemploPage() {\n  return (\n    <BarraProgresso valor={3} maximo={8} rotulo=\"Máximo personalizado\" />\n  );\n}\n" },
{ title: "Máximo inválido", Preview: Example29, code: "import { BarraProgresso } from '../components/BarraProgresso/BarraProgresso';\n\nexport default function ExemploPage() {\n  return (\n    <BarraProgresso valor={40} maximo={0} rotulo=\"Máximo inválido\" />\n  );\n}\n" },
{ title: "Valor não finito", Preview: Example30, code: "import { BarraProgresso } from '../components/BarraProgresso/BarraProgresso';\n\nexport default function ExemploPage() {\n  return (\n    <BarraProgresso valor={NaN} maximo={100} rotulo=\"Valor não finito\" />\n  );\n}\n" },
{ title: "Máximo não finito", Preview: Example31, code: "import { BarraProgresso } from '../components/BarraProgresso/BarraProgresso';\n\nexport default function ExemploPage() {\n  return (\n    <BarraProgresso valor={50} maximo={Infinity} rotulo=\"Máximo não finito\" />\n  );\n}\n" },
{ title: "Controle interativo", Preview: Example32, code: "import { useState } from 'react';\nimport { BarraProgresso } from '../components/BarraProgresso/BarraProgresso';\n\nexport default function ExemploPage() {\n  const [valor, setValor] = useState(45);\n  return (\n    <><input type=\"range\" aria-label=\"Progresso\" min={0} max={100} value={valor} onChange={e => setValor(Number(e.target.value))}/><BarraProgresso valor={valor} rotulo=\"Progresso\" /></>\n  );\n}\n" }
] };
export default page;