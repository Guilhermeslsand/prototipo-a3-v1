import { useState } from 'react';
import { ArrowRight, Plus, Mail, Search, Check, MapPin, Plane, Home } from 'lucide-react';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { Button } from '../components/Button/Button';
import { portrait, logoImage, destination, landscape, groups } from '../demos/data';
import { paths } from '../constants/navegacao';
import { Logo } from '../components/layout/Logo/Logo';
import { useId } from 'react';
import type { CatalogPage } from './types';

function RotaAtual() { const { pathname } = useLocation(); return <p className="demo-route-current">Rota atual: {pathname}</p>; }

function Example0() {
  return (
    <Logo variante="completa" />
  );
}

function Example1() {
  return (
    <Logo variante="completa" nome="Viagem+" />
  );
}

function Example2() {
  return (
    <Logo variante="completa" imagem={logoImage} />
  );
}

function Example3() {
  return (
    <Logo variante="completa" imagem={logoImage} nome="Viagem+" />
  );
}

function Example4() {
  return (
    <Logo variante="compacta" />
  );
}

function Example5() {
  return (
    <Logo variante="compacta" nome="Viagem+" />
  );
}

function Example6() {
  return (
    <Logo variante="compacta" imagem={logoImage} />
  );
}

function Example7() {
  return (
    <Logo variante="compacta" imagem={logoImage} nome="Viagem+" />
  );
}

const page: CatalogPage = { ...{"id": "logo", "name": "Logo", "category": "Layout e navegação", "description": "Marca completa ou compacta, com imagem ou ícone padrão.", "componentPath": "src/components/layout/Logo/Logo.tsx"}, demos: [
{ title: "completa · imagem 0 · nome personalizado 0", Preview: Example0, code: "import { Logo } from '../components/layout/Logo/Logo';\n\nexport default function ExemploPage() {\n  return (\n    <Logo variante=\"completa\" />\n  );\n}\n" },
{ title: "completa · imagem 0 · nome personalizado 1", Preview: Example1, code: "import { Logo } from '../components/layout/Logo/Logo';\n\nexport default function ExemploPage() {\n  return (\n    <Logo variante=\"completa\" nome=\"Viagem+\" />\n  );\n}\n" },
{ title: "completa · imagem 1 · nome personalizado 0", Preview: Example2, code: "import { logoImage } from '../demos/data';\nimport { Logo } from '../components/layout/Logo/Logo';\n\nexport default function ExemploPage() {\n  return (\n    <Logo variante=\"completa\" imagem={logoImage} />\n  );\n}\n" },
{ title: "completa · imagem 1 · nome personalizado 1", Preview: Example3, code: "import { logoImage } from '../demos/data';\nimport { Logo } from '../components/layout/Logo/Logo';\n\nexport default function ExemploPage() {\n  return (\n    <Logo variante=\"completa\" imagem={logoImage} nome=\"Viagem+\" />\n  );\n}\n" },
{ title: "compacta · imagem 0 · nome personalizado 0", Preview: Example4, code: "import { Logo } from '../components/layout/Logo/Logo';\n\nexport default function ExemploPage() {\n  return (\n    <Logo variante=\"compacta\" />\n  );\n}\n" },
{ title: "compacta · imagem 0 · nome personalizado 1", Preview: Example5, code: "import { Logo } from '../components/layout/Logo/Logo';\n\nexport default function ExemploPage() {\n  return (\n    <Logo variante=\"compacta\" nome=\"Viagem+\" />\n  );\n}\n" },
{ title: "compacta · imagem 1 · nome personalizado 0", Preview: Example6, code: "import { logoImage } from '../demos/data';\nimport { Logo } from '../components/layout/Logo/Logo';\n\nexport default function ExemploPage() {\n  return (\n    <Logo variante=\"compacta\" imagem={logoImage} />\n  );\n}\n" },
{ title: "compacta · imagem 1 · nome personalizado 1", Preview: Example7, code: "import { logoImage } from '../demos/data';\nimport { Logo } from '../components/layout/Logo/Logo';\n\nexport default function ExemploPage() {\n  return (\n    <Logo variante=\"compacta\" imagem={logoImage} nome=\"Viagem+\" />\n  );\n}\n" }
] };
export default page;