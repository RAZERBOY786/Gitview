import { useEffect, useState } from 'react';

import { useAuth } from '@/contexts/auth-context';

export interface GitHubUser {
  login: string;
  name: string;
  avatar_url: string;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
  html_url: string;
}

export interface GitHubRepo {
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  html_url: string;
  private: boolean;
  fork: boolean;
}

export interface GitHubEvent {
  id: string;
  type: string;
  repo: { name: string };
  created_at: string;
  payload: {
    ref?: string;
    ref_type?: string;
    commits?: { message: string }[];
  };
}

interface GitHubData {
  user: GitHubUser | null;
  repos: GitHubRepo[];
  events: GitHubEvent[];
  loading: boolean;
  error: string | null;
}

export function useGitHub(): GitHubData {
  const { username } = useAuth();
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [events, setEvents] = useState<GitHubEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const base = `https://api.github.com/users/${username}`;

  useEffect(() => {
    let cancelled = false;

    async function fetchAll() {
      try {
        const [userRes, reposRes, eventsRes] = await Promise.all([
          fetch(base),
          fetch(`${base}/repos?per_page=20&sort=updated`),
          fetch(`${base}/events?per_page=10`),
        ]);

        if (!userRes.ok || !reposRes.ok || !eventsRes.ok) {
          throw new Error('Failed to fetch GitHub data');
        }

        const [userData, reposData, eventsData] = await Promise.all([
          userRes.json(),
          reposRes.json(),
          eventsRes.json(),
        ]);

        if (!cancelled) {
          setUser(userData);
          setRepos(
            reposData.filter((r: GitHubRepo) => !r.fork).slice(0, 10),
          );
          setEvents(eventsData);
        }
      } catch (e) {
        if (!cancelled) {
          setError(e instanceof Error ? e.message : 'Unknown error');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchAll();
    return () => { cancelled = true; };
  }, [username]);

  return { user, repos, events, loading, error };
}
