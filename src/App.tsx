import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import {
  DEVELOPER,
  type ProjectCategory,
  type ProjectItem,
} from './data/portfolioData';

const REPO_STORAGE_KEY = 'portfolio_repo_links_v1';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [activeSkillFilter, setActiveSkillFilter] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [modalTab, setModalTab] = useState<'overview' | 'code'>('overview');
  const [repoLinks, setRepoLinks] = useState<Record<string, string>>({});

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(REPO_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object') {
          setRepoLinks(parsed);
        }
      }
    } catch {
      // Ignore malformed localStorage state
    }
  }, []);

  const handleSaveRepoUrl = (projectId: string, url: string) => {
    setRepoLinks((prev) => {
      const next = { ...prev };
      if (url) {
        next[projectId] = url;
      } else {
        delete next[projectId];
      }
      try {
        window.localStorage.setItem(REPO_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  };

  const handleOpenProject = (project: ProjectItem, tab: 'overview' | 'code') => {
    setSelectedProject(project);
    setModalTab(tab);
  };

  const handleSelectSkill = (skillName: string) => {
    setActiveSkillFilter((prev) => {
      if (prev && prev.toLowerCase() === skillName.toLowerCase()) {
        return null;
      }
      return skillName;
    });
    const el = document.querySelector('#projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F7F9] text-[#111315]">
      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <ProjectsSection
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          activeSkillFilter={activeSkillFilter}
          onClearSkillFilter={() => setActiveSkillFilter(null)}
          onOpenProject={handleOpenProject}
          repoLinks={repoLinks}
        />
        <SkillsSection
          activeSkillFilter={activeSkillFilter}
          onSelectSkill={handleSelectSkill}
        />
        <AboutSection />
        <ContactSection />
      </main>

      <footer className="bg-[#F6F7F9] border-t border-[#E2E5EA] py-8">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-[#555D66]">
            © {new Date().getFullYear()} {DEVELOPER.name}
          </p>

          <div className="flex items-center gap-6 text-sm text-[#555D66]">
            <a href="#projects" className="hover:text-[#111315] transition-colors">
              Projects
            </a>
            <a href="#skills" className="hover:text-[#111315] transition-colors">
              Skills
            </a>
            <a href="#about" className="hover:text-[#111315] transition-colors">
              About
            </a>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-1 font-medium text-[#111315] hover:text-[#1D4ED8] transition-colors cursor-pointer"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </footer>

      <ProjectModal
        project={selectedProject}
        activeTab={modalTab}
        onTabChange={setModalTab}
        onClose={() => setSelectedProject(null)}
        repoUrl={selectedProject ? repoLinks[selectedProject.id] || '' : ''}
        onSaveRepoUrl={handleSaveRepoUrl}
      />
    </div>
  );
}
