import { ArrowUpRight } from 'lucide-react';

const projects = [
  { title: 'Super Dollar', chinese: '一元的旅程', href: 'https://superdollar.misa.ing/' },
  { title: 'Liquidity Unlocked', chinese: '现金的潜力', href: 'https://liquidity.misa.ing/' },
  { title: 'Book Bracket', chinese: '书中所爱', href: 'https://bookbracket.misa.ing/' },
  { title: 'Daily Calm', chinese: '每日安心咒语', href: '/anxin/' },
];
const socials = [
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/misazhangsydney/' },
  { name: 'YouTube', href: 'https://www.youtube.com/channel/UCNqGLubUmgy00uFghVz69CA' },
  { name: 'Spotify', href: 'https://open.spotify.com/artist/5GRIrbLhVXPUMwmlW9Ltm2' },
];
export default function Home() {
  return (
    <div className="universe">
      <div className="cosmos" aria-hidden="true">
        <img src="/milky-way-6000.webp" srcSet="/milky-way-2400.webp 2400w, /milky-way-4000.webp 4000w, /milky-way-6000.webp 6000w" sizes="(max-aspect-ratio: 2/1) 200vh, 100vw" alt="" fetchPriority="high" />
      </div>
      <main className="home">
        <header>
          <h1>misa<span>.</span></h1>
          <p className="tagline" lang="zh-CN">心有星河，手造世界。</p>
          <p className="tagline-en">Think deeply. Make beautifully.</p>
        </header>
        <nav className="projects" aria-label="Projects · 作品">
          {projects.map(({ title, chinese, href }) => (
            <a className="project-link" href={href} key={title} target="_blank" rel="noopener noreferrer" aria-label={`${title} · ${chinese} (opens in a new tab / 新标签页打开)`}>
              <span className="project-name">{title}<span lang="zh-CN">{chinese}</span></span>
              <ArrowUpRight size={22} strokeWidth={1.3} aria-hidden="true" />
            </a>
          ))}
        </nav>
        <nav className="socials" aria-label="Find Misa · 在这里找到我">
          {socials.map(({ name, href }) => <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${name} (opens in a new tab / 新标签页打开)`}>{name}</a>)}
        </nav>
      </main>
      <p className="image-credit"><a href="https://www.eso.org/public/images/eso0932a/" target="_blank" rel="noopener noreferrer">ESO/S. Brunier</a><span aria-hidden="true"> · </span><a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer" aria-label="Photo license: Creative Commons Attribution 4.0">CC BY 4.0</a></p>
    </div>
  );
}
