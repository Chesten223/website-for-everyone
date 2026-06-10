import { Card, CardTitle, CardDescription } from '@/components/ui';

const resources = [
  {
    category: '官方规范',
    items: [
      {
        title: 'WCAG 2.1 规范',
        url: 'https://www.w3.org/TR/WCAG21/',
        description: 'W3C 官方的 Web 内容可访问性指南完整规范',
      },
      {
        title: 'WAI-ARIA 规范',
        url: 'https://www.w3.org/TR/wai-aria/',
        description: '用于增强网页可访问性的属性规范',
      },
      {
        title: 'ATAG 2.0',
        url: 'https://www.w3.org/TR/ATAG20/',
        description: '创作工具可访问性指南，面向工具开发者',
      },
    ],
  },
  {
    category: '学习资源',
    items: [
      {
        title: 'MDN 无障碍指南',
        url: 'https://developer.mozilla.org/zh-CN/docs/Web/Accessibility',
        description: 'Mozilla 提供的全面无障碍开发文档',
      },
      {
        title: 'WebAIM',
        url: 'https://webaim.org/',
        description: '领先的网络可访问性培训和资源中心',
      },
      {
        title: 'A11y Project',
        url: 'https://www.a11yproject.com/',
        description: '社区驱动的无障碍资源收集',
      },
    ],
  },
  {
    category: '中文资源',
    items: [
      {
        title: '信息无障碍研究会',
        url: 'https://www.siaa.org.cn/',
        description: '中国信息无障碍专业机构',
      },
      {
        title: '腾讯无障碍研究会',
        url: 'https://accessibility.qq.com/',
        description: '腾讯的信息无障碍产品与技术分享',
      },
    ],
  },
  {
    category: '实用工具',
    items: [
      {
        title: 'Coolors 对比度检查',
        url: 'https://coolors.co/contrast-checker',
        description: '快速检查两种颜色的对比度',
      },
      {
        title: 'Color Oracle',
        url: 'https://colororacle.org/',
        description: '免费的色盲模拟软件',
      },
      {
        title: 'Pa11y',
        url: 'https://pa11y.org/',
        description: '命令行可访问性测试工具',
      },
    ],
  },
];

export function ResourcesPage() {
  return (
    <div className="py-12">
      <div className="mx-auto max-w-4xl px-4">
        <header className="text-center mb-12">
          <h1 
            className="text-3xl md:text-4xl font-bold mb-4"
            style={{ color: 'var(--color-text)' }}
          >
            资源库
          </h1>
          <p 
            className="text-lg"
            style={{ color: 'var(--color-text-muted)' }}
          >
            精选的无障碍学习和工具资源，持续更新
          </p>
        </header>

        {resources.map((section) => (
          <section key={section.category} className="mb-10">
            <h2 
              className="text-xl font-bold mb-4"
              style={{ color: 'var(--color-text)' }}
            >
              {section.category}
            </h2>
            <div className="grid gap-4">
              {section.items.map((item, index) => (
                <a
                  key={index}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  <Card 
                    variant="bordered"
                    className="transition-shadow hover:shadow-md"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle>
                          {item.title}
                          <span 
                            className="ml-2 text-sm font-normal"
                            style={{ color: 'var(--color-text-muted)' }}
                            aria-hidden="true"
                          >
                            ↗
                          </span>
                        </CardTitle>
                        <CardDescription className="mt-1">
                          {item.description}
                        </CardDescription>
                      </div>
                    </div>
                  </Card>
                </a>
              ))}
            </div>
          </section>
        ))}

        {/* Contribute CTA */}
        <section 
          className="mt-12 p-6 rounded-lg text-center"
          style={{ backgroundColor: 'var(--color-bg-alt)' }}
        >
          <h2 
            className="text-xl font-bold mb-2"
            style={{ color: 'var(--color-text)' }}
          >
            有好资源想要分享？
          </h2>
          <p 
            className="mb-4"
            style={{ color: 'var(--color-text-muted)' }}
          >
            我们欢迎社区贡献，一起完善资源库
          </p>
          <a
            href="https://github.com/your-repo/website-for-everyone"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-4 py-2 rounded-lg font-medium text-white"
            style={{ backgroundColor: 'var(--color-primary)' }}
          >
            在 GitHub 上贡献
          </a>
        </section>
      </div>
    </div>
  );
}
