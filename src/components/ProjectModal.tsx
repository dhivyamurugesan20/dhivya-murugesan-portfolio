import { useEffect, useState } from 'react';
import { Check, ExternalLink, FolderGit2, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  activeTab: 'overview' | 'code';
  onTabChange: (tab: 'overview' | 'code') => void;
  onClose: () => void;
  repoUrl: string;
  onSaveRepoUrl: (projectId: string, url: string) => void;
}

export function ProjectModal({
  project,
  activeTab,
  onTabChange,
  onClose,
  repoUrl,
  onSaveRepoUrl,
}: ProjectModalProps) {
  const [urlInput, setUrlInput] = useState(repoUrl);
  const [urlError, setUrlError] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    setUrlInput(repoUrl);
    setUrlError('');
    setSavedNotice(false);
  }, [project?.id, repoUrl]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const handleSaveLink = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = urlInput.trim();
    if (!trimmed) {
      onSaveRepoUrl(project.id, '');
      setUrlError('');
      setSavedNotice(true);
      setTimeout(() => setSavedNotice(false), 2000);
      return;
    }

    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
        setUrlError('Enter a valid https:// or http:// repository URL.');
        return;
      }
      onSaveRepoUrl(project.id, parsed.toString());
      setUrlError('');
      setSavedNotice(true);
      setTimeout(() => setSavedNotice(false), 2500);
    } catch {
      setUrlError('Enter a valid URL such as https://github.com/username/repo.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-[#111315]/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[820px] max-h-[90vh] bg-[#FFFFFF] rounded-2xl border border-[#E2E5EA] overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 md:px-8 pt-7 pb-5 bg-[#F6F7F9] border-b border-[#E2E5EA] flex items-start justify-between gap-6 shrink-0">
          <div>
            <p className="text-xs font-medium text-[#1D4ED8] mb-2">
              {project.categoryLabel}
            </p>
            <h3
              id="project-modal-title"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111315]"
            >
              {project.title}
            </h3>
            <p className="mt-2 text-sm text-[#555D66] max-w-[58ch]">
              {project.shortDescription}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="w-10 h-10 rounded-lg bg-[#FFFFFF] border border-[#E2E5EA] hover:border-[#C6CDD6] text-[#111315] inline-flex items-center justify-center transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 md:px-8 pt-4 border-b border-[#E2E5EA] flex items-center gap-6 shrink-0 bg-[#FFFFFF]">
          <button
            type="button"
            onClick={() => onTabChange('overview')}
            className={`pb-3 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'overview'
                ? 'border-[#1D4ED8] text-[#111315]'
                : 'border-transparent text-[#555D66] hover:text-[#111315]'
            }`}
          >
            Project Overview
          </button>
          <button
            type="button"
            onClick={() => onTabChange('code')}
            className={`pb-3 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'code'
                ? 'border-[#1D4ED8] text-[#111315]'
                : 'border-transparent text-[#555D66] hover:text-[#111315]'
            }`}
          >
            Code & Repository
          </button>
        </div>

        <div className="p-6 md:p-8 overflow-y-auto flex-1 space-y-8">
          {activeTab === 'overview' ? (
            <>
              <div>
                <h4 className="font-display text-base font-semibold text-[#111315] mb-2">
                  About the Project
                </h4>
                <p className="text-[15px] leading-[1.7] text-[#555D66]">
                  {project.overview}
                </p>
              </div>

              <div>
                <h4 className="font-display text-base font-semibold text-[#111315] mb-3">
                  Key Features
                </h4>
                <ul className="divide-y divide-[#ECEDF0] border-y border-[#ECEDF0]">
                  {project.highlights.map((item, idx) => (
                    <li
                      key={item}
                      className="py-3 flex items-baseline gap-4 text-[14.5px] leading-[1.6] text-[#2A3038]"
                    >
                      <span className="font-mono text-xs tabular-nums text-[#1D4ED8] shrink-0">
                        0{idx + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-display text-sm font-semibold text-[#111315] mb-2">
                    Technology Stack
                  </h4>
                  <p className="text-sm leading-[1.7] text-[#555D66]">
                    {project.stack.join(' · ')}
                  </p>
                </div>
                <div>
                  <h4 className="font-display text-sm font-semibold text-[#111315] mb-2">
                    Scope & Focus
                  </h4>
                  <p className="text-sm leading-[1.7] text-[#555D66]">
                    {project.roleSummary}
                  </p>
                </div>
              </div>
            </>
          ) : (
            <>
              <div>
                <h4 className="font-display text-base font-semibold text-[#111315] mb-2">
                  Architecture Notes
                </h4>
                <p className="text-[15px] leading-[1.7] text-[#555D66]">
                  {project.architectureNote}
                </p>
              </div>

              <div>
                <h4 className="font-display text-base font-semibold text-[#111315] mb-3">
                  Project Structure Outline
                </h4>
                <pre className="p-5 rounded-xl bg-[#F6F7F9] border border-[#E2E5EA] font-mono text-[13px] leading-[1.75] text-[#111315] overflow-x-auto">
                  {project.folderStructure.join('\n')}
                </pre>
              </div>

              <div className="pt-4 border-t border-[#E2E5EA]">
                <div className="flex items-center gap-2 mb-2">
                  <FolderGit2 className="w-4 h-4 text-[#1D4ED8]" />
                  <h4 className="font-display text-base font-semibold text-[#111315]">
                    Repository Link
                  </h4>
                </div>
                <p className="text-sm text-[#555D66] mb-4">
                  Attach your GitHub URL for {project.title} to enable the direct external code link on the portfolio card. Saved locally in your browser.
                </p>

                <form onSubmit={handleSaveLink} className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="url"
                    value={urlInput}
                    onChange={(e) => {
                      setUrlInput(e.target.value);
                      if (urlError) setUrlError('');
                    }}
                    placeholder={`https://github.com/username/${project.id}`}
                    className="flex-1 px-4 py-2.5 text-sm bg-[#FFFFFF] border border-[#D4D8DF] rounded-lg text-[#111315] placeholder:text-[#8A939E] focus:border-[#1D4ED8]"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2.5 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Save Link
                  </button>
                </form>

                {urlError && (
                  <p className="mt-2 text-xs font-medium text-[#B91C1C]" role="alert">
                    {urlError}
                  </p>
                )}

                {savedNotice && (
                  <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#15803D]">
                    <Check className="w-3.5 h-3.5" />
                    <span>Repository link updated.</span>
                  </p>
                )}

                {repoUrl && (
                  <div className="mt-4">
                    <a
                      href={repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:text-[#1E40AF] underline underline-offset-4"
                    >
                      <span>Open {project.title} Repository</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
