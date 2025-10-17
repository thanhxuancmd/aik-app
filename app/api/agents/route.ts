import { NextResponse } from "next/server"

const mockAgents = [
  {
    id: "1",
    name: "Customer Support Agent",
    slug: "customer-support-agent",
    description: "AI agent tự động trả lời câu hỏi khách hàng 24/7, hỗ trợ đa ngôn ngữ và tích hợp với các nền tảng chat phổ biến.",
    category: "Customer Service",
    pricing: "free",
    source_type: "open-source",
    popularity_score: 98,
    autonomy_level: 4,
    active_users: 15420,
    rating: 4.8,
    logo_url: "https://api.dicebear.com/7.x/shapes/svg?seed=customer",
    created_at: "2024-01-15T00:00:00Z",
    is_active: true
  },
  {
    id: "2",
    name: "Data Analytics Agent",
    slug: "data-analytics-agent",
    description: "Phân tích dữ liệu tự động, tạo báo cáo chi tiết và insights cho doanh nghiệp. Hỗ trợ SQL, Python và Power BI.",
    category: "Analytics",
    pricing: "paid",
    source_type: "commercial",
    popularity_score: 95,
    autonomy_level: 5,
    active_users: 8230,
    rating: 4.9,
    logo_url: "https://api.dicebear.com/7.x/shapes/svg?seed=analytics",
    created_at: "2024-02-01T00:00:00Z",
    is_active: true
  },
  {
    id: "3",
    name: "Content Creator Agent",
    slug: "content-creator-agent",
    description: "Tạo nội dung marketing tự động: bài viết blog, social media posts, email campaigns với chất lượng cao.",
    category: "Content",
    pricing: "freemium",
    source_type: "hybrid",
    popularity_score: 92,
    autonomy_level: 4,
    active_users: 12100,
    rating: 4.7,
    logo_url: "https://api.dicebear.com/7.x/shapes/svg?seed=content",
    created_at: "2024-01-20T00:00:00Z",
    is_active: true
  },
  {
    id: "4",
    name: "Workflow Automation Agent",
    slug: "workflow-automation-agent",
    description: "Tự động hóa quy trình làm việc, kết nối các ứng dụng và dịch vụ, tiết kiệm thời gian cho team.",
    category: "Automation",
    pricing: "paid",
    source_type: "commercial",
    popularity_score: 89,
    autonomy_level: 5,
    active_users: 6540,
    rating: 4.6,
    logo_url: "https://api.dicebear.com/7.x/shapes/svg?seed=automation",
    created_at: "2024-03-05T00:00:00Z",
    is_active: true
  },
  {
    id: "5",
    name: "Sales Assistant Agent",
    slug: "sales-assistant-agent",
    description: "Hỗ trợ bán hàng tự động: tìm kiếm leads, gửi email follow-up, và quản lý pipeline hiệu quả.",
    category: "Customer Service",
    pricing: "freemium",
    source_type: "open-source",
    popularity_score: 87,
    autonomy_level: 4,
    active_users: 9870,
    rating: 4.5,
    logo_url: "https://api.dicebear.com/7.x/shapes/svg?seed=sales",
    created_at: "2024-02-15T00:00:00Z",
    is_active: true
  },
  {
    id: "6",
    name: "Code Review Agent",
    slug: "code-review-agent",
    description: "Review code tự động, tìm bugs và suggest improvements. Hỗ trợ 20+ ngôn ngữ lập trình.",
    category: "Content",
    pricing: "free",
    source_type: "open-source",
    popularity_score: 94,
    autonomy_level: 3,
    active_users: 18500,
    rating: 4.9,
    logo_url: "https://api.dicebear.com/7.x/shapes/svg?seed=code",
    created_at: "2024-01-10T00:00:00Z",
    is_active: true
  },
]

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)

    const search = searchParams.get("search") || ""
    const category = searchParams.get("category") || "all"
    const pricing = searchParams.get("pricing") || "all"
    const sourceType = searchParams.get("sourceType") || "all"
    const sortBy = searchParams.get("sortBy") || "popularity"
    const page = Number.parseInt(searchParams.get("page") || "1")
    const limit = Number.parseInt(searchParams.get("limit") || "12")

    let filteredAgents = mockAgents.filter(agent => agent.is_active)

    if (search) {
      filteredAgents = filteredAgents.filter(agent => 
        agent.name.toLowerCase().includes(search.toLowerCase()) ||
        agent.description.toLowerCase().includes(search.toLowerCase())
      )
    }

    if (category !== "all") {
      filteredAgents = filteredAgents.filter(agent => agent.category === category)
    }

    if (pricing !== "all") {
      filteredAgents = filteredAgents.filter(agent => agent.pricing === pricing)
    }

    if (sourceType !== "all") {
      filteredAgents = filteredAgents.filter(agent => agent.source_type === sourceType)
    }

    const sortFunctions: Record<string, (a: any, b: any) => number> = {
      popularity: (a, b) => b.popularity_score - a.popularity_score,
      autonomy: (a, b) => b.autonomy_level - a.autonomy_level,
      users: (a, b) => b.active_users - a.active_users,
      rating: (a, b) => b.rating - a.rating,
      name: (a, b) => a.name.localeCompare(b.name),
      newest: (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
    }

    if (sortFunctions[sortBy]) {
      filteredAgents.sort(sortFunctions[sortBy])
    }

    const total = filteredAgents.length
    const offset = (page - 1) * limit
    const paginatedAgents = filteredAgents.slice(offset, offset + limit)

    return NextResponse.json({
      agents: paginatedAgents,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    })
  } catch (error) {
    console.error("Error fetching agents:", error)
    return NextResponse.json({ error: "Failed to fetch agents" }, { status: 500 })
  }
}
