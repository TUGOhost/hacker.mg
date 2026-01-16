import { useEffect, useMemo, useState } from 'react';
import Navbar from './components/Navbar';
import { media, stats, timeline, works } from './data/content';
import { useActiveSection } from './hooks/useActiveSection';
import Biography from './sections/Biography';
import Contact from './sections/Contact';
import Footer from './sections/Footer';
import Hero from './sections/Hero';
import Legal from './sections/Legal';
import Media from './sections/Media';
import Posts from './sections/Posts';
import Stats from './sections/Stats';
import Works from './sections/Works';

type Theme = 'light' | 'dark';

const App = () => {
  const sectionItems = useMemo(
    () => [
      { id: 'home', label: 'Home' },
      { id: 'stats', label: 'Impact' },
      { id: 'biography', label: 'Biography' },
      { id: 'works', label: 'Works' },
      { id: 'media', label: 'Media' },
      { id: 'posts', label: 'Posts' },
      { id: 'contact', label: 'Contact' },
      { id: 'legal', label: 'Legal' }
    ],
    []
  );

  const activeId = useActiveSection(sectionItems.map((s) => s.id));
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === 'undefined') return 'dark';
    return (localStorage.getItem('theme') as Theme) || 'dark';
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('theme', theme);
  }, [theme]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="app">
      <Navbar
        items={sectionItems}
        activeId={activeId}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
      />
      <main>
        <Hero onPrimary={() => scrollToSection('biography')} onSecondary={() => scrollToSection('works')} />
        <Stats items={stats} />
        <Biography items={timeline} />
        <Works items={works} />
        <Media items={media} />
        <Posts />
        <Contact />
        <Legal />
      </main>
      <Footer />
    </div>
  );
};

export default App;
