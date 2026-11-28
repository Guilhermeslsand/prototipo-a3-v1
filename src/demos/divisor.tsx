import { useState } from 'react';
import { ArrowRight, Plus, Mail, Search, Check, MapPin, Plane, Home } from 'lucide-react';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { Button } from '../components/Button/Button';
import { portrait, logoImage, destination, landscape, groups } from '../demos/data';
import { paths } from '../constants/navegacao';
import { Divisor } from '../components/Divisor/Divisor';
import { useId } from 'react';
import type { CatalogPage } from './types';

function RotaAtual() { const { pathname } = useLocation(); return <p className="demo-route-current">Rota atual: {pathname}</p>; }

function Example0() {
  return (
    <><p>Antes</p><Divisor /><p>Depois</p></>
  );
}

function Example1() {
  return (
    <><p>Antes</p><Divisor decorativo /><p>Depois</p></>
  );
}

function Example2() {
  return (
    <><p>Antes</p><Divisor texto="ou" /><p>Depois</p></>
  );
}

function Example3() {
  return (
    <><p>Antes</p><Divisor texto="ou" decorativo /><p>Depois</p></>
  );
}

const page: CatalogPage = { ...{"id": "divisor", "name": "Divisor", "category": "Layout e navegação", "description": "Separação de conteúdo com texto e opção decorativa.", "componentPath": "src/components/Divisor/Divisor.tsx"}, demos: [
{ title: "Texto 0 · decorativo 0", Preview: Example0, code: "import { Divisor } from '../components/Divisor/Divisor';\n\nexport default function ExemploPage() {\n  return (\n    <><p>Antes</p><Divisor /><p>Depois</p></>\n  );\n}\n" },
{ title: "Texto 0 · decorativo 1", Preview: Example1, code: "import { Divisor } from '../components/Divisor/Divisor';\n\nexport default function ExemploPage() {\n  return (\n    <><p>Antes</p><Divisor decorativo /><p>Depois</p></>\n  );\n}\n" },
{ title: "Texto 1 · decorativo 0", Preview: Example2, code: "import { Divisor } from '../components/Divisor/Divisor';\n\nexport default function ExemploPage() {\n  return (\n    <><p>Antes</p><Divisor texto=\"ou\" /><p>Depois</p></>\n  );\n}\n" },
{ title: "Texto 1 · decorativo 1", Preview: Example3, code: "import { Divisor } from '../components/Divisor/Divisor';\n\nexport default function ExemploPage() {\n  return (\n    <><p>Antes</p><Divisor texto=\"ou\" decorativo /><p>Depois</p></>\n  );\n}\n" }
] };
export default page;