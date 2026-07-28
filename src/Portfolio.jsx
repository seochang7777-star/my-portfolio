import { useState } from "react";
import {
  ArrowDownRight,
  BarChart3,
  Braces,
  ChevronDown,
  Database,
  ExternalLink,
  Mail,
  Menu,
  Sparkles,
  X,
} from "lucide-react";
import todayMenu1 from "./assets/projects/today-menu-1.png";
import todayMenu2 from "./assets/projects/today-menu-2-updated.png";
import seoulBike1 from "./assets/projects/seoul-bike-1.png";
import seoulBikeYearlyComparison from "./assets/projects/seoul-bike-yearly-comparison.png";
import seoulBikeWeekdayTrend from "./assets/projects/seoul-bike-weekday-trend.png";
import ecommerce1 from "./assets/projects/ecommerce-1.png";
import ecommerce2 from "./assets/projects/ecommerce-2.png";
import bookstore1 from "./assets/projects/bookstore-1.png";
import bookstore2 from "./assets/projects/bookstore-2.png";

const techIcons = {
  React: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  JavaScript: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  Python: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
  Flask: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg",
  PostgreSQL: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
  "Google Colab": "https://colab.research.google.com/img/colab_favicon_256px.png",
  "Machine Learning": "https://cdn.simpleicons.org/scikitlearn/F7931E",
  Docker: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
  "Docker Compose": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
  Git: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
};

function GithubIcon({ size = 17 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .6A11.4 11.4 0 0 0 8.4 22.8c.57.1.78-.25.78-.55v-2.1c-3.15.69-3.81-1.34-3.81-1.34-.52-1.31-1.26-1.66-1.26-1.66-1.03-.7.08-.69.08-.69 1.14.08 1.74 1.17 1.74 1.17 1.01 1.73 2.65 1.23 3.3.94.1-.73.4-1.23.72-1.51-2.51-.29-5.15-1.26-5.15-5.6 0-1.24.44-2.25 1.17-3.04-.12-.29-.51-1.45.11-3.02 0 0 .96-.31 3.14 1.16a10.9 10.9 0 0 1 5.72 0c2.18-1.47 3.14-1.16 3.14-1.16.62 1.57.23 2.73.11 3.02.73.79 1.17 1.8 1.17 3.04 0 4.35-2.65 5.31-5.17 5.59.41.35.77 1.04.77 2.11v3.12c0 .3.2.66.79.55A11.4 11.4 0 0 0 12 .6Z" />
    </svg>
  );
}

