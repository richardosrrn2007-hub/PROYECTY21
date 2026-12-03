import './embed.css';
import { createRoot } from 'react-dom/client';
import HeroAcademy from '../src/sections/HeroAcademy';
import RoadmapAcademy from '../src/sections/RoadmapAcademy';

// Mounts the LFX Academy block into the compiled V12 page, right before the signals section.
const mount = () => {
  const before = document.querySelector('#senales');
  if (!before) return setTimeout(mount, 200);
  const host = document.createElement('div');
  host.id = 'lfx-academy';
  before.before(host);
  createRoot(host).render(<><HeroAcademy /><RoadmapAcademy /></>);
};
mount();
