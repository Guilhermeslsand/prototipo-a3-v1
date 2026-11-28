import { useState } from 'react';
import { ArrowRight, Plus, Mail, Search, Check, MapPin, Plane, Home } from 'lucide-react';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { Button } from '../components/Button/Button';
import { portrait, logoImage, destination, landscape, groups } from '../demos/data';
import { paths } from '../constants/navegacao';
import { Sidebar } from '../components/Sidebar/Sidebar';
import { useId } from 'react';
import type { CatalogPage } from './types';

function RotaAtual() { const { pathname } = useLocation(); return <p className="demo-route-current">Rota atual: {pathname}</p>; }

function Example0() {
  const [tela, setTela] = useState(1);
  return (
    <div className="demo-legacy-sidebar"><Sidebar telaAtual={tela} onMudarTela={setTela} /><p>Tela ativa: {tela}</p></div>
  );
}

function Example1() {
  const [tela, setTela] = useState(2);
  return (
    <div className="demo-legacy-sidebar"><Sidebar telaAtual={tela} onMudarTela={setTela} /><p>Tela ativa: {tela}</p></div>
  );
}

function Example2() {
  const [tela, setTela] = useState(3);
  return (
    <div className="demo-legacy-sidebar"><Sidebar telaAtual={tela} onMudarTela={setTela} /><p>Tela ativa: {tela}</p></div>
  );
}

function Example3() {
  const [tela, setTela] = useState(4);
  return (
    <div className="demo-legacy-sidebar"><Sidebar telaAtual={tela} onMudarTela={setTela} /><p>Tela ativa: {tela}</p></div>
  );
}

function Example4() {
  const [tela, setTela] = useState(5);
  return (
    <div className="demo-legacy-sidebar"><Sidebar telaAtual={tela} onMudarTela={setTela} /><p>Tela ativa: {tela}</p></div>
  );
}

function Example5() {
  const [tela, setTela] = useState(6);
  return (
    <div className="demo-legacy-sidebar"><Sidebar telaAtual={tela} onMudarTela={setTela} /><p>Tela ativa: {tela}</p></div>
  );
}

function Example6() {
  const [tela, setTela] = useState(7);
  return (
    <div className="demo-legacy-sidebar"><Sidebar telaAtual={tela} onMudarTela={setTela} /><p>Tela ativa: {tela}</p></div>
  );
}

function Example7() {
  const [tela, setTela] = useState(8);
  return (
    <div className="demo-legacy-sidebar"><Sidebar telaAtual={tela} onMudarTela={setTela} /><p>Tela ativa: {tela}</p></div>
  );
}

function Example8() {
  const [tela, setTela] = useState(9);
  return (
    <div className="demo-legacy-sidebar"><Sidebar telaAtual={tela} onMudarTela={setTela} /><p>Tela ativa: {tela}</p></div>
  );
}

function Example9() {
  const [tela, setTela] = useState(10);
  return (
    <div className="demo-legacy-sidebar"><Sidebar telaAtual={tela} onMudarTela={setTela} /><p>Tela ativa: {tela}</p></div>
  );
}

function Example10() {
  const [tela, setTela] = useState(11);
  return (
    <div className="demo-legacy-sidebar"><Sidebar telaAtual={tela} onMudarTela={setTela} /><p>Tela ativa: {tela}</p></div>
  );
}

function Example11() {
  const [tela, setTela] = useState(12);
  return (
    <div className="demo-legacy-sidebar"><Sidebar telaAtual={tela} onMudarTela={setTela} /><p>Tela ativa: {tela}</p></div>
  );
}

function Example12() {
  const [tela, setTela] = useState(13);
  return (
    <div className="demo-legacy-sidebar"><Sidebar telaAtual={tela} onMudarTela={setTela} /><p>Tela ativa: {tela}</p></div>
  );
}

function Example13() {
  const [tela, setTela] = useState(14);
  return (
    <div className="demo-legacy-sidebar"><Sidebar telaAtual={tela} onMudarTela={setTela} /><p>Tela ativa: {tela}</p></div>
  );
}

function Example14() {
  const [tela, setTela] = useState(15);
  return (
    <div className="demo-legacy-sidebar"><Sidebar telaAtual={tela} onMudarTela={setTela} /><p>Tela ativa: {tela}</p></div>
  );
}

function Example15() {
  const [tela, setTela] = useState(16);
  return (
    <div className="demo-legacy-sidebar"><Sidebar telaAtual={tela} onMudarTela={setTela} /><p>Tela ativa: {tela}</p></div>
  );
}

