import { useState } from 'react';

interface ChecklistItem {
  id: string;
  category: string;
  title: string;
  description: string;
  level: 'A' | 'AA' | 'AAA';
  checked: boolean;
}

const initialItems: ChecklistItem[] = [
  // 感知
  { id: '1', category: '感知', title: '图片有替代文本', description: '所有 <img> 元素都有有意义的 alt 属性', level: 'A', checked: false },
  { id: '2', category: '感知', title: '视频有字幕', description: '预录制的视频提供字幕', level: 'A', checked: false },
  { id: '3', category: '感知', title: '颜色对比度足够', description: '文本对比度至少 4.5:1 (AA) 或 7:1 (AAA)', level: 'AA', checked: false },
  { id: '4', category: '感知', title: '不仅依赖颜色', description: '信息不只通过颜色传达', level: 'A', checked: false },
  { id: '5', category: '感知', title: '可调整文本大小', description: '文本可放大至 200% 而不丢失内容', level: 'AA', checked: false },
  
  // 操作
  { id: '6', category: '操作', title: '键盘可访问', description: '所有功能可通过键盘操作', level: 'A', checked: false },
  { id: '7', category: '操作', title: '焦点可见', description: '键盘焦点清晰可见', level: 'AA', checked: false },
  { id: '8', category: '操作', title: '跳过导航', description: '提供跳过重复内容的方法', level: 'A', checked: false },
  { id: '9', category: '操作', title: '足够的时间', description: '为限时任务提供足够时间或可延长时间', level: 'A', checked: false },
  { id: '10', category: '操作', title: '无闪烁内容', description: '不使用每秒闪烁超过 3 次的内容', level: 'A', checked: false },
  
  // 理解
  { id: '11', category: '理解', title: '页面语言', description: '每个页面都有 lang 属性', level: 'A', checked: false },
  { id: '12', category: '理解', title: '标题结构', description: '使用正确的标题层级 (h1-h6)', level: 'A', checked: false },
  { id: '13', category: '理解', title: '链接有明确目的', description: '链接文本描述链接目的', level: 'A', checked: false },
  { id: '14', category: '理解', title: '表单有标签', description: '所有表单控件有关联的标签', level: 'A', checked: false },
  { id: '15', category: '理解', title: '错误提示清晰', description: '表单错误有清晰的说明和修复建议', level: 'AA', checked: false },
  
  // 健壮
  { id: '16', category: '健壮', title: '有效的 HTML', description: 'HTML 代码符合规范', level: 'A', checked: false },
  { id: '17', category: '健壮', title: 'ARIA 使用正确', description: 'ARIA 属性按规范使用', level: 'A', checked: false },
  { id: '18', category: '健壮', title: '语义化标记', description: '使用语义化的 HTML 元素', level: 'A', checked: false },
];

const levelColors: Record<string, string> = {
  A: '#22c55e',
  AA: '#3b82f6',
  AAA: '#8b5cf6',
};

export function ChecklistPage() {
  const [items, setItems] = useState(initialItems);
  
  const toggleItem = (id: string) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, checked: !item.checked } : item
    ));
  };
  
  const categories = [...new Set(items.map(item => item.category))];
  
  const stats = {
    total: items.length,
    checked: items.filter(item => item.checked).length,
    byLevel: {
      A: { total: items.filter(i => i.level === 'A').length, checked: items.filter(i => i.level === 'A' && i.checked).length },
      AA: { total: items.filter(i => i.level === 'AA').length, checked: items.filter(i => i.level === 'AA' && i.checked).length },
      AAA: { total: items.filter(i => i.level === 'AAA').length, checked: items.filter(i => i.level === 'AAA' && i.checked).length },
    },
  };
  
  const progress = Math.round((stats.checked / stats.total) * 100);

  return (
    <div className="py-12">
      <div className="mx-auto max-w-4xl px-4">
        <header className="mb-8">
          <h1 
            className="text-3xl md:text-4xl font-bold mb-4"
            style={{ color: 'var(--color-text)' }}
          >
            无障碍检查清单
          </h1>
          <p 
            className="text-lg"
            style={{ color: 'var(--color-text-muted)' }}
          >
            使用此清单快速评估你的网站无障碍状态。勾选已满足的项目，追踪你的进度。
          </p>
        </header>

        {/* Progress Section */}
        <section 
          className="mb-8 p-6 rounded-lg"
          style={{ backgroundColor: 'var(--color-bg-alt)' }}
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold" style={{ color: 'var(--color-text)' }}>
              总体进度
            </h2>
            <span 
              className="text-2xl font-bold"
              style={{ color: 'var(--color-primary)' }}
            >
              {progress}%
            </span>
          </div>
          <div 
            className="h-3 rounded-full overflow-hidden"
            style={{ backgroundColor: 'var(--color-border)' }}
          >
            <div 
              className="h-full rounded-full transition-all duration-300"
              style={{ 
                width: `${progress}%`,
                backgroundColor: 'var(--color-primary)' 
              }}
              role="progressbar"
              aria-valuenow={progress}
              aria-valuemin={0}
              aria-valuemax={100}
            />
          </div>
          <div className="mt-4 flex gap-6 text-sm" style={{ color: 'var(--color-text-muted)' }}>
            {Object.entries(stats.byLevel).map(([level, data]) => (
              <span key={level}>
                <span 
                  className="inline-block w-3 h-3 rounded-full mr-1"
                  style={{ backgroundColor: levelColors[level] }}
                  aria-hidden="true"
                />
                {level} 级: {data.checked}/{data.total}
              </span>
            ))}
          </div>
        </section>

        {/* Checklist Sections */}
        {categories.map(category => (
          <section key={category} className="mb-8">
            <h2 
              className="text-xl font-semibold mb-4"
              style={{ color: 'var(--color-text)' }}
            >
              {category}
            </h2>
            <ul className="space-y-3" role="list">
              {items
                .filter(item => item.category === category)
                .map(item => (
                  <li 
                    key={item.id}
                    className="flex items-start gap-3 p-4 rounded-lg border"
                    style={{ borderColor: 'var(--color-border)' }}
                  >
                    <input
                      type="checkbox"
                      id={`check-${item.id}`}
                      checked={item.checked}
                      onChange={() => toggleItem(item.id)}
                      className="mt-1 w-5 h-5 rounded"
                      aria-describedby={`desc-${item.id}`}
                    />
                    <div className="flex-1">
                      <label 
                        htmlFor={`check-${item.id}`}
                        className="font-medium cursor-pointer"
                        style={{ color: 'var(--color-text)' }}
                      >
                        {item.title}
                      </label>
                      <p 
                        id={`desc-${item.id}`}
                        className="text-sm mt-1"
                        style={{ color: 'var(--color-text-muted)' }}
                      >
                        {item.description}
                      </p>
                    </div>
                    <span 
                      className="px-2 py-1 rounded text-xs font-medium text-white"
                      style={{ backgroundColor: levelColors[item.level] }}
                    >
                      {item.level}
                    </span>
                  </li>
                ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
