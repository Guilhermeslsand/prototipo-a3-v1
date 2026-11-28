import { useState } from 'react';
import { ArrowRight, Plus, Mail, Search, Check, MapPin, Plane, Home } from 'lucide-react';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { Button } from '../components/Button/Button';
import { portrait, logoImage, destination, landscape, groups } from '../demos/data';
import { paths } from '../constants/navegacao';
import { Alert } from '../components/Alert/Alert';
import { useId } from 'react';
import type { CatalogPage } from './types';

function RotaAtual() { const { pathname } = useLocation(); return <p className="demo-route-current">Rota atual: {pathname}</p>; }

function Example0() {
  return (
    <Alert variante="sucesso">Mensagem de sucesso.</Alert>
  );
}

function Example1() {
  const [visivel, setVisivel] = useState(true);
  return (
    <>{visivel ? (<Alert variante="sucesso" aoFechar={() => setVisivel(false)}>Mensagem de sucesso.</Alert>) : <Button onClick={() => setVisivel(true)}>Reabrir alerta</Button>}</>
  );
}

function Example2() {
  return (
    <Alert variante="sucesso" titulo="Aviso do sistema">Mensagem de sucesso.</Alert>
  );
}

function Example3() {
  const [visivel, setVisivel] = useState(true);
  return (
    <>{visivel ? (<Alert variante="sucesso" titulo="Aviso do sistema" aoFechar={() => setVisivel(false)}>Mensagem de sucesso.</Alert>) : <Button onClick={() => setVisivel(true)}>Reabrir alerta</Button>}</>
  );
}

function Example4() {
  return (
    <Alert variante="atencao">Mensagem de atencao.</Alert>
  );
}

function Example5() {
  const [visivel, setVisivel] = useState(true);
  return (
    <>{visivel ? (<Alert variante="atencao" aoFechar={() => setVisivel(false)}>Mensagem de atencao.</Alert>) : <Button onClick={() => setVisivel(true)}>Reabrir alerta</Button>}</>
  );
}

function Example6() {
  return (
    <Alert variante="atencao" titulo="Aviso do sistema">Mensagem de atencao.</Alert>
  );
}

function Example7() {
  const [visivel, setVisivel] = useState(true);
  return (
    <>{visivel ? (<Alert variante="atencao" titulo="Aviso do sistema" aoFechar={() => setVisivel(false)}>Mensagem de atencao.</Alert>) : <Button onClick={() => setVisivel(true)}>Reabrir alerta</Button>}</>
  );
}

function Example8() {
  return (
    <Alert variante="perigo">Mensagem de perigo.</Alert>
  );
}

function Example9() {
  const [visivel, setVisivel] = useState(true);
  return (
    <>{visivel ? (<Alert variante="perigo" aoFechar={() => setVisivel(false)}>Mensagem de perigo.</Alert>) : <Button onClick={() => setVisivel(true)}>Reabrir alerta</Button>}</>
  );
}

function Example10() {
  return (
    <Alert variante="perigo" titulo="Aviso do sistema">Mensagem de perigo.</Alert>
  );
}

function Example11() {
  const [visivel, setVisivel] = useState(true);
  return (
    <>{visivel ? (<Alert variante="perigo" titulo="Aviso do sistema" aoFechar={() => setVisivel(false)}>Mensagem de perigo.</Alert>) : <Button onClick={() => setVisivel(true)}>Reabrir alerta</Button>}</>
  );
}

function Example12() {
  return (
    <Alert variante="informacao">Mensagem de informacao.</Alert>
  );
}

function Example13() {
  const [visivel, setVisivel] = useState(true);
  return (
    <>{visivel ? (<Alert variante="informacao" aoFechar={() => setVisivel(false)}>Mensagem de informacao.</Alert>) : <Button onClick={() => setVisivel(true)}>Reabrir alerta</Button>}</>
  );
}

function Example14() {
  return (
    <Alert variante="informacao" titulo="Aviso do sistema">Mensagem de informacao.</Alert>
  );
}

function Example15() {
  const [visivel, setVisivel] = useState(true);
  return (
    <>{visivel ? (<Alert variante="informacao" titulo="Aviso do sistema" aoFechar={() => setVisivel(false)}>Mensagem de informacao.</Alert>) : <Button onClick={() => setVisivel(true)}>Reabrir alerta</Button>}</>
  );
}

