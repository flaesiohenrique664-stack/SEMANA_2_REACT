import { useState } from "react";
import Button from "./components/Button";
import Badge from "./components/Badge";
import Input from "./components/Input";
import Card from "./components/Card";
import Alert from "./components/Alert";

export default function App() {
  const [name, setName] = useState("");

  return (
    <div className="min-h-screen">
      <header className="bg-slate-950 px-5 py-12 text-white">
        <div className="mx-auto max-w-5xl">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-blue-300">
            Atividade React · Tailwind CSS
          </p>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Biblioteca de componentes UI
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">
            Componentes reutilizáveis, estilizados com Tailwind CSS e configurados
            para receber propriedades e variantes.
          </p>
        </div>
      </header>

      <main className="mx-auto grid max-w-5xl gap-6 px-5 py-10">
        <section>
          <h2 className="section-title">1. Button</h2>
          <p className="section-description">O mesmo componente apresenta estilos diferentes por meio da prop variant.</p>
          <Card className="mt-4">
            <div className="flex flex-wrap gap-3">
              <Button variant="primary">Primary</Button>
              <Button variant="danger">Danger</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="primary" disabled>Desabilitado</Button>
            </div>
          </Card>
        </section>

        <section>
          <h2 className="section-title">2. Badge</h2>
          <p className="section-description">Etiquetas visuais para indicar estados e categorias.</p>
          <Card className="mt-4">
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="success">Ativo</Badge>
              <Badge variant="error">Erro</Badge>
              <Badge variant="warning">Pendente</Badge>
              <Badge variant="info">Informação</Badge>
            </div>
          </Card>
        </section>

        <section>
          <h2 className="section-title">3. Input</h2>
          <p className="section-description">Campo reutilizável com label, placeholder e mensagem de erro opcional.</p>
          <Card className="mt-4">
            <div className="max-w-md space-y-3">
              <Input
                id="name"
                label="Seu nome"
                placeholder="Digite seu nome"
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
              <p className="text-sm text-slate-500">
                {name ? `Olá, ${name}!` : "O texto digitado aparecerá aqui."}
              </p>
            </div>
          </Card>
        </section>

        <section>
          <h2 className="section-title">4. Card</h2>
          <p className="section-description">Card refatorado para utilizar classes utilitárias do Tailwind.</p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <Card title="Componente reutilizável" description="O conteúdo do Card pode mudar sem alterar sua estrutura.">
              <Badge variant="success">Concluído</Badge>
            </Card>
            <Card title="Projeto React" description="Vite, React e Tailwind CSS trabalhando juntos.">
              <Button variant="secondary">Ver exemplo</Button>
            </Card>
          </div>
        </section>

        <section>
          <h2 className="section-title">5. Alert</h2>
          <p className="section-description">Desafio: as variantes success, error e warning alteram as cores via props.</p>
          <div className="mt-4 grid gap-3">
            <Alert variant="success">Sua ação foi concluída com sucesso.</Alert>
            <Alert variant="error">Não foi possível concluir a operação.</Alert>
            <Alert variant="warning">Confira os dados antes de continuar.</Alert>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white px-5 py-6 text-center text-sm text-slate-500">
        Desenvolvido com React + Vite + Tailwind CSS
      </footer>
    </div>
  );
}