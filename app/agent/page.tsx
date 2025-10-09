"use client"

import { useState } from "react"
import { Sparkles, Zap, Target, ExternalLink, Share2, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { toast } from "sonner"

interface ManusTask {
  task_id: string
  task_title: string
  task_url: string
  shareURL: string
  mode: 'speed' | 'quality'
  created_at: string
}

export default function AgentPage() {
  const [prompt, setPrompt] = useState("")
  const [mode, setMode] = useState<'speed' | 'quality'>('speed')
  const [loading, setLoading] = useState(false)
  const [tasks, setTasks] = useState<ManusTask[]>([])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!prompt.trim()) {
      toast.error("Vui lòng nhập yêu cầu cho AI agent")
      return
    }

    setLoading(true)

    try {
      const response = await fetch('/api/manus/create-task', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt, mode }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Không thể tạo task')
      }

      const newTask: ManusTask = {
        ...data,
        mode,
        created_at: new Date().toISOString(),
      }

      setTasks(prev => [newTask, ...prev])
      setPrompt("")
      toast.success("Đã tạo task thành công!")
    } catch (error) {
      console.error('Error creating task:', error)
      toast.error(error instanceof Error ? error.message : 'Có lỗi xảy ra khi tạo task')
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteTask = (taskId: string) => {
    setTasks(prev => prev.filter(task => task.task_id !== taskId))
    toast.success("Đã xóa task")
  }

  const getModeColor = (taskMode: 'speed' | 'quality') => {
    return taskMode === 'speed' 
      ? "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
      : "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300"
  }

  const getModeIcon = (taskMode: 'speed' | 'quality') => {
    return taskMode === 'speed' ? <Zap className="w-4 h-4" /> : <Target className="w-4 h-4" />
  }

  const getModeLabel = (taskMode: 'speed' | 'quality') => {
    return taskMode === 'speed' ? 'Nhanh' : 'Chất lượng cao'
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleString('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2 flex items-center gap-2">
          <Sparkles className="w-8 h-8 text-purple-500" />
          AIK Manus Agent
        </h1>
        <p className="text-xl text-muted-foreground">
          Tạo và quản lý các AI task với Manus AI
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Tạo Task Mới</CardTitle>
              <CardDescription>Nhập yêu cầu và chọn chế độ thực thi</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <label htmlFor="prompt" className="text-sm font-medium">
                    Yêu cầu
                  </label>
                  <Textarea
                    id="prompt"
                    placeholder="Nhập yêu cầu cho AI agent..."
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    disabled={loading}
                    className="min-h-[120px]"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="mode" className="text-sm font-medium">
                    Chế độ
                  </label>
                  <Select value={mode} onValueChange={(value: 'speed' | 'quality') => setMode(value)} disabled={loading}>
                    <SelectTrigger id="mode">
                      <SelectValue placeholder="Chọn chế độ" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="speed">
                        <div className="flex items-center gap-2">
                          <Zap className="w-4 h-4" />
                          <div>
                            <div className="font-medium">Speed</div>
                            <div className="text-xs text-muted-foreground">Thực thi nhanh</div>
                          </div>
                        </div>
                      </SelectItem>
                      <SelectItem value="quality">
                        <div className="flex items-center gap-2">
                          <Target className="w-4 h-4" />
                          <div>
                            <div className="font-medium">Quality</div>
                            <div className="text-xs text-muted-foreground">Chất lượng cao</div>
                          </div>
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                      Đang tạo...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 mr-2" />
                      Tạo Task
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Lịch sử Task</CardTitle>
              <CardDescription>
                {tasks.length === 0 ? 'Chưa có task nào' : `${tasks.length} task đã tạo`}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {tasks.length === 0 ? (
                <div className="text-center py-12">
                  <Sparkles className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Chưa có task nào</h3>
                  <p className="text-muted-foreground">
                    Tạo task đầu tiên của bạn để bắt đầu
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {tasks.map((task) => (
                    <Card key={task.task_id} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-2">
                              <Badge className={getModeColor(task.mode)}>
                                <span className="flex items-center gap-1">
                                  {getModeIcon(task.mode)}
                                  {getModeLabel(task.mode)}
                                </span>
                              </Badge>
                              <span className="text-xs text-muted-foreground">
                                {formatDate(task.created_at)}
                              </span>
                            </div>
                            <h4 className="font-semibold mb-2 break-words">{task.task_title}</h4>
                            <div className="flex flex-wrap items-center gap-2">
                              {task.task_url && (
                                <Button size="sm" variant="outline" asChild>
                                  <a href={task.task_url} target="_blank" rel="noopener noreferrer">
                                    <ExternalLink className="w-4 h-4 mr-1" />
                                    Xem Task
                                  </a>
                                </Button>
                              )}
                              {task.shareURL && (
                                <Button size="sm" variant="outline" asChild>
                                  <a href={task.shareURL} target="_blank" rel="noopener noreferrer">
                                    <Share2 className="w-4 h-4 mr-1" />
                                    Chia sẻ
                                  </a>
                                </Button>
                              )}
                            </div>
                          </div>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => handleDeleteTask(task.task_id)}
                            className="flex-shrink-0"
                          >
                            <Trash2 className="w-4 h-4 text-destructive" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
