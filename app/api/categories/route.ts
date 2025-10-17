import { NextResponse } from "next/server"

const mockCategories = [
  {
    id: "1",
    name: "Customer Service",
    slug: "customer-service",
    icon: "💬",
    description: "AI agents hỗ trợ chăm sóc khách hàng",
    agent_count: 45
  },
  {
    id: "2",
    name: "Analytics",
    slug: "analytics",
    icon: "📊",
    description: "AI agents phân tích dữ liệu và báo cáo",
    agent_count: 32
  },
  {
    id: "3",
    name: "Content",
    slug: "content",
    icon: "✍️",
    description: "AI agents tạo và quản lý nội dung",
    agent_count: 38
  },
  {
    id: "4",
    name: "Automation",
    slug: "automation",
    icon: "⚙️",
    description: "AI agents tự động hóa quy trình",
    agent_count: 28
  },
  {
    id: "5",
    name: "Development",
    slug: "development",
    icon: "💻",
    description: "AI agents hỗ trợ lập trình",
    agent_count: 25
  },
]

export async function GET() {
  try {
    return NextResponse.json(mockCategories)
  } catch (error) {
    console.error("Error fetching categories:", error)
    return NextResponse.json({ error: "Failed to fetch categories" }, { status: 500 })
  }
}
