import Image from "next/image";

import { ScrollAnimations } from "@/components/scroll-animations";
import { SiteHeader } from "@/components/site-header";
import { SystemMockup } from "@/components/system-mockup";
import { ContactForm } from "@/components/contact-form";
import { Icon } from "@/components/icon";
import { SolutionsExperience } from "@/components/solutions-experience";
import { TerrenoExperience } from "@/components/terreno-experience";
import { SoftwareRegistration } from "@/components/software-registration";
import { AwardRecognition } from "@/components/award-recognition";
import { contactEmailHref, site } from "@/content/site";
import styles from "./presentation.module.css";

const solutions = [
  {
    title: "Pulverização agrícola",
    description:
      "Aplicação com drones a partir da avaliação da área e dos parâmetros definidos para cada missão.",
    tags: ["Planejamento por talhão", "Registro da aplicação"],
  },
  {
    title: "Mapeamento e planejamento",
    description:
      "Leitura do terreno e delimitação da área para preparar o plano de voo antes da operação.",
    tags: ["Áreas georreferenciadas", "Plano de voo"],
  },
  {
    title: "Gestão de missões",
    description:
      "Organização de solicitações, equipes, equipamentos e histórico de atendimento pelo IJA System.",
    tags: ["Gestão de equipe", "Histórico de operações"],
  },
] as const;

const flow = [
  ["01", "Solicitação", "Área, cultura e objetivo da aplicação entram no fluxo."],
  ["02", "Planejamento", "A equipe avalia o cenário e prepara a missão."],
  ["03", "Operação", "O voo é executado com acompanhamento dos parâmetros."],
  ["04", "Entrega", "Dados e histórico ficam organizados para consulta."],
] as const;

