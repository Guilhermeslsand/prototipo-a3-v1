import { useState } from 'react';
import { ArrowRight, Plus, Mail, Search, Check, MapPin, Plane, Home } from 'lucide-react';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { Button } from '../components/Button/Button';
import { portrait, logoImage, destination, landscape, groups } from '../demos/data';
import { paths } from '../constants/navegacao';
import { PriceRow } from '../components/PriceRow/PriceRow';
import { useId } from 'react';
import type { CatalogPage } from './types';

function RotaAtual() { const { pathname } = useLocation(); return <p className="demo-route-current">Rota atual: {pathname}</p>; }

function Example0() {
  return (
    <PriceRow label="Hospedagem" value={1290.5} />
  );
}

function Example1() {
  return (
    <PriceRow label="Hospedagem" value={0} />
  );
}

function Example2() {
  return (
    <PriceRow label="Hospedagem" value={-100} />
  );
}

function Example3() {
  return (
    <PriceRow label="Total" value={1290.5} total />
  );
}

function Example4() {
  return (
    <PriceRow label="Total" value={0} total />
  );
}

function Example5() {
  return (
    <PriceRow label="Total" value={-100} total />
  );
}

const page: CatalogPage = { ...{"id": "price-row", "name": "PriceRow", "category": "Dados e viagem", "description": "Linha de preço formatada em reais, normal ou total.", "componentPath": "src/components/PriceRow/PriceRow.tsx"}, demos: [
{ title: "Linha · 1290.5", Preview: Example0, code: "import { PriceRow } from '../components/PriceRow/PriceRow';\n\nexport default function ExemploPage() {\n  return (\n    <PriceRow label=\"Hospedagem\" value={1290.5} />\n  );\n}\n" },
{ title: "Linha · 0", Preview: Example1, code: "import { PriceRow } from '../components/PriceRow/PriceRow';\n\nexport default function ExemploPage() {\n  return (\n    <PriceRow label=\"Hospedagem\" value={0} />\n  );\n}\n" },
{ title: "Linha · -100", Preview: Example2, code: "import { PriceRow } from '../components/PriceRow/PriceRow';\n\nexport default function ExemploPage() {\n  return (\n    <PriceRow label=\"Hospedagem\" value={-100} />\n  );\n}\n" },
{ title: "Total · 1290.5", Preview: Example3, code: "import { PriceRow } from '../components/PriceRow/PriceRow';\n\nexport default function ExemploPage() {\n  return (\n    <PriceRow label=\"Total\" value={1290.5} total />\n  );\n}\n" },
{ title: "Total · 0", Preview: Example4, code: "import { PriceRow } from '../components/PriceRow/PriceRow';\n\nexport default function ExemploPage() {\n  return (\n    <PriceRow label=\"Total\" value={0} total />\n  );\n}\n" },
{ title: "Total · -100", Preview: Example5, code: "import { PriceRow } from '../components/PriceRow/PriceRow';\n\nexport default function ExemploPage() {\n  return (\n    <PriceRow label=\"Total\" value={-100} total />\n  );\n}\n" }
] };
export default page;