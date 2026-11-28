import { useState } from 'react';
import { ArrowRight, Plus, Mail, Search, Check, MapPin, Plane, Home } from 'lucide-react';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { Button } from '../components/Button/Button';
import { portrait, logoImage, destination, landscape, groups } from '../demos/data';
import { paths } from '../constants/navegacao';
import { Grid } from '../components/Grid/Grid';
import { useId } from 'react';
import type { CatalogPage } from './types';

function RotaAtual() { const { pathname } = useLocation(); return <p className="demo-route-current">Rota atual: {pathname}</p>; }

function Example0() {
  return (
    <Grid />
  );
}

function Example1() {
  return (
    <div className="container"><div className="grid-2">{Array.from({length: 2}, (_, i) => <div className="demo-tile" key={i}>Coluna {i + 1}</div>)}</div></div>
  );
}

function Example2() {
  return (
    <div className="container"><div className="grid-3">{Array.from({length: 3}, (_, i) => <div className="demo-tile" key={i}>Coluna {i + 1}</div>)}</div></div>
  );
}

function Example3() {
  return (
    <div className="container"><div className="grid-4">{Array.from({length: 4}, (_, i) => <div className="demo-tile" key={i}>Coluna {i + 1}</div>)}</div></div>
  );
}

const page: CatalogPage = { ...{"id": "grid", "name": "Grid", "category": "Layout e navegação", "description": "Container centralizado e grades responsivas de duas, três e quatro colunas.", "componentPath": "src/components/Grid/Grid.tsx", "note": "O Grid.tsx é um placeholder. As grades reais são classes CSS."}, demos: [
{ title: "Componente original", Preview: Example0, code: "import { Grid } from '../components/Grid/Grid';\n\nexport default function ExemploPage() {\n  return (\n    <Grid />\n  );\n}\n" },
{ title: "CSS · grid-2", Preview: Example1, code: "import '../components/Grid/Grid.css';\n\n\nexport default function ExemploPage() {\n  return (\n    <div className=\"container\"><div className=\"grid-2\">{Array.from({length: 2}, (_, i) => <div className=\"demo-tile\" key={i}>Coluna {i + 1}</div>)}</div></div>\n  );\n}\n" },
{ title: "CSS · grid-3", Preview: Example2, code: "import '../components/Grid/Grid.css';\n\n\nexport default function ExemploPage() {\n  return (\n    <div className=\"container\"><div className=\"grid-3\">{Array.from({length: 3}, (_, i) => <div className=\"demo-tile\" key={i}>Coluna {i + 1}</div>)}</div></div>\n  );\n}\n" },
{ title: "CSS · grid-4", Preview: Example3, code: "import '../components/Grid/Grid.css';\n\n\nexport default function ExemploPage() {\n  return (\n    <div className=\"container\"><div className=\"grid-4\">{Array.from({length: 4}, (_, i) => <div className=\"demo-tile\" key={i}>Coluna {i + 1}</div>)}</div></div>\n  );\n}\n" }
] };
export default page;