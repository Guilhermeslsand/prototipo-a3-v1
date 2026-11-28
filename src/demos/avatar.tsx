import { useState } from 'react';
import { ArrowRight, Plus, Mail, Search, Check, MapPin, Plane, Home } from 'lucide-react';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { Button } from '../components/Button/Button';
import { portrait, logoImage, destination, landscape, groups } from '../demos/data';
import { paths } from '../constants/navegacao';
import { Avatar } from '../components/Avatar/Avatar';
import { useId } from 'react';
import type { CatalogPage } from './types';

function RotaAtual() { const { pathname } = useLocation(); return <p className="demo-route-current">Rota atual: {pathname}</p>; }

function Example0() {
  return (
    <Avatar tamanho="pequeno" nome="Ana Lima" imagem={portrait} />
  );
}

function Example1() {
  return (
    <Avatar tamanho="pequeno" nome="Ana Lima" />
  );
}

function Example2() {
  return (
    <Avatar tamanho="pequeno" nome="Ana" />
  );
}

function Example3() {
  return (
    <Avatar tamanho="pequeno"  />
  );
}

function Example4() {
  return (
    <Avatar tamanho="pequeno" nome="Ana Lima" imagem="data:image/png;base64,invalid" />
  );
}

function Example5() {
  return (
    <Avatar tamanho="pequeno" imagem="data:image/png;base64,invalid" />
  );
}

function Example6() {
  return (
    <Avatar tamanho="medio" nome="Ana Lima" imagem={portrait} />
  );
}

function Example7() {
  return (
    <Avatar tamanho="medio" nome="Ana Lima" />
  );
}

function Example8() {
  return (
    <Avatar tamanho="medio" nome="Ana" />
  );
}

function Example9() {
  return (
    <Avatar tamanho="medio"  />
  );
}

function Example10() {
  return (
    <Avatar tamanho="medio" nome="Ana Lima" imagem="data:image/png;base64,invalid" />
  );
}

function Example11() {
  return (
    <Avatar tamanho="medio" imagem="data:image/png;base64,invalid" />
  );
}

function Example12() {
  return (
    <Avatar tamanho="grande" nome="Ana Lima" imagem={portrait} />
  );
}

function Example13() {
  return (
    <Avatar tamanho="grande" nome="Ana Lima" />
  );
}

function Example14() {
  return (
    <Avatar tamanho="grande" nome="Ana" />
  );
}

function Example15() {
  return (
    <Avatar tamanho="grande"  />
  );
}

function Example16() {
  return (
    <Avatar tamanho="grande" nome="Ana Lima" imagem="data:image/png;base64,invalid" />
  );
}

function Example17() {
  return (
    <Avatar tamanho="grande" imagem="data:image/png;base64,invalid" />
  );
}

