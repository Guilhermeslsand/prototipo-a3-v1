import { useState } from 'react';
import { ArrowRight, Plus, Mail, Search, Check, MapPin, Plane, Home } from 'lucide-react';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { Button } from '../components/Button/Button';
import { portrait, logoImage, destination, landscape, groups } from '../demos/data';
import { paths } from '../constants/navegacao';
import { ItemNav } from '../components/layout/ItemNav/ItemNav';
import { useId } from 'react';
import type { CatalogPage } from './types';

function RotaAtual() { const { pathname } = useLocation(); return <p className="demo-route-current">Rota atual: {pathname}</p>; }

function Example0() {
  return (
    <MemoryRouter initialEntries={["/demo"]}>
      <ItemNav item={groups[0].itens[0]} ativo={false} recolhido={false} />
      <RotaAtual />
    </MemoryRouter>
  );
}

function Example1() {
  return (
    <MemoryRouter initialEntries={["/demo"]}>
      <ItemNav item={groups[0].itens[0]} ativo={false} recolhido={true} />
      <RotaAtual />
    </MemoryRouter>
  );
}

function Example2() {
  return (
    <MemoryRouter initialEntries={["/demo"]}>
      <ItemNav item={groups[0].itens[0]} ativo={true} recolhido={false} />
      <RotaAtual />
    </MemoryRouter>
  );
}

function Example3() {
  return (
    <MemoryRouter initialEntries={["/demo"]}>
      <ItemNav item={groups[0].itens[0]} ativo={true} recolhido={true} />
      <RotaAtual />
    </MemoryRouter>
  );
}

const page: CatalogPage = { ...{"id": "item-nav", "name": "ItemNav", "category": "Layout e navegação", "description": "Item de navegação com estados ativo/inativo e expandido/recolhido.", "componentPath": "src/components/layout/ItemNav/ItemNav.tsx"}, demos: [
{ title: "Ativo 0 · recolhido 0", Preview: Example0, code: "import { MemoryRouter, useLocation } from 'react-router-dom';\nimport { groups } from '../demos/data';\nimport { ItemNav } from '../components/layout/ItemNav/ItemNav';\n\nfunction RotaAtual() {\n  const { pathname } = useLocation();\n  return <p style={{marginTop: 12, fontSize: 12}}>Rota atual: {pathname}</p>;\n}\n\nexport default function ExemploPage() {\n  return (\n    <MemoryRouter initialEntries={[\"/demo\"]}>\n      <ItemNav item={groups[0].itens[0]} ativo={false} recolhido={false} />\n      <RotaAtual />\n    </MemoryRouter>\n  );\n}\n" },
{ title: "Ativo 0 · recolhido 1", Preview: Example1, code: "import { MemoryRouter, useLocation } from 'react-router-dom';\nimport { groups } from '../demos/data';\nimport { ItemNav } from '../components/layout/ItemNav/ItemNav';\n\nfunction RotaAtual() {\n  const { pathname } = useLocation();\n  return <p style={{marginTop: 12, fontSize: 12}}>Rota atual: {pathname}</p>;\n}\n\nexport default function ExemploPage() {\n  return (\n    <MemoryRouter initialEntries={[\"/demo\"]}>\n      <ItemNav item={groups[0].itens[0]} ativo={false} recolhido={true} />\n      <RotaAtual />\n    </MemoryRouter>\n  );\n}\n" },
{ title: "Ativo 1 · recolhido 0", Preview: Example2, code: "import { MemoryRouter, useLocation } from 'react-router-dom';\nimport { groups } from '../demos/data';\nimport { ItemNav } from '../components/layout/ItemNav/ItemNav';\n\nfunction RotaAtual() {\n  const { pathname } = useLocation();\n  return <p style={{marginTop: 12, fontSize: 12}}>Rota atual: {pathname}</p>;\n}\n\nexport default function ExemploPage() {\n  return (\n    <MemoryRouter initialEntries={[\"/demo\"]}>\n      <ItemNav item={groups[0].itens[0]} ativo={true} recolhido={false} />\n      <RotaAtual />\n    </MemoryRouter>\n  );\n}\n" },
{ title: "Ativo 1 · recolhido 1", Preview: Example3, code: "import { MemoryRouter, useLocation } from 'react-router-dom';\nimport { groups } from '../demos/data';\nimport { ItemNav } from '../components/layout/ItemNav/ItemNav';\n\nfunction RotaAtual() {\n  const { pathname } = useLocation();\n  return <p style={{marginTop: 12, fontSize: 12}}>Rota atual: {pathname}</p>;\n}\n\nexport default function ExemploPage() {\n  return (\n    <MemoryRouter initialEntries={[\"/demo\"]}>\n      <ItemNav item={groups[0].itens[0]} ativo={true} recolhido={true} />\n      <RotaAtual />\n    </MemoryRouter>\n  );\n}\n" }
] };
export default page;