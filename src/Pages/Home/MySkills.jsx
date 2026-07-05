import data from "../../data/index.json";

const skillIcons = {
  frontend: (
    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <polyline points="8 21 12 17 16 21" />
      <line x1="12" y1="17" x2="12" y2="21" />
      <polyline points="7 8 10 11 7 14" />
      <line x1="13" y1="14" x2="17" y2="14" />
    </svg>
  ),
  backend: (
    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M3 5v5c0 1.657 4.03 3 9 3s9-1.343 9-3V5" />
      <path d="M3 10v5c0 1.657 4.03 3 9 3s9-1.343 9-3v-5" />
      <path d="M3 15v4c0 1.657 4.03 3 9 3s9-1.343 9-3v-4" />
    </svg>
  ),
  hardware: (
    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="7" y="7" width="10" height="10" rx="1" />
      <line x1="9" y1="2" x2="9" y2="7" />
      <line x1="12" y1="2" x2="12" y2="7" />
      <line x1="15" y1="2" x2="15" y2="7" />
      <line x1="9" y1="17" x2="9" y2="22" />
      <line x1="12" y1="17" x2="12" y2="22" />
      <line x1="15" y1="17" x2="15" y2="22" />
      <line x1="2" y1="9" x2="7" y2="9" />
      <line x1="2" y1="12" x2="7" y2="12" />
      <line x1="2" y1="15" x2="7" y2="15" />
      <line x1="17" y1="9" x2="22" y2="9" />
      <line x1="17" y1="12" x2="22" y2="12" />
      <line x1="17" y1="15" x2="22" y2="15" />
    </svg>
  ),
  infra: (
    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="8" rx="2" />
      <rect x="2" y="14" width="20" height="8" rx="2" />
      <line x1="6" y1="6" x2="6.01" y2="6" />
      <line x1="6" y1="18" x2="6.01" y2="18" />
      <line x1="10" y1="6" x2="18" y2="6" />
      <line x1="10" y1="18" x2="18" y2="18" />
    </svg>
  ),
};

export default function MySkills() {
  return (
    <section className="skills--section" id="mySkills">
      <div className="portfolio--container">
        <h2 className="skills--section--heading">Domínio Técnico</h2>
      </div>
      <div className="skills--section--container">
        {data?.skills?.map((item) => (
          <div key={item.id} className="skills--section--card">
            <div className="skills--section--img skills--section--icon">
              {skillIcons[item.id]}
            </div>
            <div className="skills--section--card--content">
              <h3 className="skills--section--title">{item.title}</h3>
              <p className="skills--section--description">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
