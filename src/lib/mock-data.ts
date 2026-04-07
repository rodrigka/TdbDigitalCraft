export type Environment = "Production" | "Développement" | "Test";
export type ServiceStatus = "actif" | "en développement" | "en pause" | "archivé";
export type ClientStatus = "actif" | "inactif" | "prospect";

export interface Client {
  id: string;
  name: string;
  logo: string;
  industry: string;
  contact: string;
  email: string;
  status: ClientStatus;
  plan: string;
  joinedAt: string;
  servicesCount: number;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  clientId: string;
  clientName: string;
  environment: Environment;
  status: ServiceStatus;
  technology: string;
  lastDeployedAt: string;
  uptime: number;
  requestsToday: number;
  errorsToday: number;
}

export interface UsageDataPoint {
  date: string;
  requests: number;
  errors: number;
  latency: number;
}

export interface LogEntry {
  id: string;
  timestamp: string;
  serviceId: string;
  serviceName: string;
  clientName: string;
  level: "info" | "warning" | "error" | "critical";
  message: string;
}

export const clients: Client[] = [
  { id: "c1", name: "MediSanté Plus", logo: "🏥", industry: "Santé", contact: "Dr. Élise Martin", email: "e.martin@medisante.fr", status: "actif", plan: "Enterprise", joinedAt: "2024-06-15", servicesCount: 3 },
  { id: "c2", name: "FinTech Solutions", logo: "💰", industry: "Finance", contact: "Marc Dubois", email: "m.dubois@fintechsol.com", status: "actif", plan: "Business", joinedAt: "2024-08-22", servicesCount: 2 },
  { id: "c3", name: "EduLearn AI", logo: "🎓", industry: "Éducation", contact: "Sophie Laurent", email: "s.laurent@edulearn.io", status: "actif", plan: "Enterprise", joinedAt: "2024-03-10", servicesCount: 2 },
  { id: "c4", name: "LogiTrack", logo: "🚚", industry: "Logistique", contact: "Pierre Moreau", email: "p.moreau@logitrack.fr", status: "actif", plan: "Starter", joinedAt: "2025-01-05", servicesCount: 1 },
  { id: "c5", name: "GreenEnergy Corp", logo: "⚡", industry: "Énergie", contact: "Camille Roux", email: "c.roux@greenenergy.eu", status: "actif", plan: "Business", joinedAt: "2024-11-18", servicesCount: 2 },
  { id: "c6", name: "RetailMax", logo: "🛒", industry: "Commerce", contact: "Julien Bernard", email: "j.bernard@retailmax.com", status: "actif", plan: "Enterprise", joinedAt: "2024-04-30", servicesCount: 1 },
  { id: "c7", name: "LexIA Avocats", logo: "⚖️", industry: "Juridique", contact: "Maître Fontaine", email: "a.fontaine@lexia.law", status: "actif", plan: "Business", joinedAt: "2025-02-14", servicesCount: 1 },
  { id: "c8", name: "AgriSmart", logo: "🌾", industry: "Agriculture", contact: "Thomas Petit", email: "t.petit@agrismart.fr", status: "prospect", plan: "—", joinedAt: "2026-03-20", servicesCount: 0 },
  { id: "c9", name: "UrbanPlan Studio", logo: "🏗️", industry: "Urbanisme", contact: "Léa Girard", email: "l.girard@urbanplan.fr", status: "inactif", plan: "Starter", joinedAt: "2024-09-01", servicesCount: 1 },
  { id: "c10", name: "CyberShield", logo: "🛡️", industry: "Cybersécurité", contact: "Nicolas Faure", email: "n.faure@cybershield.io", status: "actif", plan: "Enterprise", joinedAt: "2024-07-12", servicesCount: 2 },
];