const page: CatalogPage = { ...{"id": "alert", "name": "Alert", "category": "Ações e feedback", "description": "Mensagens de status com título opcional e fechamento.", "componentPath": "src/components/Alert/Alert.tsx"}, demos: [
{ title: "sucesso · sem título · fixo", Preview: Example0, code: "import { Alert } from '../components/Alert/Alert';\n\nexport default function ExemploPage() {\n  return (\n    <Alert variante=\"sucesso\">Mensagem de sucesso.</Alert>\n  );\n}\n" },
{ title: "sucesso · sem título · fechável", Preview: Example1, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\nimport { Alert } from '../components/Alert/Alert';\n\nexport default function ExemploPage() {\n  const [visivel, setVisivel] = useState(true);\n  return (\n    <>{visivel ? (<Alert variante=\"sucesso\" aoFechar={() => setVisivel(false)}>Mensagem de sucesso.</Alert>) : <Button onClick={() => setVisivel(true)}>Reabrir alerta</Button>}</>\n  );\n}\n" },
{ title: "sucesso · com título · fixo", Preview: Example2, code: "import { Alert } from '../components/Alert/Alert';\n\nexport default function ExemploPage() {\n  return (\n    <Alert variante=\"sucesso\" titulo=\"Aviso do sistema\">Mensagem de sucesso.</Alert>\n  );\n}\n" },
{ title: "sucesso · com título · fechável", Preview: Example3, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\nimport { Alert } from '../components/Alert/Alert';\n\nexport default function ExemploPage() {\n  const [visivel, setVisivel] = useState(true);\n  return (\n    <>{visivel ? (<Alert variante=\"sucesso\" titulo=\"Aviso do sistema\" aoFechar={() => setVisivel(false)}>Mensagem de sucesso.</Alert>) : <Button onClick={() => setVisivel(true)}>Reabrir alerta</Button>}</>\n  );\n}\n" },
{ title: "atencao · sem título · fixo", Preview: Example4, code: "import { Alert } from '../components/Alert/Alert';\n\nexport default function ExemploPage() {\n  return (\n    <Alert variante=\"atencao\">Mensagem de atencao.</Alert>\n  );\n}\n" },
{ title: "atencao · sem título · fechável", Preview: Example5, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\nimport { Alert } from '../components/Alert/Alert';\n\nexport default function ExemploPage() {\n  const [visivel, setVisivel] = useState(true);\n  return (\n    <>{visivel ? (<Alert variante=\"atencao\" aoFechar={() => setVisivel(false)}>Mensagem de atencao.</Alert>) : <Button onClick={() => setVisivel(true)}>Reabrir alerta</Button>}</>\n  );\n}\n" },
{ title: "atencao · com título · fixo", Preview: Example6, code: "import { Alert } from '../components/Alert/Alert';\n\nexport default function ExemploPage() {\n  return (\n    <Alert variante=\"atencao\" titulo=\"Aviso do sistema\">Mensagem de atencao.</Alert>\n  );\n}\n" },
{ title: "atencao · com título · fechável", Preview: Example7, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\nimport { Alert } from '../components/Alert/Alert';\n\nexport default function ExemploPage() {\n  const [visivel, setVisivel] = useState(true);\n  return (\n    <>{visivel ? (<Alert variante=\"atencao\" titulo=\"Aviso do sistema\" aoFechar={() => setVisivel(false)}>Mensagem de atencao.</Alert>) : <Button onClick={() => setVisivel(true)}>Reabrir alerta</Button>}</>\n  );\n}\n" },
{ title: "perigo · sem título · fixo", Preview: Example8, code: "import { Alert } from '../components/Alert/Alert';\n\nexport default function ExemploPage() {\n  return (\n    <Alert variante=\"perigo\">Mensagem de perigo.</Alert>\n  );\n}\n" },
{ title: "perigo · sem título · fechável", Preview: Example9, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\nimport { Alert } from '../components/Alert/Alert';\n\nexport default function ExemploPage() {\n  const [visivel, setVisivel] = useState(true);\n  return (\n    <>{visivel ? (<Alert variante=\"perigo\" aoFechar={() => setVisivel(false)}>Mensagem de perigo.</Alert>) : <Button onClick={() => setVisivel(true)}>Reabrir alerta</Button>}</>\n  );\n}\n" },
{ title: "perigo · com título · fixo", Preview: Example10, code: "import { Alert } from '../components/Alert/Alert';\n\nexport default function ExemploPage() {\n  return (\n    <Alert variante=\"perigo\" titulo=\"Aviso do sistema\">Mensagem de perigo.</Alert>\n  );\n}\n" },
{ title: "perigo · com título · fechável", Preview: Example11, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\nimport { Alert } from '../components/Alert/Alert';\n\nexport default function ExemploPage() {\n  const [visivel, setVisivel] = useState(true);\n  return (\n    <>{visivel ? (<Alert variante=\"perigo\" titulo=\"Aviso do sistema\" aoFechar={() => setVisivel(false)}>Mensagem de perigo.</Alert>) : <Button onClick={() => setVisivel(true)}>Reabrir alerta</Button>}</>\n  );\n}\n" },
{ title: "informacao · sem título · fixo", Preview: Example12, code: "import { Alert } from '../components/Alert/Alert';\n\nexport default function ExemploPage() {\n  return (\n    <Alert variante=\"informacao\">Mensagem de informacao.</Alert>\n  );\n}\n" },
{ title: "informacao · sem título · fechável", Preview: Example13, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\nimport { Alert } from '../components/Alert/Alert';\n\nexport default function ExemploPage() {\n  const [visivel, setVisivel] = useState(true);\n  return (\n    <>{visivel ? (<Alert variante=\"informacao\" aoFechar={() => setVisivel(false)}>Mensagem de informacao.</Alert>) : <Button onClick={() => setVisivel(true)}>Reabrir alerta</Button>}</>\n  );\n}\n" },
{ title: "informacao · com título · fixo", Preview: Example14, code: "import { Alert } from '../components/Alert/Alert';\n\nexport default function ExemploPage() {\n  return (\n    <Alert variante=\"informacao\" titulo=\"Aviso do sistema\">Mensagem de informacao.</Alert>\n  );\n}\n" },
{ title: "informacao · com título · fechável", Preview: Example15, code: "import { useState } from 'react';\nimport { Button } from '../components/Button/Button';\nimport { Alert } from '../components/Alert/Alert';\n\nexport default function ExemploPage() {\n  const [visivel, setVisivel] = useState(true);\n  return (\n    <>{visivel ? (<Alert variante=\"informacao\" titulo=\"Aviso do sistema\" aoFechar={() => setVisivel(false)}>Mensagem de informacao.</Alert>) : <Button onClick={() => setVisivel(true)}>Reabrir alerta</Button>}</>\n  );\n}\n" }
] };
export default page;