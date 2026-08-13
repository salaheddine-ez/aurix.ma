"use client";

export type Account = {
  name: string;
  email: string;
  password: string;
};

const USERS_KEY = "aurix_demo_users";
const SESSION_KEY = "aurix_demo_session";

function readUsers(): Account[] {
  try {
    const raw = window.localStorage.getItem(USERS_KEY);
    return raw ? (JSON.parse(raw) as Account[]) : [];
  } catch {
    return [];
  }
}

function writeUsers(users: Account[]) {
  window.localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function getSession(): { name: string; email: string } | null {
  try {
    const raw = window.localStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as { name: string; email: string }) : null;
  } catch {
    return null;
  }
}

export function signUp(name: string, email: string, password: string): boolean {
  const normalized = email.trim().toLowerCase();
  const users = readUsers();
  if (users.some((user) => user.email === normalized)) {
    return false;
  }
  const account: Account = { name: name.trim(), email: normalized, password };
  writeUsers([...users, account]);
  window.localStorage.setItem(
    SESSION_KEY,
    JSON.stringify({ name: account.name, email: account.email })
  );
  return true;
}

export function signIn(email: string, password: string): boolean {
  const normalized = email.trim().toLowerCase();
  const account = readUsers().find(
    (user) => user.email === normalized && user.password === password
  );
  if (!account) {
    return false;
  }
  window.localStorage.setItem(
    SESSION_KEY,
    JSON.stringify({ name: account.name, email: account.email })
  );
  return true;
}

export function signOut() {
  window.localStorage.removeItem(SESSION_KEY);
}
