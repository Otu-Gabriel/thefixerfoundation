export type ActionState = { error?: string; ok?: boolean };

export function str(fd: FormData, key: string) {
  return String(fd.get(key) ?? "").trim();
}

export function flag(fd: FormData, key: string) {
  return fd.getAll(key).includes("true");
}

export function intOr(fd: FormData, key: string, fallback = 0) {
  const value = Number(str(fd, key));
  return Number.isFinite(value) ? Math.round(value) : fallback;
}
