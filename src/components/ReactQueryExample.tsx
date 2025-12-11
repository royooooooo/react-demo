import { useQuery } from '@tanstack/react-query'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'

// 模拟 API 调用
const fetchUserData = async (): Promise<{ name: string; email: string }> => {
  // 模拟网络延迟
  await new Promise((resolve) => setTimeout(resolve, 1000))
  return {
    name: 'John Doe',
    email: 'john.doe@example.com',
  }
}

export function ReactQueryExample() {
  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ['userData'],
    queryFn: fetchUserData,
  })

  if (isLoading) {
    return (
      <Card>
        <CardContent className="p-6">
          <p>加载中...</p>
        </CardContent>
      </Card>
    )
  }

  if (isError) {
    return (
      <Card>
        <CardContent className="p-6">
          <p className="text-destructive">错误: {error?.message || '未知错误'}</p>
          <Button onClick={() => refetch()} className="mt-4">
            重试
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>React Query 示例</CardTitle>
        <CardDescription>数据获取和缓存管理</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <p><strong>姓名:</strong> {data?.name}</p>
          <p><strong>邮箱:</strong> {data?.email}</p>
        </div>
        <Button onClick={() => refetch()} className="mt-4" variant="outline">
          刷新数据
        </Button>
      </CardContent>
    </Card>
  )
}

