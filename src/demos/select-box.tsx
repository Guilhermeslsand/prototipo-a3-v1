import { useState } from 'react';
import { ArrowRight, Plus, Mail, Search, Check, MapPin, Plane, Home } from 'lucide-react';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { Button } from '../components/Button/Button';
import { portrait, logoImage, destination, landscape, groups } from '../demos/data';
import { paths } from '../constants/navegacao';
import { CaixaSelecao } from '../components/SelectBox/SelectBox';
import { useId } from 'react';
import type { CatalogPage } from './types';

function RotaAtual() { const { pathname } = useLocation(); return <p className="demo-route-current">Rota atual: {pathname}</p>; }

function Example0() {
  return (
    <CaixaSelecao rotulo="Incluir bagagem" />
  );
}

function Example1() {
  return (
    <CaixaSelecao rotulo="Incluir bagagem" disabled />
  );
}

function Example2() {
  return (
    <CaixaSelecao rotulo="Incluir bagagem" defaultChecked />
  );
}

function Example3() {
  return (
    <CaixaSelecao rotulo="Incluir bagagem" defaultChecked disabled />
  );
}

function Example4() {
  return (
    <CaixaSelecao rotulo="Incluir bagagem" descricao="Uma mala de até 23 kg." />
  );
}

function Example5() {
  return (
    <CaixaSelecao rotulo="Incluir bagagem" descricao="Uma mala de até 23 kg." disabled />
  );
}

function Example6() {
  return (
    <CaixaSelecao rotulo="Incluir bagagem" descricao="Uma mala de até 23 kg." defaultChecked />
  );
}

function Example7() {
  return (
    <CaixaSelecao rotulo="Incluir bagagem" descricao="Uma mala de até 23 kg." defaultChecked disabled />
  );
}

function Example8() {
  const [checked, setChecked] = useState(false);
  return (
    <><CaixaSelecao rotulo="Aceito os termos" checked={checked} onChange={e => setChecked(e.target.checked)} /><p>Valor: {String(checked)}</p></>
  );
}

function Example9() {
  const [msg, setMsg] = useState("");
  return (
    <form onSubmit={e => {e.preventDefault();setMsg("Aceito");}}><CaixaSelecao rotulo="Aceito os termos" required /><Button type="submit">Continuar</Button><p>{msg}</p></form>
  );
}

const page: CatalogPage = { ...{"id": "select-box", "name": "SelectBox / CaixaSelecao", "category": "Formulários", "description": "Caixa de seleção nativa com descrição opcional.", "componentPath": "src/components/SelectBox/SelectBox.tsx"}, demos: [
{ title: "Descrição 0 · marcado inicial 0 · desabilitado 0", Preview: Example0, code: "import { CaixaSelecao } from '../components/SelectBox/SelectBox';\n\nexport default function ExemploPage() {\n  return (\n    <CaixaSelecao rotulo=\"Incluir bagagem\" />\n  );\n}\n" },
{ title: "Descrição 0 · marcado inicial 0 · desabilitado 1", Preview: Example1, code: "import { CaixaSelecao } from '../components/SelectBox/SelectBox';\n\nexport default function ExemploPage() {\n  return (\n    <CaixaSelecao rotulo=\"Incluir bagagem\" disabled />\n  );\n}\n" },
{ title: "Descrição 0 · marcado inicial 1 · desabilitado 0", Preview: Example2, code: "import { CaixaSelecao } from '../components/SelectBox/SelectBox';\n\nexport default function ExemploPage() {\n  return (\n    <CaixaSelecao rotulo=\"Incluir bagagem\" defaultChecked />\n  );\n}\n" },
{ title: "Descrição 0 · marcado inicial 1 · desabilitado 1", Preview: Example3, code: "import { CaixaSelecao } from '../components/SelectBox/SelectBox';\n\nexport default function ExemploPage() {\n  return (\n    <CaixaSelecao rotulo=\"Incluir bagagem\" defaultChecked disabled />\n  );\n}\n" },
{ title: "Descrição 1 · marcado inicial 0 · desabilitado 0", Preview: Example4, code: "import { CaixaSelecao } from '../components/SelectBox/SelectBox';\n\nexport default function ExemploPage() {\n  return (\n    <CaixaSelecao rotulo=\"Incluir bagagem\" descricao=\"Uma mala de até 23 kg.\" />\n  );\n}\n" },
{ title: "Descrição 1 · marcado inicial 0 · desabilitado 1", Preview: Example5, code: "import { CaixaSelecao } from '../components/SelectBox/SelectBox';\n\nexport default function ExemploPage() {\n  return (\n    <CaixaSelecao rotulo=\"Incluir bagagem\" descricao=\"Uma mala de até 23 kg.\" disabled />\n  );\n}\n" },
{ title: "Descrição 1 · marcado inicial 1 · desabilitado 0", Preview: Example6, code: "import { CaixaSelecao } from '../components/SelectBox/SelectBox';\n\nexport default function ExemploPage() {\n  return (\n    <CaixaSelecao rotulo=\"Incluir bagagem\" descricao=\"Uma mala de até 23 kg.\" defaultChecked />\n  );\n}\n" },
{ title: "Descrição 1 · marcado inicial 1 · desabilitado 1", Preview: Example7, code: "import { CaixaSelecao } from '../components/SelectBox/SelectBox';\n\nexport default function ExemploPage() {\n  return (\n    <CaixaSelecao rotulo=\"Incluir bagagem\" descricao=\"Uma mala de até 23 kg.\" defaultChecked disabled />\n  );\n}\n" },
{ title: "Controlado", Preview: Example8, code: "import { useState } from 'react';\nimport { CaixaSelecao } from '../components/SelectBox/SelectBox';\n\nexport default function ExemploPage() {\n  const [checked, setChecked] = useState(false);\n  return (\n    <><CaixaSelecao rotulo=\"Aceito os termos\" checked={checked} onChange={e => setChecked(e.target.checked)} /><p>Valor: {String(checked)}</p></>\n  );\n}\n" },
{ title: "Obrigatório", Preview: Example9, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\nimport { CaixaSelecao } from '../components/SelectBox/SelectBox';\n\nexport default function ExemploPage() {\n  const [msg, setMsg] = useState(\"\");\n  return (\n    <form onSubmit={e => {e.preventDefault();setMsg(\"Aceito\");}}><CaixaSelecao rotulo=\"Aceito os termos\" required /><Button type=\"submit\">Continuar</Button><p>{msg}</p></form>\n  );\n}\n" }
] };
export default page;