export default function Home() {
  return (
    <div className={styles.presentation}>
      <ScrollAnimations />
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <SiteHeader />

      <main id="conteudo">
        {/* HERO SECTION */}
        <section className="hero" id="inicio">
          <div className="hero-media">
            <Image
              className="hero-image"
              src="/media/ija-drone-spraying-f3d07e6f.jpeg"
              alt="Drone agrícola realizando pulverização de precisão sobre uma lavoura"
              fill
              preload
              sizes="100vw"
            />
          </div>
          <div className="hero-overlay" />

          <div className="container hero-content">
            <div className="hero-copy">
              <span className="kicker hero-kicker">IJA Drones · Tecnologia brasileira</span>
              <h1>Drones no campo.<span>Software na gestão.</span></h1>
              <p>
                Operações com drones e desenvolvimento do IJA System, nosso
                software para acompanhar equipes, solicitações e atividades em campo.
              </p>
              <div className="hero-actions">
                <a className="button button--primary" href="#contato">Falar com a equipe</a>
                <a className="button button--glass" href="#solucoes">Ver serviços</a>
              </div>
            </div>
          </div>

          <div className="hero-bottom">
            <div className="container hero-proof">
              <span>Pulverização agrícola</span><span>Mapeamento de áreas</span><span>IJA System · Agro e UVIS</span>
            </div>
          </div>
        </section>

        {/* INTRO SECTION */}
        <section className="intro section" id="visao">
          <div className="container intro-grid" data-reveal>
            <div><span className="kicker">O que fazemos</span><h2>Operação aérea e software próprio.</h2></div>
            <div className="intro-copy">
              <p>Atuamos com drones na agricultura e desenvolvemos o IJA System para a gestão de operações agrícolas e de saúde pública. A execução em campo e o acompanhamento pelo software fazem parte do trabalho da IJA.</p>
            </div>
          </div>
        </section>

        {/* SOLUÇÕES */}
        <section className="solutions section" id="solucoes">
          <div className="container">
            <div className="section-heading section-heading--light" data-reveal>
              <span className="kicker">Serviços</span>
              <h2>Da avaliação da área ao registro da aplicação.</h2>
            </div>
            <div className="solutions-grid">
              {solutions.map((solution) => (
                <article className="solution-card" key={solution.title} data-reveal>
                  <h3>{solution.title}</h3><p>{solution.description}</p>
                  <ul>{solution.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
                </article>
              ))}
            </div>
            <SolutionsExperience />
          </div>
        </section>

        <SystemMockup />
        <AwardRecognition />
        <SoftwareRegistration />

        <section className="field section" id="como-funciona">
          <div className="container field-grid">
            <div className="field-media" data-reveal>
              <Image src="/media/ija-drone-operation.jpeg" alt="Frota de drones agrícolas sendo preparada para uma operação" fill sizes="(max-width: 900px) 100vw, 48vw" />
              <div className="field-media__label"><span>Operação IJA Drones</span><strong>Preparação dos equipamentos para operação.</strong></div>
            </div>
            <div className="field-copy" data-reveal>
              <span className="kicker">Como trabalhamos</span>
              <h2>Antes do voo, a área e o objetivo da aplicação.</h2>
              <p>Cada operação começa com as informações do local. A equipe avalia as condições, planeja a missão e organiza os registros da execução.</p>
              <ol className={styles.operationSteps}>
                {flow.map(([step, title, description]) => (
                  <li key={step}><h3>{title}</h3><p>{description}</p></li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className={styles.expansion} id="fabrica-itajuba" aria-labelledby="expansion-title">
          <div className="container">
            <article className={styles.expansionArticle}>
              <div>
                <span className="kicker">Expansão · Itajubá, MG</span>
                <h2 id="expansion-title">Uma nova unidade para montagem e testes.</h2>
                <p>A IJA Drones selecionou um terreno em Itajubá para sua futura fábrica, voltada à montagem, aos testes de voo e ao desenvolvimento de equipamentos.</p>
                <time dateTime="2026-09-03">Comunicado IJA Drones · Setembro de 2026</time>
              </div>
              <details className={styles.terrainDetails}>
                <summary>Ver o terreno em 3D</summary>
                <TerrenoExperience />
              </details>
            </article>
          </div>
        </section>

        {/* CONTATO */}
        <section className="contact" id="contato">
          <div className="container contact-grid" data-reveal>
            <div className="contact-heading">
              <span className="kicker">Contato</span>
              <h2>Conte o que sua operação precisa.</h2>
              <p>Informe a área de interesse e o que você precisa. Nossa equipe retorna pelo e-mail informado.</p>
              <a className="contact-channel" href={contactEmailHref}>
                <span><small>Prefere falar por e-mail?</small><strong>{site.email}</strong></span>
              </a>
            </div>
            <div className="contact-copy">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <a href="#inicio" aria-label="IJA Drones, voltar ao início">
                <Image src="/images/ija-drones-logo-transparent.png" alt="IJA Drones" width={132} height={132} style={{ objectFit: "contain" }} />
              </a>
              <p>Operações com drones e desenvolvimento do IJA System para agricultura e saúde pública.</p>
              <a className="footer-email" href={contactEmailHref}>{site.email}</a>
              {site.instagram && (
                <a
                  className="footer-social"
                  href={site.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon name="instagram" />
                  <span>
                    <strong>Instagram</strong>
                    <span>{site.instagram.handle}</span>
                  </span>

                  <span className="sr-only"> (abre em nova aba)</span>
                </a>
              )}
            </div>

            <nav className="footer-column" aria-label="Produto">
              <h3>Produto</h3>
              <a href="#solucoes">Serviços</a>
              <a href="#plataforma">Demonstração</a>
              <a href="#registro-inpi">Registro do software</a>
              <a href="#reconhecimento-abes">Reconhecimento ABES</a>
              <a href="#como-funciona">Como trabalhamos</a>
              <a href="#contato">Para empresas</a>
            </nav>

            <nav className="footer-column" aria-label="Navegação do rodapé">
              <h3>Navegação</h3>
              <a href="#inicio">Início</a>
              <a href="#solucoes">Soluções</a>
              <a href="#como-funciona">Como funciona</a>
              <a href="#contato">Contato </a>
            </nav>

            <nav className="footer-column" aria-label="Suporte">
              <h3>Suporte</h3>
              <a href={`mailto:${site.email}?subject=Ajuda%20com%20a%20IJA%20Drones`}>Suporte por e-mail</a>
              <a href="#plataforma">Demonstração do IJA System</a>
              <a href={contactEmailHref}>Fale conosco</a>
            </nav>
          </div>

          <div className="footer-bottom">
            <p>© 2026 IJA System. Todos os direitos reservados.</p>
            <div>
              <a href={`mailto:${site.email}?subject=Política%20de%20Privacidade`}>Política de Privacidade</a>
              <a href={`mailto:${site.email}?subject=Termos%20de%20Uso`}>Termos de Uso</a>

            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
