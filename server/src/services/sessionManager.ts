const sessions: Map<string, boolean> = new Map();

export const createSession = (username: string) => {
  sessions.set(username, true);
};

export const deleteSession = (username: string) => {
  sessions.delete(username);
};

export const existsSession = (username: string) => {
  return sessions.has(username);
};
