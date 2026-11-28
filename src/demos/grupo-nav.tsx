import { useState } from 'react';
import { ArrowRight, Plus, Mail, Search, Check, MapPin, Plane, Home } from 'lucide-react';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { Button } from '../components/Button/Button';
import { portrait, logoImage, destination, landscape, groups } from '../demos/data';
import { paths } from '../constants/navegacao';
import { GrupoNav } from '../components/layout/GrupoNav/GrupoNav';
import { useId } from 'react';
import type { CatalogPage } from './types';

function RotaAtual() { const { pathname } = useLocation(); return <p className="demo-route-current">Rota atual: {pathname}</p>; }

function Example0() {
  return (
    <MemoryRouter initialEntries={["/demo"]}>
      <GrupoNav grupo={groups[0]} caminhoAtual="/trip" recolhido={false} />
      <RotaAtual />
    </MemoryRouter>
  );
}

function Example1() {
  return (
    <MemoryRouter initialEntries={["/demo"]}>
      <GrupoNav grupo={groups[0]} caminhoAtual="/trip/details" recolhido={false} />
      <RotaAtual />
    </MemoryRouter>
  );
}

function Example2() {
  return (
    <MemoryRouter initialEntries={["/demo"]}>
      <GrupoNav grupo={groups[0]} caminhoAtual="/destinations" recolhido={false} />
      <RotaAtual />
    </MemoryRouter>
  );
}

function Example3() {
  return (
    <MemoryRouter initialEntries={["/demo"]}>
      <GrupoNav grupo={groups[0]} caminhoAtual="/nao-encontrado" recolhido={false} />
      <RotaAtual />
    </MemoryRouter>
  );
}

function Example4() {
  return (
    <MemoryRouter initialEntries={["/demo"]}>
      <GrupoNav grupo={groups[0]} caminhoAtual="/trip" recolhido={true} />
      <RotaAtual />
    </MemoryRouter>
  );
}

function Example5() {
  return (
    <MemoryRouter initialEntries={["/demo"]}>
      <GrupoNav grupo={groups[0]} caminhoAtual="/trip/details" recolhido={true} />
      <RotaAtual />
    </MemoryRouter>
  );
}

function Example6() {
  return (
    <MemoryRouter initialEntries={["/demo"]}>
      <GrupoNav grupo={groups[0]} caminhoAtual="/destinations" recolhido={true} />
      <RotaAtual />
    </MemoryRouter>
  );
}

function Example7() {
  return (
    <MemoryRouter initialEntries={["/demo"]}>
      <GrupoNav grupo={groups[0]} caminhoAtual="/nao-encontrado" recolhido={true} />
      <RotaAtual />
    </MemoryRouter>
  );
}

function Example8() {
  return (
    <MemoryRouter initialEntries={["/demo"]}>
      <GrupoNav grupo={{id:"vazio",titulo:"Sem itens",itens:[]}} caminhoAtual="/demo" recolhido={false} />
      <RotaAtual />
    </MemoryRouter>
  );
}

