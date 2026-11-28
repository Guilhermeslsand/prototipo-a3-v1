import { useState } from 'react';
import { ArrowRight, Plus, Mail, Search, Check, MapPin, Plane, Home } from 'lucide-react';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { Button } from '../components/Button/Button';
import { portrait, logoImage, destination, landscape, groups } from '../demos/data';
import { paths } from '../constants/navegacao';
import { PlanningSteps } from '../components/PlanningSteps/PlanningSteps';
import { useId } from 'react';
import type { CatalogPage } from './types';

function RotaAtual() { const { pathname } = useLocation(); return <p className="demo-route-current">Rota atual: {pathname}</p>; }

function Example0() {
  return (
    <MemoryRouter initialEntries={["/demo"]}>
      <PlanningSteps step={paths.trip} />
      <RotaAtual />
    </MemoryRouter>
  );
}

function Example1() {
  return (
    <MemoryRouter initialEntries={["/demo"]}>
      <PlanningSteps step={paths.preferences} />
      <RotaAtual />
    </MemoryRouter>
  );
}

function Example2() {
  return (
    <MemoryRouter initialEntries={["/demo"]}>
      <PlanningSteps step={paths.destinations} />
      <RotaAtual />
    </MemoryRouter>
  );
}

function Example3() {
  return (
    <MemoryRouter initialEntries={["/demo"]}>
      <PlanningSteps step={"/inexistente"} />
      <RotaAtual />
    </MemoryRouter>
  );
}

const page: CatalogPage = { ...{"id": "planning-steps", "name": "PlanningSteps", "category": "Dados e viagem", "description": "Etapas predefinidas de planejamento de viagem.", "componentPath": "src/components/PlanningSteps/PlanningSteps.tsx"}, demos: [
{ title: "Dados da viagem", Preview: Example0, code: "import { MemoryRouter, useLocation } from 'react-router-dom';\nimport { paths } from '../constants/navegacao';\nimport { PlanningSteps } from '../components/PlanningSteps/PlanningSteps';\n\nfunction RotaAtual() {\n  const { pathname } = useLocation();\n  return <p style={{marginTop: 12, fontSize: 12}}>Rota atual: {pathname}</p>;\n}\n\nexport default function ExemploPage() {\n  return (\n    <MemoryRouter initialEntries={[\"/demo\"]}>\n      <PlanningSteps step={paths.trip} />\n      <RotaAtual />\n    </MemoryRouter>\n  );\n}\n" },
{ title: "Preferências", Preview: Example1, code: "import { MemoryRouter, useLocation } from 'react-router-dom';\nimport { paths } from '../constants/navegacao';\nimport { PlanningSteps } from '../components/PlanningSteps/PlanningSteps';\n\nfunction RotaAtual() {\n  const { pathname } = useLocation();\n  return <p style={{marginTop: 12, fontSize: 12}}>Rota atual: {pathname}</p>;\n}\n\nexport default function ExemploPage() {\n  return (\n    <MemoryRouter initialEntries={[\"/demo\"]}>\n      <PlanningSteps step={paths.preferences} />\n      <RotaAtual />\n    </MemoryRouter>\n  );\n}\n" },
{ title: "Sugestões", Preview: Example2, code: "import { MemoryRouter, useLocation } from 'react-router-dom';\nimport { paths } from '../constants/navegacao';\nimport { PlanningSteps } from '../components/PlanningSteps/PlanningSteps';\n\nfunction RotaAtual() {\n  const { pathname } = useLocation();\n  return <p style={{marginTop: 12, fontSize: 12}}>Rota atual: {pathname}</p>;\n}\n\nexport default function ExemploPage() {\n  return (\n    <MemoryRouter initialEntries={[\"/demo\"]}>\n      <PlanningSteps step={paths.destinations} />\n      <RotaAtual />\n    </MemoryRouter>\n  );\n}\n" },
{ title: "ID inexistente", Preview: Example3, code: "import { MemoryRouter, useLocation } from 'react-router-dom';\nimport { PlanningSteps } from '../components/PlanningSteps/PlanningSteps';\n\nfunction RotaAtual() {\n  const { pathname } = useLocation();\n  return <p style={{marginTop: 12, fontSize: 12}}>Rota atual: {pathname}</p>;\n}\n\nexport default function ExemploPage() {\n  return (\n    <MemoryRouter initialEntries={[\"/demo\"]}>\n      <PlanningSteps step={\"/inexistente\"} />\n      <RotaAtual />\n    </MemoryRouter>\n  );\n}\n" }
] };
export default page;