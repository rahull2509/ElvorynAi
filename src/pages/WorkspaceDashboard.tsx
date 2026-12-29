import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  ArrowUpRight,
  Clock,
  FolderOpen,
  Loader2,
  LogOut,
  Plus,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { ElvorynLogo } from '../components/brand/ElvorynLogo';
import { useAuth } from '../context/AuthContext';
import { api } from '../lib/api';
import type { Project } from '../types/app';

export const WorkspaceDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { user, authenticated, loading: authLoading, signOut, setProjectCount } = useAuth();

  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [prompt, setPrompt] = useState('');
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (authLoading) return;
    if (!authenticated) {
      navigate('/landing', { replace: true });
      return;
    }

    let cancelled = false;
    (async () => {
      try {
        const res = await api.listProjects();
        if (!cancelled) {
          setProjects(res.projects);
          setProjectCount(res.projects.length);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to load projects.');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [authLoading, authenticated, navigate, setProjectCount]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = prompt.trim();
    if (clean.length < 4 || creating) return;
    setError(null);
    setCreating(true);
    try {
      const { project } = await api.createProject(clean);
      await api.generateProject(project.id, clean);
      setProjectCount((c) => c + 1);
      navigate(`/workspace/${project.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not create project.');
      setCreating(false);
    }
  };

  const handleDelete = async (projectId: string) => {
    try {
      await api.deleteProject(projectId);
      setProjects((prev) => {
        const next = prev.filter((p) => p.id !== projectId);
        setProjectCount(next.length);
        return next;
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not delete project.');
    }
  };

  const handleSignOut = async () => {
    await signOut();
    navigate('/landing');
  };

  return (
    <div className="min-h-screen bg-alabaster text-ink">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <header className="sticky top-0 z-30 border-b border-ink/[0.08] bg-porcelain/90 backdrop-blur-md">
        <div className="mx-auto max-w-[1260px] px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <Link to="/landing" aria-label="ElvorynAi Landing Page">
              <ElvorynLogo size="sm" />
            </Link>
            <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-[0.14em] text-graphite px-2.5 py-1 rounded-full bg-alabaster border border-ink/[0.08]">
              Projects Workspace
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/landing"
              className="text-[13px] font-medium text-graphite hover:text-ink transition-colors"
            >
              Landing Page
            </Link>
            {user && (
              <span className="hidden sm:inline-flex items-center rounded-full bg-limestone px-3 py-1 text-[12.5px] font-medium text-ink">
                {user.name}
              </span>
            )}
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full border border-ink/12 bg-porcelain text-[13px] font-medium text-ink hover:bg-limestone transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <main id="main-content" tabIndex={-1} className="mx-auto max-w-[1260px] px-4 sm:px-8 py-10 sm:py-14 focus:outline-none">
        {/* Quick New Project Composer */}
        <section className="rounded-[26px] bg-porcelain border border-ink/[0.09] p-6 sm:p-8 shadow-paper mb-10">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-vermilion-text font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            Build a New Application
          </div>
          <h1 className="font-display font-semibold text-[26px] sm:text-[32px] tracking-[-0.025em] text-ink">
            What would you like to create next{user ? `, ${user.name.split(' ')[0]}` : ''}?
          </h1>

          <form onSubmit={handleCreate} className="mt-5 flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={prompt}
              disabled={creating}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe the application you want to build..."
              className="flex-1 h-12 rounded-2xl bg-alabaster border border-ink/15 px-4 text-[14.5px] text-ink placeholder:text-graphite focus:border-cobalt focus:outline-none"
            />
            <button
              type="submit"
              disabled={creating || prompt.trim().length < 4}
              className="h-12 px-6 rounded-2xl bg-ink text-porcelain font-medium text-[14px] hover:bg-[#1E202C] transition-colors inline-flex items-center justify-center gap-2 disabled:opacity-50 shrink-0"
            >
              {creating ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Generating...</span>
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" />
                  <span>Generate Project</span>
                </>
              )}
            </button>
          </form>

          {error && (
            <div
              role="alert"
              className="mt-4 flex items-center gap-2 rounded-xl bg-vermilion-soft border border-vermilion/25 px-3.5 py-2.5 text-[13px] text-vermilion-text"
            >
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}
        </section>

        {/* Existing Projects List */}
        <section>
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-display font-semibold text-[20px] text-ink">
              Your Projects ({projects.length})
            </h2>
          </div>

          {loading ? (
            <div className="flex items-center gap-2 text-graphite py-10">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Loading your workspace...</span>
            </div>
          ) : projects.length === 0 ? (
            <div className="rounded-[24px] bg-porcelain border border-dashed border-ink/15 p-10 text-center">
              <FolderOpen className="w-8 h-8 text-graphite mx-auto mb-3" />
              <h3 className="font-display font-semibold text-[18px] text-ink">
                No projects yet
              </h3>
              <p className="mt-1.5 text-[14px] text-graphite max-w-md mx-auto">
                Enter an idea above or explore examples on the landing page to
                generate your first application.
              </p>
              <Link
                to="/landing"
                className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-ink text-porcelain px-5 py-2.5 text-[13.5px] font-medium"
              >
                Explore Landing Page
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {projects.map((proj) => (
                <article
                  key={proj.id}
                  className="group rounded-[22px] bg-porcelain border border-ink/[0.09] p-5 shadow-paper hover:shadow-elevated transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] px-2.5 py-1 rounded-full bg-cobalt/10 text-cobalt font-semibold">
                        {proj.category}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleDelete(proj.id)}
                        aria-label={`Delete ${proj.name}`}
                        className="p-2 rounded-lg text-graphite hover:text-vermilion-text hover:bg-vermilion/10 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <h3 className="font-display font-semibold text-[19px] text-ink">
                      {proj.name}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] text-graphite line-clamp-2 leading-relaxed">
                      {proj.prompt}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-ink/[0.08] flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 text-[12px] text-graphite">
                      <Clock className="w-3.5 h-3.5" />
                      {new Date(proj.updatedAt).toLocaleDateString()}
                    </span>
                    <Link
                      to={`/workspace/${proj.id}`}
                      className="inline-flex items-center gap-1 rounded-full bg-ink text-porcelain px-3.5 py-1.5 text-[12.5px] font-medium hover:bg-[#1E202C] transition-colors"
                    >
                      <span>Open Editor</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
};
