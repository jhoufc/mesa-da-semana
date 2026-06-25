import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './lib/AuthContext';
import { AppLayout } from './components/layout/AppLayout';
import { CookieBanner } from './components/ui/CookieBanner';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { DashboardPage } from './pages/DashboardPage';
import { IncomePage } from './pages/IncomePage';
import { ExpensePage } from './pages/ExpensePage';
import { ItemsPage } from './pages/ItemsPage';
import { PlanPage } from './pages/PlanPage';
import { TermsPage } from './pages/TermsPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { OnboardingPage } from './pages/OnboardingPage';
import { SettingsPage } from './pages/SettingsPage';
import { CookiesPage } from './pages/CookiesPage';
import { DonatePage } from './pages/DonatePage';
import { TipsPage } from './pages/TipsPage';
import { FamilyPage } from './pages/FamilyPage';
import { SupportPage } from './pages/SupportPage';
import { AdminPage } from './pages/AdminPage';
import type { ReactNode } from 'react';

function PrivateRoute({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth();
  if (loading) return <p className="text-center py-8 text-gray-500">Carregando...</p>;
  if (!user) return <Navigate to="/login" replace />;
  return <AppLayout>{children}</AppLayout>;
}

function PublicOnly({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth();
  if (loading) return <p className="text-center py-8 text-gray-500">Carregando...</p>;
  if (user) return <Navigate to="/app" replace />;
  return <>{children}</>;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<PublicOnly><LandingPage /></PublicOnly>} />
      <Route path="/login" element={<PublicOnly><LoginPage /></PublicOnly>} />
      <Route path="/cadastro" element={<PublicOnly><RegisterPage /></PublicOnly>} />
      <Route path="/termos" element={<TermsPage />} />
      <Route path="/privacidade" element={<PrivacyPage />} />
      <Route path="/cookies" element={<CookiesPage />} />
      <Route path="/doar" element={<DonatePage />} />
      <Route path="/dicas" element={<TipsPage />} />
      <Route path="/app" element={<PrivateRoute><DashboardPage /></PrivateRoute>} />
      <Route path="/app/renda" element={<PrivateRoute><IncomePage /></PrivateRoute>} />
      <Route path="/app/contas" element={<PrivateRoute><ExpensePage /></PrivateRoute>} />
      <Route path="/app/itens" element={<PrivateRoute><ItemsPage /></PrivateRoute>} />
      <Route path="/app/planejar" element={<PrivateRoute><PlanPage /></PrivateRoute>} />
      <Route path="/app/onboarding" element={<PrivateRoute><OnboardingPage /></PrivateRoute>} />
      <Route path="/app/familia" element={<PrivateRoute><FamilyPage /></PrivateRoute>} />
      <Route path="/app/suporte" element={<PrivateRoute><SupportPage /></PrivateRoute>} />
      <Route path="/app/admin" element={<PrivateRoute><AdminPage /></PrivateRoute>} />
      <Route path="/app/configuracoes" element={<PrivateRoute><SettingsPage /></PrivateRoute>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppRoutes />
      <CookieBanner />
    </AuthProvider>
  );
}
