/**
 * Эфемерное хранилище учётных данных строго в оперативной памяти
 * на время перехода регистрация/вход → подтверждение кода из email,
 * чтобы сразу авторизовать пользователя без повторного ввода пароля.
 */
type PendingCredentials = {
  identifier: string;
  password: string;
};

let pending: { verificationId: string; creds: PendingCredentials } | null = null;

export function setPendingCredentials(verificationId: string, creds: PendingCredentials): void {
  if (!verificationId) return;
  pending = { verificationId, creds };
}

export function consumePendingCredentials(verificationId: string): PendingCredentials | null {
  if (!pending || pending.verificationId !== verificationId) return null;
  const creds = pending.creds;
  pending = null;
  return creds;
}

export function clearPendingCredentials(): void {
  pending = null;
}