export const services: Service[] = [
  { id: "s1", name: "Diagnostic IA", description: "Analyse d'imagerie médicale par deep learning", clientId: "c1", clientName: "MediSanté Plus", environment: "Production", status: "actif", technology: "PyTorch / FastAPI", lastDeployedAt: "2026-04-01", uptime: 99.97, requestsToday: 1842, errorsToday: 3 },
  { id: "s2", name: "Chatbot Patient", description: "Assistant conversationnel pour prise de RDV et FAQ", clientId: "c1", clientName: "MediSanté Plus", environment: "Production", status: "actif", technology: "LangChain / Next.js", lastDeployedAt: "2026-03-28", uptime: 99.92, requestsToday: 5210, errorsToday: 12 },
  { id: "s3", name: "Résumé Dossier", description: "Résumé automatique de dossiers patients", clientId: "c1", clientName: "MediSanté Plus", environment: "Développement", status: "en développement", technology: "Claude API / Python", lastDeployedAt: "2026-04-05", uptime: 95.5, requestsToday: 320, errorsToday: 45 },
  { id: "s4", name: "Détection Fraude", description: "Détection de transactions suspectes en temps réel", clientId: "c2", clientName: "FinTech Solutions", environment: "Production", status: "actif", technology: "Scikit-learn / Kafka", lastDeployedAt: "2026-03-15", uptime: 99.99, requestsToday: 28400, errorsToday: 7 },
  { id: "s5", name: "Scoring Crédit", description: "Modèle prédictif de scoring crédit", clientId: "c2", clientName: "FinTech Solutions", environment: "Test", status: "en développement", technology: "XGBoost / Flask", lastDeployedAt: "2026-04-03", uptime: 98.1, requestsToday: 890, errorsToday: 22 },
  { id: "s6", name: "Correction Auto", description: "Correction et feedback automatique des copies", clientId: "c3", clientName: "EduLearn AI", environment: "Production", status: "actif", technology: "Claude API / React", lastDeployedAt: "2026-03-20", uptime: 99.85, requestsToday: 3150, errorsToday: 8 },
  { id: "s7", name: "Parcours Adaptatif", description: "Parcours d'apprentissage personnalisé par IA", clientId: "c3", clientName: "EduLearn AI", environment: "Développement", status: "en développement", technology: "TensorFlow / Next.js", lastDeployedAt: "2026-04-06", uptime: 92.3, requestsToday: 210, errorsToday: 34 },
  { id: "s8", name: "Optimisation Routes", description: "Optimisation des itinéraires de livraison", clientId: "c4", clientName: "LogiTrack", environment: "Production", status: "actif", technology: "OR-Tools / FastAPI", lastDeployedAt: "2026-02-28", uptime: 99.88, requestsToday: 760, errorsToday: 2 },
  { id: "s9", name: "Prédiction Conso", description: "Prévision de consommation énergétique", clientId: "c5", clientName: "GreenEnergy Corp", environment: "Production", status: "actif", technology: "Prophet / Django", lastDeployedAt: "2026-03-10", uptime: 99.91, requestsToday: 1200, errorsToday: 5 },
  { id: "s10", name: "Détection Anomalies", description: "Détection d'anomalies sur les réseaux électriques", clientId: "c5", clientName: "GreenEnergy Corp", environment: "Test", status: "en développement", technology: "Isolation Forest / FastAPI", lastDeployedAt: "2026-04-04", uptime: 97.2, requestsToday: 430, errorsToday: 18 },
  { id: "s11", name: "Recommandation Produits", description: "Moteur de recommandation personnalisé", clientId: "c6", clientName: "RetailMax", environment: "Production", status: "actif", technology: "Collaborative Filtering / Node.js", lastDeployedAt: "2026-03-25", uptime: 99.95, requestsToday: 15200, errorsToday: 10 },
  { id: "s12", name: "Analyse Contrats", description: "Extraction et analyse de clauses juridiques", clientId: "c7", clientName: "LexIA Avocats", environment: "Production", status: "actif", technology: "Claude API / Streamlit", lastDeployedAt: "2026-03-18", uptime: 99.78, requestsToday: 620, errorsToday: 4 },
  { id: "s13", name: "Analyse Urbaine", description: "Analyse de données urbaines et prédiction de flux", clientId: "c9", clientName: "UrbanPlan Studio", environment: "Production", status: "en pause", technology: "GeoPandas / Dash", lastDeployedAt: "2025-11-10", uptime: 0, requestsToday: 0, errorsToday: 0 },
];

// Usage data for the last 30 days
export function generateUsageData(days = 30): UsageDataPoint[] {
  const data: UsageDataPoint[] = [];
  const now = new Date("2026-04-07");
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    const weekday = date.getDay();
    const isWeekend = weekday === 0 || weekday === 6;
    const base = isWeekend ? 25000 : 55000;
    data.push({
      date: date.toISOString().split("T")[0],
      requests: base + Math.floor(Math.random() * 15000),
      errors: Math.floor(Math.random() * (isWeekend ? 30 : 80)) + 5,
      latency: 45 + Math.floor(Math.random() * 60),
    });
  }
  return data;
}