const projects = [
  {
    number: "01",
    category: "AI SERVICE · FULL-STACK",
    title: "오늘 뭐 먹지?",
    subtitle: "생성형 AI 기반 메뉴 추천 서비스",
    description:
      "기획부터 개발·배포·운영까지 전 과정을 경험한 AI 메뉴 추천 서비스입니다. 사용자가 더 즐겁게 서비스를 탐색할 수 있도록 마이페이지와 5종의 미니게임을 직접 구현했습니다.",
    role: "마이페이지 · 프론트엔드 개발 · 프로필(회원정보) 수정 · 미니게임 개발 ",
    contribution: 25,
    highlights: ["Canvas API 기반 미니게임 5종 개발", "마이페이지·추천 로그 UX 개선", "Oracle Cloud · Docker Compose 배포"],
    stack: ["React", "JavaScript", "PostgreSQL", "Docker Compose"],
    images: [todayMenu1, todayMenu2],
    links: [
      { label: "GitHub", url: "https://github.com/today-menu-ap/today-menu", type: "github" },
      { label: "Live Site", url: "https://today-menu-git-main-sdhuen01-3018s-projects.vercel.app", type: "external" },
    ],
    tone: "blue",
  },
  {
    number: "02",
    category: "DATA ANALYSIS · MODELING",
    title: "서울 공공자전거 수요 분석",
    subtitle: "데이터로 읽는 지역별 이용 패턴",
    description:
      "서울시 공공자전거 데이터를 바탕으로 이용자 유형과 시간대별 수요 패턴을 분석한 팀 프로젝트입니다. 분석 결과를 활용해 지역별 특성에 맞는 운영 인사이트를 도출했습니다.",
    role: "내외국인 이용자 유형 분석 · 수요 패턴 분석",
    contribution: 25,
    highlights: ["지역·시간대별 수요 집중 구간 분석", "이용자 유형별 이동 패턴 비교", "LightGBM 기반 수요 예측 모델링"],
    modelResults: [
      { label: "분류 최적 모델", model: "LightGBM", primary: "Accuracy 91.0%", secondary: "F1-Score 0.89" },
      { label: "최종 수요 예측", model: "Ensemble", primary: "MAE 7.6", secondary: "MAPE 4.8%" },
      { label: "단일 모델 최고 성능", model: "LightGBM", primary: "MAE 20.5", secondary: "RMSE 26.7" },
    ],
    stack: ["Python", "Machine Learning", "Google Colab", "Git"],
    images: [seoulBike1, seoulBikeYearlyComparison, seoulBikeWeekdayTrend],
    imageFit: "contain",
    links: [
      { label: "GitHub", url: "https://github.com/seoul-public-bike/seoul-public-bike", type: "github" },
      { label: "HuggingFace 대시보드", url: "https://huggingface.co/spaces/qkrdpdls603/seoul_public_bike", type: "dashboard" },
    ],
    tone: "mint",
  },
  {
    number: "03",
    category: "WEB DEVELOPMENT · E-COMMERCE",
    title: "REBORN",
    subtitle: "중고 거래 플랫폼 핵심 기능 구현",
    description:
      "Flask와 SQLAlchemy로 구축한 중고 거래 플랫폼입니다. 상품 상세, 장바구니, 찜 기능을 맡아 사용자 흐름이 자연스럽게 이어지는 화면과 데이터 연동을 구현했습니다.",
    role: "상품 상세페이지 ·  찜 기능 개발",
    contribution: 25,
    highlights: ["상품 옵션과 구매 흐름 UI 구현", "장바구니·찜 데이터 연동", "ERD 기반 데이터베이스 설계 및 Docker 배포"],
    stack: ["Flask", "Python", "Docker", "Git"],
    images: [ecommerce1, ecommerce2],
    links: [
      { label: "GitHub", url: "https://github.com/project-flask/flask_project", type: "github" },
      { label: "Docker Hub", url: "https://hub.docker.com/r/seungchan1122/reborn", type: "external" },
    ],
    tone: "orange",
  },
  {
    number: "04",
    category: "PERSONAL PROJECT · API INTEGRATION",
    title: "도서 탐색 및 검색 서비스",
    subtitle: "외부 OpenAPI 기반 도서 검색 경험 구현",
    description:
      "외부 OpenAPI를 연동해 실시간 도서 데이터를 수집하고, 사용자가 원하는 책을 빠르게 발견할 수 있는 탐색·검색 화면을 구현한 개인 프로젝트입니다.",
    role: "기획 · UI/UX 설계 · 프론트엔드 개발 · API 연동",
    contribution: 100,
    highlights: ["메인·상세 페이지 전체 UI/UX 설계", "카테고리별 도서 탐색 및 검색 기능", "OpenAPI 데이터 연동과 사용자 경험 개선"],
    stack: ["HTML", "CSS", "JavaScript"],
    images: [bookstore1, bookstore2],
    links: [{ label: "Live Site", url: "https://changhwan0411.github.io/bookstore/", type: "external" }],
    tone: "violet",
  },
];

function Stack({ name }) {
  const icon = techIcons[name];
  return (
    <span className="stack-chip">
      {icon && <img src={icon} alt="" aria-hidden="true" />}
      {name}
    </span>
  );
}

