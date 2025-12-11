import { Link } from 'react-router-dom'
import { useStore } from '@/stores/useStore'
import { Button } from '@/components/ui/button'
import { ExampleForm } from '@/components/ExampleForm'
import { ReactQueryExample } from '@/components/ReactQueryExample'

export function Home() {
  const { count, increment, decrement } = useStore()

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-4xl font-bold mb-4">欢迎使用 React Demo</h1>
      <p className="text-muted-foreground mb-6">
        这是一个基于 FAI Tech Stack 初始化的 React + TypeScript 项目
      </p>
      
      <div className="space-y-4 mb-6">
        <div className="p-4 border rounded-lg">
          <h2 className="text-2xl font-semibold mb-2">Zustand 状态管理示例</h2>
          <p className="mb-4">当前计数: <span className="font-bold text-primary">{count}</span></p>
          <div className="flex gap-2">
            <Button onClick={increment}>增加</Button>
            <Button onClick={decrement} variant="outline">减少</Button>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="flex gap-4">
          <Link to="/about">
            <Button variant="secondary">关于页面</Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h2 className="text-2xl font-semibold mb-4">React Hook Form + Zod 示例</h2>
            <ExampleForm />
          </div>
          <div>
            <h2 className="text-2xl font-semibold mb-4">React Query 示例</h2>
            <ReactQueryExample />
          </div>
        </div>
      </div>
    </div>
  )
}

