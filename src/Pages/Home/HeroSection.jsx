export default function HeroSection() {
  return (
    <section id="heroSection" className="hero--section">
      <div className="hero--section--content-box">
        <div className="hero--section--content">
          <p className="section--title">Olá, sou o Luiz</p>
          <h1 className="hero--section--title">
            <span className="hero--section--title--color">Desenvolvedor</span>{" "}
            <br />
            Full-Stack
          </h1>
          <p className="hero--section-description">
            Desenvolvedor de software focado na construção de sistemas escaláveis
            e arquiteturas limpas. Tenho experiência na criação e integração de
            backends robustos utilizando ecossistemas como Java e Spring Boot,
            conectados a interfaces web e mobile. Gosto de resolver problemas,
            seja estruturando APIs, gerenciando ambientes com Docker ou
            desenvolvendo aplicativos nativos para Android.
          </p>
        </div>
      </div>
      <div className="hero--section--img">
        <img src={`${process.env.PUBLIC_URL}/img/perfilEmpresarial.jfif`} alt="Minha foto de perfil" className="profile-picture" />
      </div>
    </section>
  );
}