function ProjectCard({ project }) {
  const [imageIndex, setImageIndex] = useState(0);
  const nextImage = () => setImageIndex((index) => (index + 1) % project.images.length);

  return (
    <article className={`project-card ${project.tone}`}>
      <div className="project-copy">
        <div className="project-topline">
          <span>{project.category}</span>
          <span className="project-number">{project.number}</span>
        </div>
        <h3>{project.title}</h3>
        <p className="project-subtitle">{project.subtitle}</p>
        <p className="project-description">{project.description}</p>

        <div className="role-box">
          <div>
            <span>MY ROLE</span>
            <strong>{project.role}</strong>
          </div>
          <div className="contribution">
            <span>CONTRIBUTION</span>
            <strong>{project.contribution}%</strong>
          </div>
        </div>
        <div className="contribution-bar" aria-label={`기여도 ${project.contribution}%`}>
          <span style={{ width: `${project.contribution}%` }} />
        </div>

        <ul className="project-highlights">
          {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
        </ul>
        {project.modelResults && (
          <div className="model-results">
            <div className="model-results-heading"><span>MODEL PERFORMANCE</span><b>최종 모델링 결과</b></div>
            <div className="model-result-grid">
              {project.modelResults.map((result) => (
                <div key={result.label}>
                  <span>{result.label}</span>
                  <strong>{result.model}</strong>
                  <b>{result.primary}</b>
                  <em>{result.secondary}</em>
                </div>
              ))}
            </div>
          </div>
        )}
        <div className="stack-list">
          {project.stack.map((tech) => <Stack key={tech} name={tech} />)}
        </div>
        <div className="project-links">
          {project.links.map((link) => (
            <a className={`github-link ${link.type === "dashboard" ? "dashboard-link" : ""}`} href={link.url} target="_blank" rel="noreferrer" key={link.url}>
              {link.type === "github" ? <GithubIcon size={17} /> : <ExternalLink size={16} />}
              {link.label} <ArrowDownRight size={16} />
            </a>
          ))}
        </div>
      </div>

      <button className={`project-visual ${project.imageFit === "contain" ? "image-contain" : ""}`} type="button" onClick={nextImage} aria-label="프로젝트 이미지 변경">
        <div className="browser-bar"><i /><i /><i /><span>project preview</span></div>
        <img src={project.images[imageIndex]} alt={`${project.title} 프로젝트 화면`} />
        {project.images.length > 1 && <span className="image-hint">click to view next</span>}
      </button>
    </article>
  );
}

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");

  const navigate = (id) => {
    setActive(id);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Outfit:wght@400;500;600;700;800&family=Pretendard:wght@400;500;600;700&display=swap');`}</style>
      <nav className="top-nav" aria-label="메인 메뉴">
        <button className="brand" onClick={() => navigate("home")}>Changhwan Seo</button>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="메뉴 열기">{menuOpen ? <X /> : <Menu />}</button>
        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          {[['home', 'Home'], ['about', 'About'], ['profile', 'Profile'], ['projects', 'Projects'], ['contact', 'Contact']].map(([id, label]) => (
            <button key={id} className={active === id ? "active" : ""} onClick={() => navigate(id)}>{label}</button>
          ))}
        </div>
        <a className="nav-contact" href="mailto:fani411@naver.com">Let&apos;s talk <ArrowDownRight size={16} /></a>
      </nav>

      {active === "home" && <section id="home" className="hero-section page-enter">
        <div className="hero-glow glow-one" /><div className="hero-glow glow-two" />
        <div className="hero-inner">
          <p className="eyebrow"><Sparkles size={15} /> PORTFOLIO · 2026</p>
          <h1>Build with <em>data.</em><br />Move with ideas.</h1>
          <p className="hero-description">데이터와 AI를 바탕으로 사람에게 닿는<br />서비스 경험을 설계하는 기획자입니다.</p>
          <div className="hero-actions">
            <button className="primary-button" onClick={() => navigate("projects")}>프로젝트 보기 <ArrowDownRight size={18} /></button>
            <button className="text-button" onClick={() => navigate("about")}>About me <ChevronDown size={18} /></button>
          </div>
        </div>
        <div className="hero-orbit" aria-hidden="true"><span>AI</span><span>DATA</span><span>IDEA</span><b>SEO</b></div>
        <button className="scroll-cue" onClick={() => navigate("about")}>SCROLL TO EXPLORE <ChevronDown size={17} /></button>
      </section>}

      {active === "about" && <section id="about" className="about-section section-wrap page-enter">
        <div className="section-label">01 · ABOUT</div>
        <div className="about-grid">
          <div><h2>분석에서<br /><mark>경험</mark>까지.</h2></div>
          <div className="about-content">
            <p className="lead">비즈니스 관점과 개발 언어를 함께 이해하며, 데이터를 더 설득력 있는 서비스 경험으로 연결합니다.</p>
            <p>경영정보를 전공하며 비즈니스와 IT가 만나는 지점을 배웠습니다. 생성형 AI와 풀스택 프로젝트 경험을 토대로, 아이디어를 실제로 작동하는 서비스까지 구체화합니다.</p>
            <div className="strength-grid">
              <div><BarChart3 /><strong>Data-driven</strong><span>인사이트를 행동으로</span></div>
              <div><Braces /><strong>Build-minded</strong><span>기획부터 구현까지</span></div>
              <div><Database /><strong>AI-ready</strong><span>기술을 경험으로</span></div>
            </div>
          </div>
        </div>
        <div className="about-bottom">
          <p>IDEA → INSIGHT → EXPERIENCE</p>
          <div className="about-metrics">
            <div><strong>04</strong><span>PROJECTS<br />BUILT</span></div>
            <div><strong>AI</strong><span>TOOLS &amp;<br />WORKFLOWS</span></div>
            <div><strong>5Y</strong><span>GLOBAL<br />EXPERIENCE</span></div>
          </div>
          <p className="about-signoff">기획의 언어와 개발의 언어 사이를 연결합니다.</p>
        </div>
      </section>}

      {active === "profile" && <section id="profile" className="profile-section page-enter">
        <div className="section-wrap">
          <div className="section-label">02 · PROFILE</div>
          <h2 className="profile-title">About &amp; Profile</h2>
          <div className="profile-layout">
            <div className="profile-intro">
              <div className="profile-monogram">CS</div>
              <h3>글로벌 비즈니스 감각과<br />데이터 통찰력</h3>
              <p><strong>경영정보학(MIS) 전공</strong>을 통해 비즈니스와 IT 시스템의 연결고리를 깊이 이해하고 있습니다.</p>
              <p><strong>해외 5년 체류 경험</strong>을 바탕으로 다양성과 글로벌 타깃 수용성을 파악하는 감각을 길렀으며, 뛰어난 다국어 커뮤니케이션 능력을 보유하고 있습니다.</p>
              <p>풀스택 웹 개발 및 생성형 AI 프로젝트 경험을 통해 개발팀과의 유기적인 협업과 효율적인 서비스 기획이 가능합니다.</p>
            </div>
            <div className="profile-details">
              <div className="profile-panel">
                <p className="panel-label">PROFILE</p>
                <dl className="profile-facts">
                  <div><dt>NAME</dt><dd>서창환</dd></div>
                  <div><dt>BORN</dt><dd>2000.04</dd></div>
                  <div><dt>LOCATION</dt><dd>경기도 수원시</dd></div>
                  <div><dt>EMAIL</dt><dd>fani411@naver.com</dd></div>
                </dl>
              </div>
              <div className="profile-panel education-panel">
                <p className="panel-label">EDUCATION &amp; TRAINING</p>
                <dl className="education-list">
                  <div><dt>EDUCATION</dt><dd>명지대학교 — 경영정보학과</dd></div>
                  <div><dt>EDUCATION</dt><dd>British International School of Budapest — Business</dd></div>
                  <div><dt>TRAINING</dt><dd>기업 맞춤형 AI+X 융복합 인재 양성 과정 (MBC아카데미)</dd></div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>}

      {active === "projects" && <section id="projects" className="projects-section page-enter">
        <div className="section-wrap projects-heading">
          <div className="section-label">02 · SELECTED WORK</div>
          <h2>Projects that<br /><em>made an impact.</em></h2>
          <p>각 프로젝트에서 맡은 핵심 역할과 기여도를 한눈에 확인해 보세요.</p>
        </div>
        <div className="projects-list section-wrap">
          {projects.map((project) => <ProjectCard key={project.number} project={project} />)}
        </div>
      </section>}

      {active === "contact" && <section id="contact" className="contact-section page-enter">
        <div className="contact-noise" />
        <p className="eyebrow"><Mail size={15} /> GET IN TOUCH</p>
        <h2>데이터에서 기회를 찾고,<br /><em>경험으로 성과를 만듭니다.</em></h2>
        <p className="contact-message">분석력과 실행력을 바탕으로, 고객에게 닿는<br />더 나은 서비스 경험을 함께 설계하겠습니다.</p>
        <a href="mailto:fani411@naver.com" aria-label="이메일 보내기"><Mail size={23} /> Email <ArrowDownRight size={23} /></a>
        <div className="contact-badges" aria-label="핵심 역량">
          <span>DATA-DRIVEN</span><span>AI-READY</span><span>FULL-STACK</span>
        </div>
        <p className="contact-footer">© 2026 CHANGHWAN SEO · DATA &amp; AI DRIVEN</p>
      </section>}
    </main>
  );
}
