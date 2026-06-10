import { Outlet } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';

export function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* 无障碍跳转链接 */}
      <a href="#main-content" className="skip-link">
        跳转到主要内容
      </a>
      
      <Header />
      
      <main 
        id="main-content" 
        className="flex-1"
        tabIndex={-1}
      >
        <Outlet />
      </main>
      
      <Footer />
    </div>
  );
}