function Example16() {
  const [tela, setTela] = useState(1);
  return (
    <div className="app-layout" style={{minHeight:0}}><div className="main-content"><div className="topbar"><div className="topbar__info"><span className="screen-indicator">Tela {tela} de 16</span><h3 className="topbar__title">Planejamento</h3></div><div className="topbar-actions"><button className="btn-nav" onClick={() => setTela(t => Math.max(1,t-1))}>Anterior</button><button className="btn-nav primary" onClick={() => setTela(t => Math.min(16,t+1))}>Próxima</button></div></div><div className="content-body"><img className="logo-img" src={logoImage} alt="Roamly"/><p>Conteúdo da tela {tela}.</p></div></div></div>
  );
}

const page: CatalogPage = { ...{"id": "sidebar-legado", "name": "Sidebar (legado)", "category": "Layout e navegação", "description": "Menu original de 16 telas, com seleção por número.", "componentPath": "src/components/Sidebar/Sidebar.tsx"}, demos: [
{ title: "Tela inicial 01", Preview: Example0, code: "import { useState } from 'react';\nimport { Sidebar } from '../components/Sidebar/Sidebar';\n\nexport default function ExemploPage() {\n  const [tela, setTela] = useState(1);\n  return (\n    <div className=\"demo-legacy-sidebar\"><Sidebar telaAtual={tela} onMudarTela={setTela} /><p>Tela ativa: {tela}</p></div>\n  );\n}\n" },
{ title: "Tela inicial 02", Preview: Example1, code: "import { useState } from 'react';\nimport { Sidebar } from '../components/Sidebar/Sidebar';\n\nexport default function ExemploPage() {\n  const [tela, setTela] = useState(2);\n  return (\n    <div className=\"demo-legacy-sidebar\"><Sidebar telaAtual={tela} onMudarTela={setTela} /><p>Tela ativa: {tela}</p></div>\n  );\n}\n" },
{ title: "Tela inicial 03", Preview: Example2, code: "import { useState } from 'react';\nimport { Sidebar } from '../components/Sidebar/Sidebar';\n\nexport default function ExemploPage() {\n  const [tela, setTela] = useState(3);\n  return (\n    <div className=\"demo-legacy-sidebar\"><Sidebar telaAtual={tela} onMudarTela={setTela} /><p>Tela ativa: {tela}</p></div>\n  );\n}\n" },
{ title: "Tela inicial 04", Preview: Example3, code: "import { useState } from 'react';\nimport { Sidebar } from '../components/Sidebar/Sidebar';\n\nexport default function ExemploPage() {\n  const [tela, setTela] = useState(4);\n  return (\n    <div className=\"demo-legacy-sidebar\"><Sidebar telaAtual={tela} onMudarTela={setTela} /><p>Tela ativa: {tela}</p></div>\n  );\n}\n" },
{ title: "Tela inicial 05", Preview: Example4, code: "import { useState } from 'react';\nimport { Sidebar } from '../components/Sidebar/Sidebar';\n\nexport default function ExemploPage() {\n  const [tela, setTela] = useState(5);\n  return (\n    <div className=\"demo-legacy-sidebar\"><Sidebar telaAtual={tela} onMudarTela={setTela} /><p>Tela ativa: {tela}</p></div>\n  );\n}\n" },
{ title: "Tela inicial 06", Preview: Example5, code: "import { useState } from 'react';\nimport { Sidebar } from '../components/Sidebar/Sidebar';\n\nexport default function ExemploPage() {\n  const [tela, setTela] = useState(6);\n  return (\n    <div className=\"demo-legacy-sidebar\"><Sidebar telaAtual={tela} onMudarTela={setTela} /><p>Tela ativa: {tela}</p></div>\n  );\n}\n" },
{ title: "Tela inicial 07", Preview: Example6, code: "import { useState } from 'react';\nimport { Sidebar } from '../components/Sidebar/Sidebar';\n\nexport default function ExemploPage() {\n  const [tela, setTela] = useState(7);\n  return (\n    <div className=\"demo-legacy-sidebar\"><Sidebar telaAtual={tela} onMudarTela={setTela} /><p>Tela ativa: {tela}</p></div>\n  );\n}\n" },
{ title: "Tela inicial 08", Preview: Example7, code: "import { useState } from 'react';\nimport { Sidebar } from '../components/Sidebar/Sidebar';\n\nexport default function ExemploPage() {\n  const [tela, setTela] = useState(8);\n  return (\n    <div className=\"demo-legacy-sidebar\"><Sidebar telaAtual={tela} onMudarTela={setTela} /><p>Tela ativa: {tela}</p></div>\n  );\n}\n" },
{ title: "Tela inicial 09", Preview: Example8, code: "import { useState } from 'react';\nimport { Sidebar } from '../components/Sidebar/Sidebar';\n\nexport default function ExemploPage() {\n  const [tela, setTela] = useState(9);\n  return (\n    <div className=\"demo-legacy-sidebar\"><Sidebar telaAtual={tela} onMudarTela={setTela} /><p>Tela ativa: {tela}</p></div>\n  );\n}\n" },
{ title: "Tela inicial 10", Preview: Example9, code: "import { useState } from 'react';\nimport { Sidebar } from '../components/Sidebar/Sidebar';\n\nexport default function ExemploPage() {\n  const [tela, setTela] = useState(10);\n  return (\n    <div className=\"demo-legacy-sidebar\"><Sidebar telaAtual={tela} onMudarTela={setTela} /><p>Tela ativa: {tela}</p></div>\n  );\n}\n" },
{ title: "Tela inicial 11", Preview: Example10, code: "import { useState } from 'react';\nimport { Sidebar } from '../components/Sidebar/Sidebar';\n\nexport default function ExemploPage() {\n  const [tela, setTela] = useState(11);\n  return (\n    <div className=\"demo-legacy-sidebar\"><Sidebar telaAtual={tela} onMudarTela={setTela} /><p>Tela ativa: {tela}</p></div>\n  );\n}\n" },
{ title: "Tela inicial 12", Preview: Example11, code: "import { useState } from 'react';\nimport { Sidebar } from '../components/Sidebar/Sidebar';\n\nexport default function ExemploPage() {\n  const [tela, setTela] = useState(12);\n  return (\n    <div className=\"demo-legacy-sidebar\"><Sidebar telaAtual={tela} onMudarTela={setTela} /><p>Tela ativa: {tela}</p></div>\n  );\n}\n" },
{ title: "Tela inicial 13", Preview: Example12, code: "import { useState } from 'react';\nimport { Sidebar } from '../components/Sidebar/Sidebar';\n\nexport default function ExemploPage() {\n  const [tela, setTela] = useState(13);\n  return (\n    <div className=\"demo-legacy-sidebar\"><Sidebar telaAtual={tela} onMudarTela={setTela} /><p>Tela ativa: {tela}</p></div>\n  );\n}\n" },
{ title: "Tela inicial 14", Preview: Example13, code: "import { useState } from 'react';\nimport { Sidebar } from '../components/Sidebar/Sidebar';\n\nexport default function ExemploPage() {\n  const [tela, setTela] = useState(14);\n  return (\n    <div className=\"demo-legacy-sidebar\"><Sidebar telaAtual={tela} onMudarTela={setTela} /><p>Tela ativa: {tela}</p></div>\n  );\n}\n" },
{ title: "Tela inicial 15", Preview: Example14, code: "import { useState } from 'react';\nimport { Sidebar } from '../components/Sidebar/Sidebar';\n\nexport default function ExemploPage() {\n  const [tela, setTela] = useState(15);\n  return (\n    <div className=\"demo-legacy-sidebar\"><Sidebar telaAtual={tela} onMudarTela={setTela} /><p>Tela ativa: {tela}</p></div>\n  );\n}\n" },
{ title: "Tela inicial 16", Preview: Example15, code: "import { useState } from 'react';\nimport { Sidebar } from '../components/Sidebar/Sidebar';\n\nexport default function ExemploPage() {\n  const [tela, setTela] = useState(16);\n  return (\n    <div className=\"demo-legacy-sidebar\"><Sidebar telaAtual={tela} onMudarTela={setTela} /><p>Tela ativa: {tela}</p></div>\n  );\n}\n" },
{ title: "CSS · layout geral e navegação superior", Preview: Example16, code: "import '../components/Sidebar/Sidebar.css';\nimport { useState } from 'react';\nimport { logoImage } from '../demos/data';\n\nexport default function ExemploPage() {\n  const [tela, setTela] = useState(1);\n  return (\n    <div className=\"app-layout\" style={{minHeight:0}}><div className=\"main-content\"><div className=\"topbar\"><div className=\"topbar__info\"><span className=\"screen-indicator\">Tela {tela} de 16</span><h3 className=\"topbar__title\">Planejamento</h3></div><div className=\"topbar-actions\"><button className=\"btn-nav\" onClick={() => setTela(t => Math.max(1,t-1))}>Anterior</button><button className=\"btn-nav primary\" onClick={() => setTela(t => Math.min(16,t+1))}>Próxima</button></div></div><div className=\"content-body\"><img className=\"logo-img\" src={logoImage} alt=\"Roamly\"/><p>Conteúdo da tela {tela}.</p></div></div></div>\n  );\n}\n" }
] };
export default page;