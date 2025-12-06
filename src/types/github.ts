export interface GitHubUser {
  login: string;
  id: number;
  avatar_url: string;
  name: string | null;
  bio: string | null;
  public_repos: number;
  followers: number;
  created_at: string;
  location: string | null;
  blog: string | null;
  linkedIn: string | null;
}

export interface GitHubError {
  message: string;
  documentation_url?: string;
}