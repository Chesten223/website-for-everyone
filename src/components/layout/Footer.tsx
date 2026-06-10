import { Link } from 'react-router-dom';

export function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer 
      className="border-t py-8 mt-16"
      style={{ 
        backgroundColor: 'var(--color-bg-alt)',
        borderColor: 'var(--color-border)' 
      }}
    >
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <h2 className="text-lg font-semibold mb-3" style={{ color: 'var(--color-text)' }}>
              Website for Everyone
            </h2>
            <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
              让每个网站都能被所有人访问
            </p>
          </div>
          
          <div>
            <h3 className="font-medium mb-3" style={{ color: 'var(--color-text)' }}>
              快速链接
            </h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/guide" style={{ color: 'var(--color-text-muted)' }}>基础指南</Link></li>
              <li><Link to="/checklist" style={{ color: 'var(--color-text-muted)' }}>检查清单</Link></li>
              <li><Link to="/tools" style={{ color: 'var(--color-text-muted)' }}>工具箱</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-medium mb-3" style={{ color: 'var(--color-text)' }}>
              关于我们
            </h3>
            <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
              这是一个开源项目，致力于推广网站无障碍访问的最佳实践。
            </p>
          </div>
        </div>
        
        <div 
          className="mt-8 pt-6 border-t text-center text-sm"
          style={{ 
            borderColor: 'var(--color-border)',
            color: 'var(--color-text-muted)' 
          }}
        >
          <p>© {currentYear} Website for Everyone. 采用 MIT 许可证开源。</p>
        </div>
      </div>
    </footer>
  );
}
