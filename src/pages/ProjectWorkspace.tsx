import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  Check,
  Code2,
  Eye,
  FileCode2,
  Loader2,
  Monitor,
  Palette,
  Save,
  Send,
  Smartphone,
  Sparkles,
  Tablet,
} from 'lucide-react';
import { clsx } from 'clsx';
import { ElvorynLogo } from '../components/brand/ElvorynLogo';
import { useAuth } from '../context/AuthContext';
import { api } from '../lib/api';
import type { Project, ProjectFile, VisualTokens } from '../types/app';

function extractPreviewPayload(files: ProjectFile[]) {
  return {
    type: 'elvoryn-preview-render',
    html: files.find((f) => f.path === 'index.html')?.content || '<h1>Empty Project</h1>',
    css: files.find((f) => f.path === 'styles.css')?.content || '',
    js: files.find((f) => f.path === 'app.js')?.content || '',
  };
}

interface SandboxedPreviewFrameProps {
  title: string;
  files: ProjectFile[];
  className: string;
}

const SandboxedPreviewFrame: React.FC<SandboxedPreviewFrameProps> = ({
  title,
  files,
  className,
}) => {
  const iframeRef = React.useRef<HTMLIFrameElement>(null);
  const [frameReady, setFrameReady] = useState(false);

  const postFiles = React.useCallback(() => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    win.postMessage(extractPreviewPayload(files), '*');
  }, [files]);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (
        event.source === iframeRef.current?.contentWindow &&
        event.data?.type === 'elvoryn-preview-ready'
      ) {
        setFrameReady(true);
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  useEffect(() => {
    if (frameReady) {
      postFiles();
    }
  }, [frameReady, postFiles]);

  return (
    <iframe
      ref={iframeRef}
      title={title}
      src="/preview-frame.html"
      sandbox="allow-scripts"
      onLoad={postFiles}
      className={className}
    />
  );
};

