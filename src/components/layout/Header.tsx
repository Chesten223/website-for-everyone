import { Link } from 'react-router-dom';

const navItems = [
  { to: '/guide', label: '基础指南' },
  { to: '/checklist', label: '检查清单' },
  { to: '/tools', label: '工具箱' },
  { to: '/resources', label: '资源库' },
];

export function Header() {
  return (
    <header 
      className="sticky top-0 z-50 border-b backdrop-blur-sm"
      style={{ 
        backgroundColor: 'rgba(var(--color-bg-rgb, 255, 255, 255), 0.9)',
        borderColor: 'var(--color-border)' 
      }}
    >
      <nav 
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3"
        aria-label="主导航"
      >
        <Link 
          to="/" 
          className="text-xl font-bold hover:opacity-80 transition-opacity"
          style={{ color: 'var(--color-primary)' }}
        >
          <span aria-hidden="true">🌐</span> Website for Everyone
        </Link>
        
        <ul className="flex gap-6">
          {navItems.map((item) => (
            <li key={item.to}>
              <Link
                to={item.to}
                className="text-sm font-medium transition-colors hover:underline"
                style={{ color: 'var(--color-text-muted)' }}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
