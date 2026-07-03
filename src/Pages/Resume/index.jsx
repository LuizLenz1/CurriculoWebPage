import Footer from "../Home/Footer";

export default function Resume() {
  return (
    <>
      <main className="resume--page">

        {/* ── HERO ── */}
        <section className="resume--hero">
          <div className="resume--hero--content">
            <p className="section--title">Currículo</p>
            <h1 className="resume--hero--title">Luiz Gustavo Ploner Lenzi</h1>
            <p className="resume--hero--subtitle">
              Estudante de Análise e Desenvolvimento de Sistemas em busca da primeira
              oportunidade profissional na área de Suporte e TI.
            </p>
            <div className="resume--hero--contacts">
              <a href="mailto:lu1zgustavolenz1@gmail.com" className="resume--contact--link">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
                </svg>
                lu1zgustavolenz1@gmail.com
              </a>
              <a href="https://linkedin.com/in/luizgustavolenz1" target="_blank" rel="noreferrer" className="resume--contact--link">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>
                </svg>
                linkedin.com/in/luizgustavolenz1
              </a>
              <span className="resume--contact--link">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.15 3.43 2 2 0 0 1 3.12 1h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 8a16 16 0 0 0 6 6l.27-.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21 16z"/>
                </svg>
                (49) 99925-0934 — Gaspar, SC
              </span>
            </div>
          </div>
        </section>

        <div className="resume--body">

          {/* ── FORMAÇÃO ACADÊMICA ── */}
          <section className="resume--section">
            <div className="resume--section--header">
              <span className="resume--section--icon">🎓</span>
              <h2 className="resume--section--title">Formação Acadêmica</h2>
            </div>
            <div className="resume--timeline">
              <div className="resume--timeline--item">
                <div className="resume--timeline--dot"></div>
                <div className="resume--timeline--content">
                  <div className="resume--item--header">
                    <h3 className="resume--item--role">Análise e Desenvolvimento de Sistemas</h3>
                    <span className="resume--item--badge">Em andamento</span>
                  </div>
                  <p className="resume--item--company">IFSC — Campus Gaspar</p>
                  <p className="resume--item--period">Fev 2024 — Fev 2027</p>
                  <p className="resume--item--description">
                    Desenvolvimento de lógica de programação, estruturas de dados, bancos de dados e
                    fundamentos de redes e sistemas operacionais.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* ── CURSOS COMPLEMENTARES ── */}
          <section className="resume--section">
            <div className="resume--section--header">
              <span className="resume--section--icon">📚</span>
              <h2 className="resume--section--title">Cursos Complementares</h2>
            </div>
            <div className="resume--timeline">

              <div className="resume--timeline--item">
                <div className="resume--timeline--dot"></div>
                <div className="resume--timeline--content">
                  <div className="resume--item--header">
                    <h3 className="resume--item--role">Atendimento ao Público</h3>
                    <span className="resume--item--badge resume--item--badge--done">Concluído</span>
                  </div>
                  <p className="resume--item--company">Fundação Bradesco</p>
                  <p className="resume--item--period">Jan 2026 — Fev 2026</p>
                  <p className="resume--item--description">
                    Desenvolvimento de habilidades em comunicação, empatia e tratativa com o cliente,
                    com foco em excelência no atendimento e resolução de demandas.
                  </p>
                </div>
              </div>

              <div className="resume--timeline--item">
                <div className="resume--timeline--dot"></div>
                <div className="resume--timeline--content">
                  <div className="resume--item--header">
                    <h3 className="resume--item--role">Java COMPLETO: Programação Orientada a Objetos</h3>
                    <span className="resume--item--badge resume--item--badge--done">Concluído</span>
                  </div>
                  <p className="resume--item--company">Udemy</p>
                  <p className="resume--item--period">Fev 2024 — Abr 2025</p>
                  <p className="resume--item--description">
                    Aprendizado prático de lógica de programação, orientação a objetos, criação de classes,
                    métodos e atributos, além de desenvolvimento de pequenos projetos em Java.
                  </p>
                </div>
              </div>

              <div className="resume--timeline--item">
                <div className="resume--timeline--dot"></div>
                <div className="resume--timeline--content">
                  <div className="resume--item--header">
                    <h3 className="resume--item--role">Informática Básica</h3>
                    <span className="resume--item--badge resume--item--badge--done">Concluído</span>
                  </div>
                  <p className="resume--item--company">SENAI — Joaçaba, SC</p>
                  <p className="resume--item--period">Fev 2020 — Fev 2021</p>
                  <p className="resume--item--description">
                    Conhecimentos em Pacote Office, sistemas operacionais Windows e noções básicas
                    de manutenção de computadores.
                  </p>
                </div>
              </div>

            </div>
          </section>

          {/* ── EXPERIÊNCIA PRÁTICA E ACADÊMICA ── */}
          <section className="resume--section">
            <div className="resume--section--header">
              <span className="resume--section--icon">💻</span>
              <h2 className="resume--section--title">Experiência Prática e Acadêmica</h2>
            </div>
            <p className="resume--note">
              Ainda não possuo experiência profissional formal. Abaixo estão as experiências
              práticas adquiridas em projetos acadêmicos e iniciativas pessoais.
            </p>
            <div className="resume--timeline">

              <div className="resume--timeline--item">
                <div className="resume--timeline--dot"></div>
                <div className="resume--timeline--content">
                  <div className="resume--item--header">
                    <h3 className="resume--item--role">Desenvolvedor / Participante de Hackathon</h3>
                    <span className="resume--item--badge resume--item--badge--academic">Acadêmico</span>
                  </div>
                  <p className="resume--item--company">Projeto Acadêmico</p>
                  <p className="resume--item--period">Maio 2026</p>
                  <ul className="resume--item--list">
                    <li>Atuação na ideação e validação de requisitos para uma plataforma de scouting voltada ao mercado de moda.</li>
                    <li>Colaboração em equipe para estruturar soluções tecnológicas e debater conceitos de UI/UX sob pressão de tempo.</li>
                  </ul>
                </div>
              </div>

              <div className="resume--timeline--item">
                <div className="resume--timeline--dot"></div>
                <div className="resume--timeline--content">
                  <div className="resume--item--header">
                    <h3 className="resume--item--role">Desenvolvedor Backend / Arquitetura</h3>
                    <span className="resume--item--badge resume--item--badge--academic">Acadêmico</span>
                  </div>
                  <p className="resume--item--company">Projeto "Compass System"</p>
                  <p className="resume--item--period">Jan 2026 — Mai 2026</p>
                  <ul className="resume--item--list">
                    <li>Gerenciamento e estruturação de um site para agências de viagens utilizando Java, Spring e Node.js.</li>
                  </ul>
                </div>
              </div>

              <div className="resume--timeline--item">
                <div className="resume--timeline--dot"></div>
                <div className="resume--timeline--content">
                  <div className="resume--item--header">
                    <h3 className="resume--item--role">Suporte Técnico Autônomo e Manutenção de Hardware</h3>
                    <span className="resume--item--badge resume--item--badge--personal">Pessoal</span>
                  </div>
                  <p className="resume--item--company">Projetos Pessoais</p>
                  <p className="resume--item--period">Contínuo</p>
                  <ul className="resume--item--list">
                    <li>Montagem de computadores e diagnóstico de problemas de hardware, identificando falhas em peças específicas.</li>
                    <li>Instalação e configuração de sistemas operacionais do zero, com vivência em transições de Windows para Linux.</li>
                    <li>Pesquisa e instalação manual de drivers e periféricos, desenvolvendo autonomia na resolução de problemas de TI.</li>
                  </ul>
                </div>
              </div>

            </div>
          </section>



          {/* ── IDIOMAS ── */}
          <section className="resume--section">
            <div className="resume--section--header">
              <span className="resume--section--icon">🌐</span>
              <h2 className="resume--section--title">Idiomas</h2>
            </div>
            <div className="resume--lang--grid">
              <div className="resume--lang--item">
                <span className="resume--lang--name">Inglês</span>
                <span className="resume--lang--level">Intermediário (B1)</span>
                <div className="resume--lang--bar">
                  <div className="resume--lang--bar--fill" style={{ width: "55%" }}></div>
                </div>
              </div>
            </div>
          </section>

        </div>
      </main>
      <Footer />
    </>
  );
}