export const ProjectWorkspace: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  const { authenticated, loading: authLoading } = useAuth();

  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<'preview' | 'code' | 'visual'>('preview');
  const [viewport, setViewport] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [selectedFilePath, setSelectedFilePath] = useState<string>('index.html');
  const [draftFiles, setDraftFiles] = useState<ProjectFile[]>([]);
  const [draftTokens, setDraftTokens] = useState<VisualTokens | null>(null);

  const [saving, setSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  const [instruction, setInstruction] = useState('');
  const [refining, setRefining] = useState(false);

  useEffect(() => {
    if (authLoading) return;
    if (!authenticated) {
      navigate('/landing', { replace: true });
      return;
    }
    if (!projectId) {
      navigate('/workspace', { replace: true });
      return;
    }

    let cancelled = false;
    (async () => {
      try {
        const res = await api.getProject(projectId);
        if (!cancelled) {
          setProject(res.project);
          setDraftFiles(res.project.files);
          setDraftTokens(res.project.visualTokens);
          if (res.project.files[0]) {
            setSelectedFilePath(res.project.files[0].path);
          }
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Unable to load project.');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [authLoading, authenticated, navigate, projectId]);

  const selectedFile = draftFiles.find((f) => f.path === selectedFilePath) ?? draftFiles[0];

  const handleFileEdit = (content: string) => {
    setDraftFiles((prev) =>
      prev.map((f) => (f.path === selectedFilePath ? { ...f, content } : f))
    );
  };

  const handleSaveFiles = async () => {
    if (!project || saving) return;
    setSaving(true);
    setError(null);
    try {
      const res = await api.updateProject(project.id, { files: draftFiles });
      setProject(res.project);
      setDraftFiles(res.project.files);
      setSavedNotice(true);
      window.setTimeout(() => setSavedNotice(false), 1800);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save changes.');
    } finally {
      setSaving(false);
    }
  };

  const handleSaveVisualTokens = async (nextTokens: VisualTokens) => {
    if (!project) return;
    setDraftTokens(nextTokens);
    setSaving(true);
    setError(null);
    try {
      const res = await api.updateProject(project.id, { visualTokens: nextTokens });
      setProject(res.project);
      setDraftFiles(res.project.files);
      setDraftTokens(res.project.visualTokens);
      setSavedNotice(true);
      window.setTimeout(() => setSavedNotice(false), 1500);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update visual tokens.');
    } finally {
      setSaving(false);
    }
  };

  const handleRefine = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = instruction.trim();
    if (!project || !clean || refining) return;
    setRefining(true);
    setError(null);
    try {
      const res = await api.refineProject(project.id, clean);
      setProject(res.project);
      setDraftFiles(res.project.files);
      setDraftTokens(res.project.visualTokens);
      setInstruction('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Refinement failed.');
    } finally {
      setRefining(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-alabaster flex items-center justify-center gap-2.5 text-graphite">
        <Loader2 className="w-5 h-5 animate-spin text-cobalt" />
        <span>Loading development workspace...</span>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-alabaster flex flex-col items-center justify-center p-6 text-center">
        <h1 className="font-display font-semibold text-[22px] text-ink">
          Project not found
        </h1>
        <p className="mt-2 text-[14px] text-graphite">{error || 'This project could not be loaded.'}</p>
        <Link
          to="/workspace"
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-ink text-porcelain px-5 py-2.5 text-[13.5px] font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Workspace
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-alabaster text-ink">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      {/* Workspace Topbar */}
      <header className="h-14 border-b border-ink/[0.09] bg-porcelain px-4 flex items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <Link
            to="/workspace"
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full hover:bg-limestone text-[13px] font-medium text-graphite hover:text-ink transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Projects</span>
          </Link>
          <span className="h-5 w-px bg-ink/10" />
          <ElvorynLogo size="sm" />
          <span className="hidden md:inline text-graphite">/</span>
          <span className="font-display font-semibold text-[15px] text-ink truncate">
            {project.name}
          </span>
          <span className="hidden lg:inline font-mono text-[10.5px] px-2.5 py-0.5 rounded-full bg-cobalt/10 text-cobalt">
            {project.category}
          </span>
        </div>

        {/* Center View Switcher */}
        <div className="inline-flex rounded-full bg-alabaster border border-ink/[0.09] p-1">
          {[
            { id: 'preview', label: 'Preview', icon: Eye },
            { id: 'code', label: 'Code', icon: Code2 },
            { id: 'visual', label: 'Visual', icon: Palette },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setActiveTab(id as 'preview' | 'code' | 'visual')}
              className={clsx(
                'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[12.5px] font-medium transition-colors',
                activeTab === id
                  ? 'bg-ink text-porcelain'
                  : 'text-graphite hover:text-ink'
              )}
            >
              <Icon className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{label}</span>
            </button>
          ))}
        </div>

        {/* Right Save Status */}
        <div className="flex items-center gap-2">
          {savedNotice && (
            <span className="hidden sm:inline-flex items-center gap-1 text-[12px] font-medium text-jade">
              <Check className="w-3.5 h-3.5" />
              Saved
            </span>
          )}
          <button
            type="button"
            onClick={handleSaveFiles}
            disabled={saving}
            className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full bg-ink text-porcelain text-[12.5px] font-medium hover:bg-[#1E202C] disabled:opacity-50"
          >
            {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
            <span>Save</span>
          </button>
        </div>
      </header>

      {error && (
        <div className="bg-vermilion-soft border-b border-vermilion/25 px-4 py-2 text-[13px] text-vermilion-text flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Main Split Workspace */}
      <main
        id="main-content"
        tabIndex={-1}
        className="flex-1 grid grid-cols-1 lg:grid-cols-12 min-h-[calc(100vh-3.5rem)] focus:outline-none"
      >
        {/* Left AI Assistant + File Explorer */}
        <aside className="lg:col-span-4 xl:col-span-3 border-b lg:border-b-0 lg:border-r border-ink/[0.09] bg-porcelain flex flex-col">
          {/* File Explorer Strip */}
          <div className="p-3.5 border-b border-ink/[0.08]">
            <div className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-graphite mb-2">
              Project Files
            </div>
            <div className="flex flex-wrap lg:flex-col gap-1">
              {draftFiles.map((file) => (
                <button
                  key={file.path}
                  type="button"
                  onClick={() => {
                    setSelectedFilePath(file.path);
                    setActiveTab('code');
                  }}
                  className={clsx(
                    'flex items-center gap-2 px-2.5 py-1.5 rounded-xl font-mono text-[12px] transition-colors',
                    selectedFilePath === file.path && activeTab === 'code'
                      ? 'bg-ink text-porcelain'
                      : 'text-ink hover:bg-alabaster'
                  )}
                >
                  <FileCode2 className="w-3.5 h-3.5 shrink-0" />
                  <span>{file.path}</span>
                </button>
              ))}
            </div>
          </div>

          {/* AI Refinement Thread */}
          <div className="flex-1 flex flex-col min-h-[320px]">
            <div className="px-4 py-3 border-b border-ink/[0.07] flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-vermilion" />
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] font-semibold text-ink">
                AI Refinement Assistant
              </span>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3 max-h-[420px] lg:max-h-none">
              {project.messages.map((msg) => (
                <div
                  key={msg.id}
                  className={clsx(
                    'rounded-2xl p-3 text-[13px] leading-relaxed',
                    msg.role === 'user'
                      ? 'bg-ink text-porcelain ml-5'
                      : 'bg-alabaster border border-ink/[0.08] text-ink mr-3'
                  )}
                >
                  <p>{msg.content}</p>
                  {msg.changedFiles && msg.changedFiles.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1">
                      {msg.changedFiles.map((f) => (
                        <span
                          key={f}
                          className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-porcelain border border-ink/10 text-graphite"
                        >
                          {f}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <form
              onSubmit={handleRefine}
              className="p-3.5 border-t border-ink/[0.08] bg-silk"
            >
              <div className="flex gap-2">
                <input
                  type="text"
                  value={instruction}
                  disabled={refining}
                  onChange={(e) => setInstruction(e.target.value)}
                  placeholder="Ask AI to refine color, layout, or add a section..."
                  className="flex-1 h-10 rounded-xl bg-porcelain border border-ink/15 px-3 text-[13px] text-ink placeholder:text-graphite focus:border-cobalt focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={refining || !instruction.trim()}
                  aria-label="Send refinement prompt"
                  className="w-10 h-10 rounded-xl bg-vermilion text-porcelain flex items-center justify-center hover:bg-vermilion-hover disabled:bg-[#E8EBF2] disabled:text-graphite shrink-0"
                >
                  {refining ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                </button>
              </div>
            </form>
          </div>
        </aside>

        {/* Right Interactive Canvas: Live Preview / Code / Visual Controls */}
        <section className="lg:col-span-8 xl:col-span-9 flex flex-col bg-alabaster/70">
          {activeTab === 'preview' && (
            <div className="flex-1 flex flex-col p-4 sm:p-6">
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-graphite">
                  Live Application Preview
                </span>
                <div className="inline-flex rounded-full bg-porcelain border border-ink/10 p-1">
                  {[
                    { id: 'desktop', icon: Monitor, label: 'Desktop' },
                    { id: 'tablet', icon: Tablet, label: 'Tablet' },
                    { id: 'mobile', icon: Smartphone, label: 'Mobile' },
                  ].map(({ id, icon: Icon, label }) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setViewport(id as 'desktop' | 'tablet' | 'mobile')}
                      aria-label={label}
                      className={clsx(
                        'p-1.5 rounded-full transition-colors',
                        viewport === id
                          ? 'bg-ink text-porcelain'
                          : 'text-graphite hover:text-ink'
                      )}
                    >
                      <Icon className="w-3.5 h-3.5" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex-1 flex justify-center">
                <SandboxedPreviewFrame
                  title={`${project.name} Live Preview`}
                  files={draftFiles}
                  className={clsx(
                    'h-[680px] lg:h-full min-h-[560px] rounded-2xl bg-porcelain border border-ink/12 shadow-elevated transition-all duration-300',
                    viewport === 'desktop' && 'w-full',
                    viewport === 'tablet' && 'w-[768px] max-w-full',
                    viewport === 'mobile' && 'w-[390px] max-w-full'
                  )}
                />
              </div>
            </div>
          )}

          {activeTab === 'code' && selectedFile && (
            <div className="flex-1 flex flex-col p-4 sm:p-6">
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[12px] font-semibold text-ink">
                  {selectedFile.path}
                </span>
                <span className="font-mono text-[11px] text-graphite">
                  {selectedFile.language.toUpperCase()}
                </span>
              </div>
              <textarea
                value={selectedFile.content}
                onChange={(e) => handleFileEdit(e.target.value)}
                spellCheck={false}
                className="flex-1 min-h-[560px] w-full rounded-2xl bg-[#171923] text-white/95 font-mono text-[13px] leading-relaxed p-5 focus:outline-none focus:ring-2 focus:ring-cobalt"
              />
            </div>
          )}

          {activeTab === 'visual' && draftTokens && (
            <div className="flex-1 grid grid-cols-1 xl:grid-cols-12 gap-6 p-4 sm:p-6">
              <div className="xl:col-span-5 rounded-2xl bg-porcelain border border-ink/10 p-5 space-y-5 shadow-paper h-fit">
                <div>
                  <h2 className="font-display font-semibold text-[18px] text-ink">
                    Visual Token Editor
                  </h2>
                  <p className="text-[13px] text-graphite mt-1">
                    Changes write directly to styles.css, index.html, and project config.
                  </p>
                </div>

                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-[0.12em] text-graphite mb-2">
                    Accent Color
                  </label>
                  <div className="flex items-center gap-2.5 flex-wrap">
                    {['#2266EE', '#C93D1B', '#0A6E4F', '#B7791F', '#12131A'].map((hex) => (
                      <button
                        key={hex}
                        type="button"
                        onClick={() =>
                          void handleSaveVisualTokens({ ...draftTokens, accentColor: hex })
                        }
                        className={clsx(
                          'w-8 h-8 rounded-full border-2 transition-transform',
                          draftTokens.accentColor === hex
                            ? 'scale-110 border-ink'
                            : 'border-transparent'
                        )}
                        style={{ backgroundColor: hex }}
                        aria-label={`Set accent color ${hex}`}
                      />
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex justify-between font-mono text-[11px] uppercase tracking-[0.12em] text-graphite mb-2">
                    <span>Corner Radius</span>
                    <span className="text-ink font-semibold">{draftTokens.borderRadius}px</span>
                  </div>
                  <input
                    type="range"
                    min={4}
                    max={24}
                    value={draftTokens.borderRadius}
                    onChange={(e) =>
                      void handleSaveVisualTokens({
                        ...draftTokens,
                        borderRadius: Number(e.target.value),
                      })
                    }
                    className="w-full accent-ink"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-[0.12em] text-graphite mb-1.5">
                    Heading Text
                  </label>
                  <input
                    type="text"
                    value={draftTokens.headingText}
                    onChange={(e) =>
                      setDraftTokens({ ...draftTokens, headingText: e.target.value })
                    }
                    onBlur={() => void handleSaveVisualTokens(draftTokens)}
                    className="w-full h-10 rounded-xl bg-alabaster border border-ink/12 px-3 text-[13.5px] text-ink"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-[0.12em] text-graphite mb-1.5">
                    Subheading Text
                  </label>
                  <textarea
                    rows={2}
                    value={draftTokens.subheadingText}
                    onChange={(e) =>
                      setDraftTokens({ ...draftTokens, subheadingText: e.target.value })
                    }
                    onBlur={() => void handleSaveVisualTokens(draftTokens)}
                    className="w-full rounded-xl bg-alabaster border border-ink/12 p-3 text-[13.5px] text-ink resize-none"
                  />
                </div>
              </div>

              <div className="xl:col-span-7">
                <SandboxedPreviewFrame
                  title={`${project.name} Visual Editor Preview`}
                  files={draftFiles}
                  className="w-full h-[600px] rounded-2xl bg-porcelain border border-ink/12 shadow-elevated"
                />
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  );
};
