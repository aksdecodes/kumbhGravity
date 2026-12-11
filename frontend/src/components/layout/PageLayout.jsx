import BottomTabBar from '../common/BottomTabBar';
import Footer from '../common/Footer';
import Navbar from '../common/Navbar';

export default function PageLayout({ children }) {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="app-main">{children}</main>
      <Footer />
      <BottomTabBar />
    </div>
  );
}
