import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button } from './ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import dayjs from 'dayjs'

// 使用 Zod 定义表单验证规则
const formSchema = z.object({
  name: z.string().min(2, '姓名至少需要2个字符'),
  email: z.string().email('请输入有效的邮箱地址'),
  date: z.string().refine((date) => dayjs(date).isValid(), {
    message: '请输入有效的日期',
  }),
})

type FormData = z.infer<typeof formSchema>

export function ExampleForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  })

  const onSubmit = (data: FormData) => {
    console.log('表单数据:', data)
    alert(`提交成功！\n姓名: ${data.name}\n邮箱: ${data.email}\n日期: ${dayjs(data.date).format('YYYY-MM-DD')}`)
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>示例表单</CardTitle>
        <CardDescription>
          使用 React Hook Form + Zod 验证
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium mb-1">
              姓名
            </label>
            <input
              id="name"
              {...register('name')}
              className="w-full px-3 py-2 border rounded-md"
              placeholder="请输入姓名"
            />
            {errors.name && (
              <p className="text-sm text-destructive mt-1">{errors.name.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-1">
              邮箱
            </label>
            <input
              id="email"
              type="email"
              {...register('email')}
              className="w-full px-3 py-2 border rounded-md"
              placeholder="请输入邮箱"
            />
            {errors.email && (
              <p className="text-sm text-destructive mt-1">{errors.email.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="date" className="block text-sm font-medium mb-1">
              日期
            </label>
            <input
              id="date"
              type="date"
              {...register('date')}
              className="w-full px-3 py-2 border rounded-md"
            />
            {errors.date && (
              <p className="text-sm text-destructive mt-1">{errors.date.message}</p>
            )}
          </div>

          <Button type="submit" className="w-full">
            提交
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}

