import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './hooks/useAuth';
import { LanguageProvider } from './hooks/useLanguage';
import PageLayout from './components/layout/PageLayout';
import HomePage from './features/home/HomePage';
import GhatsPage from './features/ghats/GhatsPage';
import SchedulePage from './features/schedule/SchedulePage';
import AuthPage from './features/auth/AuthPage';
import PilgrimPassPage from './features/pass/PilgrimPassPage';
import VerifyPassPage from './features/pass/VerifyPassPage';
import EmergencyPage from './features/emergency/EmergencyPage';
import LostFoundPage from './features/emergency/LostFoundPage';
import AdminDashboardPage from './features/admin/AdminDashboardPage';
import TransportPage from './features/transport/TransportPage';
import AccommodationPage from './features/accommodation/AccommodationPage';

export default function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <BrowserRouter>
          <PageLayout>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/ghats" element={<GhatsPage />} />
              <Route path="/schedule" element={<SchedulePage />} />
              <Route path="/transport" element={<TransportPage />} />
              <Route path="/stays" element={<AccommodationPage />} />
              <Route path="/emergency" element={<EmergencyPage />} />
              <Route path="/lost-found" element={<LostFoundPage />} />
              <Route path="/auth" element={<AuthPage />} />
              <Route path="/pass" element={<PilgrimPassPage />} />
              <Route path="/verify-pass" element={<VerifyPassPage />} />
              <Route path="/admin" element={<AdminDashboardPage />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </PageLayout>
        </BrowserRouter>
      </AuthProvider>
    </LanguageProvider>
  );
}
