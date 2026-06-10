import { Card, CardTitle, CardDescription } from '@/components/ui';

const tools = [
  {
    icon: '🎨',
    title: '对比度检查器',
    description: '检查文本和背景色的对比度，确保符合 WCAG 标准',
    status: 'coming-soon' as const,
  },
  {
    icon: '🔧',
    title: '页面结构模拟器',
    description: '可视化页面的标题层级和语义结构',
    status: 'coming-soon' as const,
  },
  {
    icon: '⌨️',
    title: '键盘导航测试',
    description: '模拟仅使用键盘浏览网页的体验',
    status: 'coming-soon' as const,
  },
  {
    icon: '👁️',
    title: '色盲模拟器',
    description: '查看网站在不同类型色盲用户眼中的样子',
    status: 'coming-soon' as const,
  },
];

const externalTools = [
  {
    name: 'WAVE',
    url: 'https://wave.webaim.org/',
    description: '网页可访问性评估工具，可视化显示可访问性问题',
  },
  {
    name: 'axe DevTools',
    url: 'https://www.deque.com/axe/',
    description: '浏览器扩展，自动检测可访问性问题',
  },
  {
    name: 'Lighthouse',
    url: 'https://developers.google.com/web/tools/lighthouse',
    description: 'Chrome 内置的可访问性审计工具',
  },
  {
    name: 'NVDA',
    url: 'https://www.nvaccess.org/',
    description: '免费开源的屏幕阅读器，用于测试',
  },
];

export function ToolsPage() {
  return (
    <div className="py-12">
      <div className="mx-auto max-w-4xl px-4">
        <header className="text-center mb-12">
          <h1 
            className="text-3xl md:text-4xl font-bold mb-4"
            style={{ color: 'var(--color-text)' }}
          >
            无障碍工具箱
          </h1>
          <p 
            className="text-lg"
            style={{ color: 'var(--color-text-muted)' }}
          >
            使用这些工具检查和改善你的网站可访问性
          </p>
        </header>

        {/* Internal Tools */}
        <section className="mb-12" aria-labelledby="internal-tools-heading">
          <h2 
            id="internal-tools-heading"
            className="text-2xl font-bold mb-6"
            style={{ color: 'var(--color-text)' }}
          >
            在线工具
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {tools.map((tool, index) => (
              <Card 
                key={index}
                variant="bordered" 
                className="relative"
              >
                {tool.status === 'coming-soon' && (
                  <span 
                    className="absolute top-4 right-4 px-2 py-1 rounded text-xs"
                    style={{ 
                      backgroundColor: 'var(--color-bg-alt)',
                      color: 'var(--color-text-muted)'
                    }}
                  >
                    即将推出
                  </span>
                )}
                <div className="flex items-start gap-4">
                  <span className="text-3xl" aria-hidden="true">{tool.icon}</span>
                  <div>
                    <CardTitle>{tool.title}</CardTitle>
                    <CardDescription>{tool.description}</CardDescription>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* External Tools */}
        <section aria-labelledby="external-tools-heading">
          <h2 
            id="external-tools-heading"
            className="text-2xl font-bold mb-6"
            style={{ color: 'var(--color-text)' }}
          >
            推荐外部工具
          </h2>
          <div className="space-y-4">
            {externalTools.map((tool, index) => (
              <a
                key={index}
                href={tool.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block p-4 rounded-lg border transition-colors hover:border-blue-300"
                style={{ borderColor: 'var(--color-border)' }}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 
                      className="font-semibold"
                      style={{ color: 'var(--color-text)' }}
                    >
                      {tool.name}
                      <span 
                        className="ml-2 text-sm"
                        style={{ color: 'var(--color-text-muted)' }}
                        aria-hidden="true"
                      >
                        ↗
                      </span>
                    </h3>
                    <p 
                      className="text-sm mt-1"
                      style={{ color: 'var(--color-text-muted)' }}
                    >
                      {tool.description}
                    </p>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
