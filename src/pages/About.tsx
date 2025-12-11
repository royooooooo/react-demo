import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export function About() {
  return (
    <div className="container mx-auto p-8">
      <h1 className="text-4xl font-bold mb-4">关于</h1>
      
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>技术栈</CardTitle>
          <CardDescription>本项目使用的技术栈</CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="list-disc list-inside space-y-2">
            <li>ReactJS (TypeScript)</li>
            <li>Shadcn UI</li>
            <li>React Query (数据/状态管理)</li>
            <li>Tailwind CSS</li>
            <li>Zustand (全局状态管理)</li>
            <li>DayJS (日期/时间处理)</li>
            <li>React Hook Form</li>
            <li>React Router</li>
            <li>Zod (数据验证)</li>
            <li>Jest + Playwright (测试)</li>
            <li>Storybook (组件文档)</li>
          </ul>
        </CardContent>
      </Card>

      <Link to="/">
        <Button>返回首页</Button>
      </Link>
    </div>
  )
}

