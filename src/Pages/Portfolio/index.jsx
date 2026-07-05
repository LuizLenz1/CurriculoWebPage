import { useState, useEffect, useCallback } from "react";
import data from "../../data/index.json";
import Footer from "../../components/Footer";

/* ── Carrossel para projetos com múltiplas imagens ── */
function ProjectCarousel({ images }) {
  const [current, setCurrent] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const goTo = useCallback(
    (index) => {
      if (isTransitioning) return;
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrent(index);
        setIsTransitioning(false);
      }, 300);
    },
    [isTransitioning]
  );

  const goNext = useCallback(() => {
    goTo((current + 1) % images.length);
  }, [current, images.length, goTo]);

  /* Avança sozinho a cada 3 segundos */
  useEffect(() => {
    const timer = setInterval(goNext, 3000);
    return () => clearInterval(timer);
  }, [goNext]);

  return (
    <div className="carousel--wrapper">
      <div
        className={`carousel--slide ${isTransitioning ? "carousel--fade-out" : "carousel--fade-in"}`}
      >
        <img
          src={`${process.env.PUBLIC_URL}/${images[current].replace(/^\.?\//, '')}`}
          alt={`Slide ${current + 1}`}
          className="carousel--img"
          loading="lazy"
        />
      </div>

      {/* Botões prev/next */}
      <button
        className="carousel--btn carousel--btn--prev"
        onClick={() => goTo((current - 1 + images.length) % images.length)}
        aria-label="Imagem anterior"
      >
        ‹
      </button>
      <button
        className="carousel--btn carousel--btn--next"
        onClick={goNext}
        aria-label="Próxima imagem"
      >
        ›
      </button>

      {/* Dots de navegação */}
      <div className="carousel--dots">
        {images.map((_, i) => (
          <button
            key={i}
            className={`carousel--dot ${i === current ? "carousel--dot--active" : ""}`}
            onClick={() => goTo(i)}
            aria-label={`Ir para imagem ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

/* ── Card de projeto ── */
function ProjectCard({ item }) {
  const hasCarousel = item.carousel && item.images?.length > 1;

  return (
    <div className="portfolio--section--card portfolio--page--card">
      {/* Área de imagem */}
      <div className="portfolio--section--img portfolio--page--img">
        {hasCarousel ? (
          <ProjectCarousel images={item.images} />
        ) : (
          <img
            src={`${process.env.PUBLIC_URL}/${item.images?.[0].replace(/^\.?\//, '')}`}
            alt={item.title}
            loading="lazy"
            className="portfolio--static--img"
          />
        )}
      </div>

      {/* Conteúdo */}
      <div className="portfolio--section--card--content">
        <div>
          <h3 className="portfolio--section--title">{item.title}</h3>
          <p className="text-md" style={{ marginTop: "10px" }}>
            {item.description}
          </p>

          {/* Tags de tecnologia */}
          {item.tags && (
            <div className="portfolio--tags">
              {item.tags.map((tag) => (
                <span key={tag} className="portfolio--tag">
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Link do GitHub */}
        {item.github && (
          <a
            href={item.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm portfolio--link"
          >
            {item.link}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 20 19"
              fill="none"
            >
              <path
                d="M4.66667 1.66675H18V15.0001M18 1.66675L2 17.6667L18 1.66675Z"
                stroke="currentColor"
                strokeWidth="2.66667"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        )}
      </div>
    </div>
  );
}

/* ── Página Portfolio ── */
export default function Portfolio() {
  return (
    <>
      <main className="portfolio--page">

        {/* ── HERO ── */}
        <section className="portfolio--page--hero">
          <p className="section--title">Meus Trabalhos</p>
          <h1 className="hero--section--title">
            <span className="hero--section--title--color">Portfólio</span>
          </h1>
          <p className="hero--section-description">
            Projetos desenvolvidos ao longo da minha formação acadêmica e iniciativas pessoais.
          </p>
        </section>

        {/* ── GRID DE PROJETOS ── */}
        <section className="portfolio--page--grid">
          {data?.portfolio?.map((item) => (
            <ProjectCard key={item.id} item={item} />
          ))}
        </section>

      </main>
      <Footer />
    </>
  );
}
