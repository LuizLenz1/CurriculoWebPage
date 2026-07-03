export default function HeroSection() {
  return (
    <section id="heroSection" className="hero--section">
      <div className="hero--section--content-box">
        <div className="hero--section--content">
          <p className="section--title">Eae, sou o Luiz</p>
          <h1 className="hero--section--title">
            <span className="hero--section--title--color">Desenvolvedor Full-Stack</span>{" "}
            <br />
            Developer
          </h1>
          <p className="hero--section-description">
            Sou um desenvolvedor Full-Stack apaixonado por criar soluções inovadoras e eficientes.
            <br />
            Com experiência em diversas tecnologias, estou sempre em busca de novos desafios e oportunidades para aprimorar minhas habilidades.
          </p>
        </div>
      </div>
      <div className="hero--section--img">
        <img src="./img/ftperfl.jpg" alt="Minha foto de perfil" className="profile-picture" />
      </div>
    </section>
  );
}