const page: CatalogPage = { ...{"id": "avatar", "name": "Avatar", "category": "Ações e feedback", "description": "Imagem, iniciais e fallback de usuário em três tamanhos.", "componentPath": "src/components/Avatar/Avatar.tsx"}, demos: [
{ title: "pequeno · imagem", Preview: Example0, code: "import { portrait } from '../demos/data';\nimport { Avatar } from '../components/Avatar/Avatar';\n\nexport default function ExemploPage() {\n  return (\n    <Avatar tamanho=\"pequeno\" nome=\"Ana Lima\" imagem={portrait} />\n  );\n}\n" },
{ title: "pequeno · iniciais", Preview: Example1, code: "import { Avatar } from '../components/Avatar/Avatar';\n\nexport default function ExemploPage() {\n  return (\n    <Avatar tamanho=\"pequeno\" nome=\"Ana Lima\" />\n  );\n}\n" },
{ title: "pequeno · nome único", Preview: Example2, code: "import { Avatar } from '../components/Avatar/Avatar';\n\nexport default function ExemploPage() {\n  return (\n    <Avatar tamanho=\"pequeno\" nome=\"Ana\" />\n  );\n}\n" },
{ title: "pequeno · sem nome", Preview: Example3, code: "import { Avatar } from '../components/Avatar/Avatar';\n\nexport default function ExemploPage() {\n  return (\n    <Avatar tamanho=\"pequeno\"  />\n  );\n}\n" },
{ title: "pequeno · erro com nome", Preview: Example4, code: "import { Avatar } from '../components/Avatar/Avatar';\n\nexport default function ExemploPage() {\n  return (\n    <Avatar tamanho=\"pequeno\" nome=\"Ana Lima\" imagem=\"data:image/png;base64,invalid\" />\n  );\n}\n" },
{ title: "pequeno · erro sem nome", Preview: Example5, code: "import { Avatar } from '../components/Avatar/Avatar';\n\nexport default function ExemploPage() {\n  return (\n    <Avatar tamanho=\"pequeno\" imagem=\"data:image/png;base64,invalid\" />\n  );\n}\n" },
{ title: "medio · imagem", Preview: Example6, code: "import { portrait } from '../demos/data';\nimport { Avatar } from '../components/Avatar/Avatar';\n\nexport default function ExemploPage() {\n  return (\n    <Avatar tamanho=\"medio\" nome=\"Ana Lima\" imagem={portrait} />\n  );\n}\n" },
{ title: "medio · iniciais", Preview: Example7, code: "import { Avatar } from '../components/Avatar/Avatar';\n\nexport default function ExemploPage() {\n  return (\n    <Avatar tamanho=\"medio\" nome=\"Ana Lima\" />\n  );\n}\n" },
{ title: "medio · nome único", Preview: Example8, code: "import { Avatar } from '../components/Avatar/Avatar';\n\nexport default function ExemploPage() {\n  return (\n    <Avatar tamanho=\"medio\" nome=\"Ana\" />\n  );\n}\n" },
{ title: "medio · sem nome", Preview: Example9, code: "import { Avatar } from '../components/Avatar/Avatar';\n\nexport default function ExemploPage() {\n  return (\n    <Avatar tamanho=\"medio\"  />\n  );\n}\n" },
{ title: "medio · erro com nome", Preview: Example10, code: "import { Avatar } from '../components/Avatar/Avatar';\n\nexport default function ExemploPage() {\n  return (\n    <Avatar tamanho=\"medio\" nome=\"Ana Lima\" imagem=\"data:image/png;base64,invalid\" />\n  );\n}\n" },
{ title: "medio · erro sem nome", Preview: Example11, code: "import { Avatar } from '../components/Avatar/Avatar';\n\nexport default function ExemploPage() {\n  return (\n    <Avatar tamanho=\"medio\" imagem=\"data:image/png;base64,invalid\" />\n  );\n}\n" },
{ title: "grande · imagem", Preview: Example12, code: "import { portrait } from '../demos/data';\nimport { Avatar } from '../components/Avatar/Avatar';\n\nexport default function ExemploPage() {\n  return (\n    <Avatar tamanho=\"grande\" nome=\"Ana Lima\" imagem={portrait} />\n  );\n}\n" },
{ title: "grande · iniciais", Preview: Example13, code: "import { Avatar } from '../components/Avatar/Avatar';\n\nexport default function ExemploPage() {\n  return (\n    <Avatar tamanho=\"grande\" nome=\"Ana Lima\" />\n  );\n}\n" },
{ title: "grande · nome único", Preview: Example14, code: "import { Avatar } from '../components/Avatar/Avatar';\n\nexport default function ExemploPage() {\n  return (\n    <Avatar tamanho=\"grande\" nome=\"Ana\" />\n  );\n}\n" },
{ title: "grande · sem nome", Preview: Example15, code: "import { Avatar } from '../components/Avatar/Avatar';\n\nexport default function ExemploPage() {\n  return (\n    <Avatar tamanho=\"grande\"  />\n  );\n}\n" },
{ title: "grande · erro com nome", Preview: Example16, code: "import { Avatar } from '../components/Avatar/Avatar';\n\nexport default function ExemploPage() {\n  return (\n    <Avatar tamanho=\"grande\" nome=\"Ana Lima\" imagem=\"data:image/png;base64,invalid\" />\n  );\n}\n" },
{ title: "grande · erro sem nome", Preview: Example17, code: "import { Avatar } from '../components/Avatar/Avatar';\n\nexport default function ExemploPage() {\n  return (\n    <Avatar tamanho=\"grande\" imagem=\"data:image/png;base64,invalid\" />\n  );\n}\n" }
] };
export default page;