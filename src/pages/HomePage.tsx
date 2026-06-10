import { Link } from 'react-router-dom';
import { Button } from '@/components/ui';
import { Card, CardTitle, CardDescription } from '@/components/ui';

const features = [
  {
    icon: '📋',
    title: '检查清单',
    description: 'WCAG 2.1 合规性自查清单，快速识别问题',
    to: '/checklist',
  },
  {
    icon: '📖',
    title: '基础指南',
    description: '从零开始学习网站无障碍设计的核心原则',
    to: '/guide',
  },
  {
    icon: '🛠️',
    title: '工具箱',
    description: '对比度检查器、页面结构模拟器等实用工具',
    to: '/tools',
  },
  {
    icon: '📚',
    title: '资源库',
    description: '精选的外部资源、案例和深度阅读',
    to: '/resources',
  },
];

const stats = [
  { value: '15%', label: '全球人口有某种形式的残障' },
  { value: '71%', label: '残障用户会离开难用的网站' },
  { value: '2x', label: '无障碍网站有更高的用户留存' },
];

export function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section 
        className="py-16 md:py-24 text-center"
        style={{ backgroundColor: 'var(--color-bg-alt)' }}
      >
        <div className="mx-auto max-w-4xl px-4">
          <h1 
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
            style={{ color: 'var(--color-text)' }}
          >
            让每个网站都能被{' '}
            <span style={{ color: 'var(--color-primary)' }}>所有人</span>访问
          </h1>
          <p 
            className="text-lg md:text-xl mb-8 max-w-2xl mx-auto"
            style={{ color: 'var(--color-text-muted)' }}
          >
            Website for Everyone 提供免费的指南、工具和资源，
            帮助你创建无障碍友好的网站，触达更广泛的用户群体。
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/guide">
              <Button size="lg">开始学习</Button>
            </Link>
            <Link to="/checklist">
              <Button variant="outline" size="lg">查看检查清单</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 border-y" style={{ borderColor: 'var(--color-border)' }}>
        <div className="mx-auto max-w-5xl px-4">
          <div className="grid gap-8 md:grid-cols-3 text-center">
            {stats.map((stat, index) => (
              <div key={index}>
                <div 
                  className="text-3xl md:text-4xl font-bold mb-2"
                  style={{ color: 'var(--color-primary)' }}
                >
                  {stat.value}
                </div>
                <div className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="mx-auto max-w-5xl px-4">
          <h2 
            className="text-2xl md:text-3xl font-bold text-center mb-12"
            style={{ color: 'var(--color-text)' }}
          >
            我们提供什么
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            {features.map((feature) => (
              <Link 
                key={feature.to}
                to={feature.to}
                className="group block"
              >
                <Card 
                  variant="bordered" 
                  className="h-full transition-shadow hover:shadow-md"
                >
                  <div className="flex items-start gap-4">
                    <span className="text-3xl" aria-hidden="true">
                      {feature.icon}
                    </span>
                    <div>
                      <CardTitle className="group-hover:underline">
                        {feature.title}
                      </CardTitle>
                      <CardDescription>
                        {feature.description}
                      </CardDescription>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section 
        className="py-16 text-center"
        style={{ backgroundColor: 'var(--color-bg-alt)' }}
      >
        <div className="mx-auto max-w-3xl px-4">
          <blockquote>
            <p 
              className="text-xl md:text-2xl italic mb-4"
              style={{ color: 'var(--color-text)' }}
            >
              "The power of the Web is in its universality. Access by everyone 
              regardless of disability is an essential aspect."
            </p>
            <footer style={{ color: 'var(--color-text-muted)' }}>
              — <cite>Tim Berners-Lee</cite>, Web 发明者
            </footer>
          </blockquote>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 text-center">
        <div className="mx-auto max-w-2xl px-4">
          <h2 
            className="text-2xl font-bold mb-4"
            style={{ color: 'var(--color-text)' }}
          >
            准备好让更多人访问你的网站了吗？
          </h2>
          <p 
            className="mb-6"
            style={{ color: 'var(--color-text-muted)' }}
          >
            从我们的检查清单开始，用 10 分钟了解你的网站无障碍现状。
          </p>
          <Link to="/checklist">
            <Button size="lg">开始检查</Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