const page: CatalogPage = { ...{"id": "grupo-nav", "name": "GrupoNav", "category": "Layout e navegação", "description": "Agrupamento de itens com estado expandido, recolhido e rotas relacionadas.", "componentPath": "src/components/layout/GrupoNav/GrupoNav.tsx"}, demos: [
{ title: "Expandido · /trip", Preview: Example0, code: "import { MemoryRouter, useLocation } from 'react-router-dom';\nimport { groups } from '../demos/data';\nimport { GrupoNav } from '../components/layout/GrupoNav/GrupoNav';\n\nfunction RotaAtual() {\n  const { pathname } = useLocation();\n  return <p style={{marginTop: 12, fontSize: 12}}>Rota atual: {pathname}</p>;\n}\n\nexport default function ExemploPage() {\n  return (\n    <MemoryRouter initialEntries={[\"/demo\"]}>\n      <GrupoNav grupo={groups[0]} caminhoAtual=\"/trip\" recolhido={false} />\n      <RotaAtual />\n    </MemoryRouter>\n  );\n}\n" },
{ title: "Expandido · /trip/details", Preview: Example1, code: "import { MemoryRouter, useLocation } from 'react-router-dom';\nimport { groups } from '../demos/data';\nimport { GrupoNav } from '../components/layout/GrupoNav/GrupoNav';\n\nfunction RotaAtual() {\n  const { pathname } = useLocation();\n  return <p style={{marginTop: 12, fontSize: 12}}>Rota atual: {pathname}</p>;\n}\n\nexport default function ExemploPage() {\n  return (\n    <MemoryRouter initialEntries={[\"/demo\"]}>\n      <GrupoNav grupo={groups[0]} caminhoAtual=\"/trip/details\" recolhido={false} />\n      <RotaAtual />\n    </MemoryRouter>\n  );\n}\n" },
{ title: "Expandido · /destinations", Preview: Example2, code: "import { MemoryRouter, useLocation } from 'react-router-dom';\nimport { groups } from '../demos/data';\nimport { GrupoNav } from '../components/layout/GrupoNav/GrupoNav';\n\nfunction RotaAtual() {\n  const { pathname } = useLocation();\n  return <p style={{marginTop: 12, fontSize: 12}}>Rota atual: {pathname}</p>;\n}\n\nexport default function ExemploPage() {\n  return (\n    <MemoryRouter initialEntries={[\"/demo\"]}>\n      <GrupoNav grupo={groups[0]} caminhoAtual=\"/destinations\" recolhido={false} />\n      <RotaAtual />\n    </MemoryRouter>\n  );\n}\n" },
{ title: "Expandido · /nao-encontrado", Preview: Example3, code: "import { MemoryRouter, useLocation } from 'react-router-dom';\nimport { groups } from '../demos/data';\nimport { GrupoNav } from '../components/layout/GrupoNav/GrupoNav';\n\nfunction RotaAtual() {\n  const { pathname } = useLocation();\n  return <p style={{marginTop: 12, fontSize: 12}}>Rota atual: {pathname}</p>;\n}\n\nexport default function ExemploPage() {\n  return (\n    <MemoryRouter initialEntries={[\"/demo\"]}>\n      <GrupoNav grupo={groups[0]} caminhoAtual=\"/nao-encontrado\" recolhido={false} />\n      <RotaAtual />\n    </MemoryRouter>\n  );\n}\n" },
{ title: "Recolhido · /trip", Preview: Example4, code: "import { MemoryRouter, useLocation } from 'react-router-dom';\nimport { groups } from '../demos/data';\nimport { GrupoNav } from '../components/layout/GrupoNav/GrupoNav';\n\nfunction RotaAtual() {\n  const { pathname } = useLocation();\n  return <p style={{marginTop: 12, fontSize: 12}}>Rota atual: {pathname}</p>;\n}\n\nexport default function ExemploPage() {\n  return (\n    <MemoryRouter initialEntries={[\"/demo\"]}>\n      <GrupoNav grupo={groups[0]} caminhoAtual=\"/trip\" recolhido={true} />\n      <RotaAtual />\n    </MemoryRouter>\n  );\n}\n" },
{ title: "Recolhido · /trip/details", Preview: Example5, code: "import { MemoryRouter, useLocation } from 'react-router-dom';\nimport { groups } from '../demos/data';\nimport { GrupoNav } from '../components/layout/GrupoNav/GrupoNav';\n\nfunction RotaAtual() {\n  const { pathname } = useLocation();\n  return <p style={{marginTop: 12, fontSize: 12}}>Rota atual: {pathname}</p>;\n}\n\nexport default function ExemploPage() {\n  return (\n    <MemoryRouter initialEntries={[\"/demo\"]}>\n      <GrupoNav grupo={groups[0]} caminhoAtual=\"/trip/details\" recolhido={true} />\n      <RotaAtual />\n    </MemoryRouter>\n  );\n}\n" },
{ title: "Recolhido · /destinations", Preview: Example6, code: "import { MemoryRouter, useLocation } from 'react-router-dom';\nimport { groups } from '../demos/data';\nimport { GrupoNav } from '../components/layout/GrupoNav/GrupoNav';\n\nfunction RotaAtual() {\n  const { pathname } = useLocation();\n  return <p style={{marginTop: 12, fontSize: 12}}>Rota atual: {pathname}</p>;\n}\n\nexport default function ExemploPage() {\n  return (\n    <MemoryRouter initialEntries={[\"/demo\"]}>\n      <GrupoNav grupo={groups[0]} caminhoAtual=\"/destinations\" recolhido={true} />\n      <RotaAtual />\n    </MemoryRouter>\n  );\n}\n" },
{ title: "Recolhido · /nao-encontrado", Preview: Example7, code: "import { MemoryRouter, useLocation } from 'react-router-dom';\nimport { groups } from '../demos/data';\nimport { GrupoNav } from '../components/layout/GrupoNav/GrupoNav';\n\nfunction RotaAtual() {\n  const { pathname } = useLocation();\n  return <p style={{marginTop: 12, fontSize: 12}}>Rota atual: {pathname}</p>;\n}\n\nexport default function ExemploPage() {\n  return (\n    <MemoryRouter initialEntries={[\"/demo\"]}>\n      <GrupoNav grupo={groups[0]} caminhoAtual=\"/nao-encontrado\" recolhido={true} />\n      <RotaAtual />\n    </MemoryRouter>\n  );\n}\n" },
{ title: "Grupo sem itens", Preview: Example8, code: "import { MemoryRouter, useLocation } from 'react-router-dom';\nimport { GrupoNav } from '../components/layout/GrupoNav/GrupoNav';\n\nfunction RotaAtual() {\n  const { pathname } = useLocation();\n  return <p style={{marginTop: 12, fontSize: 12}}>Rota atual: {pathname}</p>;\n}\n\nexport default function ExemploPage() {\n  return (\n    <MemoryRouter initialEntries={[\"/demo\"]}>\n      <GrupoNav grupo={{id:\"vazio\",titulo:\"Sem itens\",itens:[]}} caminhoAtual=\"/demo\" recolhido={false} />\n      <RotaAtual />\n    </MemoryRouter>\n  );\n}\n" }
] };
export default page;