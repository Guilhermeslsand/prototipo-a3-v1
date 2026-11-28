import { useState } from 'react';
import { ArrowRight, Plus, Mail, Search, Check, MapPin, Plane, Home } from 'lucide-react';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { Button } from '../components/Button/Button';
import { portrait, logoImage, destination, landscape, groups } from '../demos/data';
import { paths } from '../constants/navegacao';
import { DestinationCard } from '../components/DestinationCard/DestinationCard';
import { useId } from 'react';
import type { CatalogPage } from './types';

function RotaAtual() { const { pathname } = useLocation(); return <p className="demo-route-current">Rota atual: {pathname}</p>; }

function Example0() {
  const [selecionado, setSelecionado] = useState(false);
  return (
    <DestinationCard destination={destination} recommended={false} selected={selecionado} onSelect={() => setSelecionado(s => !s)} />
  );
}

function Example1() {
  const [selecionado, setSelecionado] = useState(true);
  return (
    <DestinationCard destination={destination} recommended={false} selected={selecionado} onSelect={() => setSelecionado(s => !s)} />
  );
}

function Example2() {
  const [selecionado, setSelecionado] = useState(false);
  return (
    <DestinationCard destination={destination} recommended={true} selected={selecionado} onSelect={() => setSelecionado(s => !s)} />
  );
}

function Example3() {
  const [selecionado, setSelecionado] = useState(true);
  return (
    <DestinationCard destination={destination} recommended={true} selected={selecionado} onSelect={() => setSelecionado(s => !s)} />
  );
}

const page: CatalogPage = { ...{"id": "destino", "name": "DestinationCard", "category": "Dados e viagem", "description": "Cartão especializado para destinos com recomendação e seleção.", "componentPath": "src/components/DestinationCard/DestinationCard.tsx"}, demos: [
{ title: "Recomendado 0 · selecionado inicial 0", Preview: Example0, code: "import { useState } from 'react';\nimport { destination } from '../demos/data';\nimport { DestinationCard } from '../components/DestinationCard/DestinationCard';\n\nexport default function ExemploPage() {\n  const [selecionado, setSelecionado] = useState(false);\n  return (\n    <DestinationCard destination={destination} recommended={false} selected={selecionado} onSelect={() => setSelecionado(s => !s)} />\n  );\n}\n" },
{ title: "Recomendado 0 · selecionado inicial 1", Preview: Example1, code: "import { useState } from 'react';\nimport { destination } from '../demos/data';\nimport { DestinationCard } from '../components/DestinationCard/DestinationCard';\n\nexport default function ExemploPage() {\n  const [selecionado, setSelecionado] = useState(true);\n  return (\n    <DestinationCard destination={destination} recommended={false} selected={selecionado} onSelect={() => setSelecionado(s => !s)} />\n  );\n}\n" },
{ title: "Recomendado 1 · selecionado inicial 0", Preview: Example2, code: "import { useState } from 'react';\nimport { destination } from '../demos/data';\nimport { DestinationCard } from '../components/DestinationCard/DestinationCard';\n\nexport default function ExemploPage() {\n  const [selecionado, setSelecionado] = useState(false);\n  return (\n    <DestinationCard destination={destination} recommended={true} selected={selecionado} onSelect={() => setSelecionado(s => !s)} />\n  );\n}\n" },
{ title: "Recomendado 1 · selecionado inicial 1", Preview: Example3, code: "import { useState } from 'react';\nimport { destination } from '../demos/data';\nimport { DestinationCard } from '../components/DestinationCard/DestinationCard';\n\nexport default function ExemploPage() {\n  const [selecionado, setSelecionado] = useState(true);\n  return (\n    <DestinationCard destination={destination} recommended={true} selected={selecionado} onSelect={() => setSelecionado(s => !s)} />\n  );\n}\n" }
] };
export default page;