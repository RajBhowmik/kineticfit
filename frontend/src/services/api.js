const API = "/api";

function getHeaders() {
  const headers = { "Content-Type": "application/json" };
  const token = localStorage.getItem("kf_token");
  if (token) headers.Authorization = `Bearer ${token}`;
  return headers;
}

async function request(path, options = {}) {
  const res = await fetch(`${API}${path}`, {
    headers: getHeaders(),
    ...options,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Request failed");
  return data;
}

// Auth
export const register = (body) =>
  request("/auth/register", { method: "POST", body: JSON.stringify(body) });

export const login = (body) =>
  request("/auth/login", { method: "POST", body: JSON.stringify(body) });

export const getMe = () => request("/auth/me");

export const updateProfile = (body) =>
  request("/auth/me", { method: "PUT", body: JSON.stringify(body) });

// Motion Sessions
export const getMotionSessions = () => request("/motion-sessions");

export const createMotionSession = (body) =>
  request("/motion-sessions", { method: "POST", body: JSON.stringify(body) });

export const getMotionSession = (id) => request(`/motion-sessions/${id}`);

export const deleteMotionSession = (id) =>
  request(`/motion-sessions/${id}`, { method: "DELETE" });

// Training Plans
export const getTrainingPlans = () => request("/training-plans");

export const createTrainingPlan = (body) =>
  request("/training-plans", { method: "POST", body: JSON.stringify(body) });

export const getTrainingPlan = (id) => request(`/training-plans/${id}`);

export const updateTrainingPlan = (id, body) =>
  request(`/training-plans/${id}`, { method: "PUT", body: JSON.stringify(body) });

export const deleteTrainingPlan = (id) =>
  request(`/training-plans/${id}`, { method: "DELETE" });

// Recovery Logs
export const getRecoveryLogs = () => request("/recovery-logs");

export const createRecoveryLog = (body) =>
  request("/recovery-logs", { method: "POST", body: JSON.stringify(body) });

export const getRecoveryLog = (id) => request(`/recovery-logs/${id}`);

export const deleteRecoveryLog = (id) =>
  request(`/recovery-logs/${id}`, { method: "DELETE" });

// Teams
export const getTeams = () => request("/teams");

export const createTeam = (body) =>
  request("/teams", { method: "POST", body: JSON.stringify(body) });

export const joinTeam = (code) =>
  request("/teams/join", { method: "POST", body: JSON.stringify({ code }) });

export const getTeam = (id) => request(`/teams/${id}`);

export const deleteTeam = (id) =>
  request(`/teams/${id}`, { method: "DELETE" });

// Gear Recommendations
export const getGearRecommendations = () => request("/gear-recommendations");

export const createGearRecommendation = (body) =>
  request("/gear-recommendations", { method: "POST", body: JSON.stringify(body) });

// AI
export const generateTrainingPlan = (body) =>
  request("/ai/training-plan", { method: "POST", body: JSON.stringify(body) });

export const generateRecoveryInsight = () =>
  request("/ai/recovery-insight", { method: "POST" });

export const generateGearAnalysis = () =>
  request("/ai/gear-analysis", { method: "POST" });