import { useState } from 'react';
import { ArrowRight, Plus, Mail, Search, Check, MapPin, Plane, Home } from 'lucide-react';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { Button } from '../components/Button/Button';
import { portrait, logoImage, destination, landscape, groups } from '../demos/data';
import { paths } from '../constants/navegacao';
import { Etiqueta } from '../components/Etiqueta/Etiqueta';
import { useId } from 'react';
import type { CatalogPage } from './types';

function RotaAtual() { const { pathname } = useLocation(); return <p className="demo-route-current">Rota atual: {pathname}</p>; }

function Example0() {
  return (
    <Etiqueta variante="neutra">Status</Etiqueta>
  );
}

function Example1() {
  return (
    <Etiqueta variante="neutra" icone={<Check size={14} />}>Status</Etiqueta>
  );
}

function Example2() {
  return (
    <Etiqueta variante="primaria">Status</Etiqueta>
  );
}

function Example3() {
  return (
    <Etiqueta variante="primaria" icone={<Check size={14} />}>Status</Etiqueta>
  );
}

function Example4() {
  return (
    <Etiqueta variante="sucesso">Status</Etiqueta>
  );
}

function Example5() {
  return (
    <Etiqueta variante="sucesso" icone={<Check size={14} />}>Status</Etiqueta>
  );
}

function Example6() {
  return (
    <Etiqueta variante="alerta">Status</Etiqueta>
  );
}

function Example7() {
  return (
    <Etiqueta variante="alerta" icone={<Check size={14} />}>Status</Etiqueta>
  );
}

function Example8() {
  return (
    <Etiqueta variante="perigo">Status</Etiqueta>
  );
}

function Example9() {
  return (
    <Etiqueta variante="perigo" icone={<Check size={14} />}>Status</Etiqueta>
  );
}

function Example10() {
  return (
    <Etiqueta variante="informacao">Status</Etiqueta>
  );
}

function Example11() {
  return (
    <Etiqueta variante="informacao" icone={<Check size={14} />}>Status</Etiqueta>
  );
}

const page: CatalogPage = { ...{"id": "etiqueta", "name": "Etiqueta", "category": "Ações e feedback", "description": "Marcadores semânticos de status, com ou sem ícone.", "componentPath": "src/components/Etiqueta/Etiqueta.tsx"}, demos: [
{ title: "neutra · sem ícone", Preview: Example0, code: "import { Etiqueta } from '../components/Etiqueta/Etiqueta';\n\nexport default function ExemploPage() {\n  return (\n    <Etiqueta variante=\"neutra\">Status</Etiqueta>\n  );\n}\n" },
{ title: "neutra · com ícone", Preview: Example1, code: "import { Check } from 'lucide-react';\nimport { Etiqueta } from '../components/Etiqueta/Etiqueta';\n\nexport default function ExemploPage() {\n  return (\n    <Etiqueta variante=\"neutra\" icone={<Check size={14} />}>Status</Etiqueta>\n  );\n}\n" },
{ title: "primaria · sem ícone", Preview: Example2, code: "import { Etiqueta } from '../components/Etiqueta/Etiqueta';\n\nexport default function ExemploPage() {\n  return (\n    <Etiqueta variante=\"primaria\">Status</Etiqueta>\n  );\n}\n" },
{ title: "primaria · com ícone", Preview: Example3, code: "import { Check } from 'lucide-react';\nimport { Etiqueta } from '../components/Etiqueta/Etiqueta';\n\nexport default function ExemploPage() {\n  return (\n    <Etiqueta variante=\"primaria\" icone={<Check size={14} />}>Status</Etiqueta>\n  );\n}\n" },
{ title: "sucesso · sem ícone", Preview: Example4, code: "import { Etiqueta } from '../components/Etiqueta/Etiqueta';\n\nexport default function ExemploPage() {\n  return (\n    <Etiqueta variante=\"sucesso\">Status</Etiqueta>\n  );\n}\n" },
{ title: "sucesso · com ícone", Preview: Example5, code: "import { Check } from 'lucide-react';\nimport { Etiqueta } from '../components/Etiqueta/Etiqueta';\n\nexport default function ExemploPage() {\n  return (\n    <Etiqueta variante=\"sucesso\" icone={<Check size={14} />}>Status</Etiqueta>\n  );\n}\n" },
{ title: "alerta · sem ícone", Preview: Example6, code: "import { Etiqueta } from '../components/Etiqueta/Etiqueta';\n\nexport default function ExemploPage() {\n  return (\n    <Etiqueta variante=\"alerta\">Status</Etiqueta>\n  );\n}\n" },
{ title: "alerta · com ícone", Preview: Example7, code: "import { Check } from 'lucide-react';\nimport { Etiqueta } from '../components/Etiqueta/Etiqueta';\n\nexport default function ExemploPage() {\n  return (\n    <Etiqueta variante=\"alerta\" icone={<Check size={14} />}>Status</Etiqueta>\n  );\n}\n" },
{ title: "perigo · sem ícone", Preview: Example8, code: "import { Etiqueta } from '../components/Etiqueta/Etiqueta';\n\nexport default function ExemploPage() {\n  return (\n    <Etiqueta variante=\"perigo\">Status</Etiqueta>\n  );\n}\n" },
{ title: "perigo · com ícone", Preview: Example9, code: "import { Check } from 'lucide-react';\nimport { Etiqueta } from '../components/Etiqueta/Etiqueta';\n\nexport default function ExemploPage() {\n  return (\n    <Etiqueta variante=\"perigo\" icone={<Check size={14} />}>Status</Etiqueta>\n  );\n}\n" },
{ title: "informacao · sem ícone", Preview: Example10, code: "import { Etiqueta } from '../components/Etiqueta/Etiqueta';\n\nexport default function ExemploPage() {\n  return (\n    <Etiqueta variante=\"informacao\">Status</Etiqueta>\n  );\n}\n" },
{ title: "informacao · com ícone", Preview: Example11, code: "import { Check } from 'lucide-react';\nimport { Etiqueta } from '../components/Etiqueta/Etiqueta';\n\nexport default function ExemploPage() {\n  return (\n    <Etiqueta variante=\"informacao\" icone={<Check size={14} />}>Status</Etiqueta>\n  );\n}\n" }
] };
export default page;