import { Card, CardTitle, CardDescription } from '@/components/ui';

const principles = [
  {
    letter: 'P',
    title: '可感知 (Perceivable)',
    description: '信息和用户界面组件必须以用户能感知的方式呈现。',
    examples: ['为图片提供替代文本', '为视频提供字幕', '确保足够的颜色对比度'],
  },
  {
    letter: 'O',
    title: '可操作 (Operable)',
    description: '用户界面组件和导航必须可操作。',
    examples: ['所有功能可通过键盘访问', '提供足够的时间阅读内容', '不要使用可能导致癫痫的内容'],
  },
  {
    letter: 'U',
    title: '可理解 (Understandable)',
    description: '信息和用户界面的操作必须是可理解的。',
    examples: ['文本可读且可理解', '页面以可预测的方式运行', '帮助用户避免和纠正错误'],
  },
  {
    letter: 'R',
    title: '健壮 (Robust)',
    description: '内容必须足够健壮，以便各种用户代理可靠地解释。',
    examples: ['与辅助技术兼容', '使用有效的 HTML', '确保状态变化可被检测'],
  },
];

export function GuidePage() {
  return (
    <div className="py-12">
      <div className="mx-auto max-w-4xl px-4">
        <header className="text-center mb-12">
          <h1 
            className="text-3xl md:text-4xl font-bold mb-4"
            style={{ color: 'var(--color-text)' }}
          >
            WCAG 2.1 基础指南
          </h1>
          <p 
            className="text-lg"
            style={{ color: 'var(--color-text-muted)' }}
          >
            了解 Web 内容可访问性指南的核心原则，这是全球公认的无障碍标准。
          </p>
        </header>

        {/* POUR Principles */}
        <section aria-labelledby="pour-heading">
          <h2 
            id="pour-heading"
            className="text-2xl font-bold mb-6"
            style={{ color: 'var(--color-text)' }}
          >
            POUR 原则
          </h2>
          <div className="space-y-6">
            {principles.map((principle) => (
              <Card key={principle.letter} variant="bordered">
                <div className="flex items-start gap-4">
                  <div 
                    className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold text-white"
                    style={{ backgroundColor: 'var(--color-primary)' }}
                    aria-hidden="true"
                  >
                    {principle.letter}
                  </div>
                  <div className="flex-1">
                    <CardTitle>{principle.title}</CardTitle>
                    <CardDescription className="mb-4">
                      {principle.description}
                    </CardDescription>
                    <ul className="space-y-1">
                      {principle.examples.map((example, index) => (
                        <li 
                          key={index}
                          className="text-sm flex items-center gap-2"
                          style={{ color: 'var(--color-text-muted)' }}
                        >
                          <span style={{ color: 'var(--color-primary)' }}>•</span>
                          {example}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Levels */}
        <section className="mt-12" aria-labelledby="levels-heading">
          <h2 
            id="levels-heading"
            className="text-2xl font-bold mb-6"
            style={{ color: 'var(--color-text)' }}
          >
            合规级别
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            <Card variant="bordered">
              <CardTitle>级别 A</CardTitle>
              <CardDescription>
                最低级别，必须满足。不满足则部分用户完全无法访问。
              </CardDescription>
            </Card>
            <Card variant="bordered">
              <CardTitle>级别 AA</CardTitle>
              <CardDescription>
                推荐级别，应该满足。解决了大部分可访问性障碍。
              </CardDescription>
            </Card>
            <Card variant="bordered">
              <CardTitle>级别 AAA</CardTitle>
              <CardDescription>
                最高级别，尽可能满足。提供最佳的可访问性体验。
              </CardDescription>
            </Card>
          </div>
        </section>

        {/* Getting Started */}
        <section className="mt-12" aria-labelledby="start-heading">
          <h2 
            id="start-heading"
            className="text-2xl font-bold mb-6"
            style={{ color: 'var(--color-text)' }}
          >
            从哪里开始？
          </h2>
          <ol 
            className="space-y-4"
            style={{ color: 'var(--color-text-muted)' }}
          >
            <li className="flex gap-3">
              <span 
                className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-sm font-medium text-white"
                style={{ backgroundColor: 'var(--color-primary)' }}
              >
                1
              </span>
              <span>使用我们的<a href="/checklist" style={{ color: 'var(--color-primary)' }}>检查清单</a>评估当前网站</span>
            </li>
            <li className="flex gap-3">
              <span 
                className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-sm font-medium text-white"
                style={{ backgroundColor: 'var(--color-primary)' }}
              >
                2
              </span>
              <span>优先修复级别 A 的问题</span>
            </li>
            <li className="flex gap-3">
              <span 
                className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-sm font-medium text-white"
                style={{ backgroundColor: 'var(--color-primary)' }}
              >
                3
              </span>
              <span>逐步向级别 AA 迈进</span>
            </li>
            <li className="flex gap-3">
              <span 
                className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-sm font-medium text-white"
                style={{ backgroundColor: 'var(--color-primary)' }}
              >
                4
              </span>
              <span>将无障碍思维融入设计和开发流程</span>
            </li>
          </ol>
        </section>
      </div>
    </div>
  );
}