export function generateServiceUsageData(serviceId: string, days = 14): UsageDataPoint[] {
  const service = services.find((s) => s.id === serviceId);
  if (!service) return [];
  const multiplier = service.environment === "Production" ? 1 : 0.3;
  const data: UsageDataPoint[] = [];
  const now = new Date("2026-04-07");
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    const base = service.requestsToday * multiplier;
    data.push({
      date: date.toISOString().split("T")[0],
      requests: Math.floor(base * (0.7 + Math.random() * 0.6)),
      errors: Math.floor(Math.random() * (service.errorsToday + 5)),
      latency: 30 + Math.floor(Math.random() * 80),
    });
  }
  return data;
}

export const recentLogs: LogEntry[] = [
  { id: "l1", timestamp: "2026-04-07T14:32:10Z", serviceId: "s1", serviceName: "Diagnostic IA", clientName: "MediSanté Plus", level: "info", message: "Modèle v3.2 chargé avec succès" },
  { id: "l2", timestamp: "2026-04-07T14:28:45Z", serviceId: "s4", serviceName: "Détection Fraude", clientName: "FinTech Solutions", level: "warning", message: "Latence élevée détectée (>200ms) sur le cluster principal" },
  { id: "l3", timestamp: "2026-04-07T14:15:22Z", serviceId: "s2", serviceName: "Chatbot Patient", clientName: "MediSanté Plus", level: "error", message: "Timeout API Claude — retry automatique effectué" },
  { id: "l4", timestamp: "2026-04-07T13:58:03Z", serviceId: "s6", serviceName: "Correction Auto", clientName: "EduLearn AI", level: "info", message: "Batch de 250 copies traité en 12.4s" },
  { id: "l5", timestamp: "2026-04-07T13:45:11Z", serviceId: "s11", serviceName: "Recommandation Produits", clientName: "RetailMax", level: "info", message: "Cache de recommandations rafraîchi (15k produits)" },
  { id: "l6", timestamp: "2026-04-07T13:30:55Z", serviceId: "s3", serviceName: "Résumé Dossier", clientName: "MediSanté Plus", level: "error", message: "Erreur de parsing PDF — format non supporté" },
  { id: "l7", timestamp: "2026-04-07T13:22:18Z", serviceId: "s9", serviceName: "Prédiction Conso", clientName: "GreenEnergy Corp", level: "info", message: "Prédiction J+7 générée — MAE: 2.3%" },
  { id: "l8", timestamp: "2026-04-07T13:10:44Z", serviceId: "s8", serviceName: "Optimisation Routes", clientName: "LogiTrack", level: "info", message: "42 itinéraires optimisés — gain moyen: 18min" },
  { id: "l9", timestamp: "2026-04-07T12:58:30Z", serviceId: "s12", serviceName: "Analyse Contrats", clientName: "LexIA Avocats", level: "warning", message: "Document volumineux (240 pages) — traitement partiel" },
  { id: "l10", timestamp: "2026-04-07T12:45:02Z", serviceId: "s4", serviceName: "Détection Fraude", clientName: "FinTech Solutions", level: "critical", message: "Pic de transactions suspectes détecté — alerte envoyée" },
  { id: "l11", timestamp: "2026-04-07T12:30:15Z", serviceId: "s7", serviceName: "Parcours Adaptatif", clientName: "EduLearn AI", level: "error", message: "Échec de connexion à la base de données de profils" },
  { id: "l12", timestamp: "2026-04-07T12:15:08Z", serviceId: "s10", serviceName: "Détection Anomalies", clientName: "GreenEnergy Corp", level: "warning", message: "Taux de faux positifs élevé sur le capteur #47" },
];

export const stats = {
  totalClients: clients.filter((c) => c.status === "actif").length,
  totalServices: services.length,
  servicesInProd: services.filter((s) => s.environment === "Production").length,
  servicesInDev: services.filter((s) => s.environment === "Développement").length,
  servicesInTest: services.filter((s) => s.environment === "Test").length,
  avgUptime: +(services.filter((s) => s.status === "actif").reduce((acc, s) => acc + s.uptime, 0) / services.filter((s) => s.status === "actif").length).toFixed(2),
  totalRequestsToday: services.reduce((acc, s) => acc + s.requestsToday, 0),
  totalErrorsToday: services.reduce((acc, s) => acc + s.errorsToday, 0),
};
