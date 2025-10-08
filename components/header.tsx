"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Search, Menu, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { LanguageSwitcher } from "./language-switcher"
import { ThemeToggle } from "./theme-switcher"
import { AIKLogo } from "./aik-logo"
import { cn } from "@/lib/utils"

const ecosystemItems = [
  {
    title: "Hệ sinh thái",
    href: "/ecosystem",
    description: "Khám phá toàn bộ hệ sinh thái AI agents của AIK",
  },
  {
    title: "Cộng đồng",
    href: "/community",
    description: "Tham gia cộng đồng developer và người dùng AIK",
  },
  {
    title: "Blog & Tin tức",
    href: "/blog",
    description: "Cập nhật tin tức mới nhất về AI và công nghệ",
  },
  {
    title: "Sự kiện",
    href: "/events",
    description: "Tham gia các sự kiện, workshop và webinar",
  },
]

const browseItems = [
  {
    title: "Duyệt tất cả",
    href: "/agents",
    description: "Xem toàn bộ AI agents có sẵn",
  },
  {
    title: "Customer Service",
    href: "/agents?category=chatbot",
    description: "AI agents hỗ trợ chăm sóc khách hàng",
  },
  {
    title: "Analytics",
    href: "/agents?category=analytics",
    description: "AI agents phân tích dữ liệu và báo cáo",
  },
  {
    title: "Content",
    href: "/agents?category=content",
    description: "AI agents tạo và quản lý nội dung",
  },
  {
    title: "Automation",
    href: "/agents?category=automation",
    description: "AI agents tự động hóa quy trình",
  },
  {
    title: "Latest",
    href: "/agents?sort=newest",
    description: "AI agents mới nhất được thêm vào",
  },
]

function isActivePath(pathname: string, href: string) {
  if (href === "/agents") {
    return pathname === "/agents" || pathname.startsWith("/agents?")
  }
  return pathname === href || pathname.startsWith(href + "/")
}

const ListItem = React.forwardRef<React.ElementRef<"a">, React.ComponentPropsWithoutRef<"a"> & { title: string }>(
  ({ className, title, children, ...props }, ref) => {
    return (
      <li>
        <NavigationMenuLink asChild>
          <a
            ref={ref}
            className={cn(
              "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
              className,
            )}
            {...props}
          >
            <div className="text-sm font-medium leading-none">{title}</div>
            <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">{children}</p>
          </a>
        </NavigationMenuLink>
      </li>
    )
  },
)
ListItem.displayName = "ListItem"

export function Header() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = React.useState(false)

  const isAgentsActive = pathname === "/agents" || pathname.startsWith("/agents?")
  const isEcosystemActive = ["/ecosystem", "/community", "/blog", "/events"].some(
    (path) => pathname === path || pathname.startsWith(path + "/"),
  )

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:bg-background focus:px-4 focus:py-2 focus:rounded-md"
      >
        Bỏ qua tới nội dung chính
      </a>
      <div className="container flex h-16 items-center">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2">
          <AIKLogo size={28} className="text-foreground" />
          <span className="text-xl font-bold">AIK</span>
        </Link>

        {/* Desktop Navigation */}
        <NavigationMenu className="mx-10 hidden lg:flex">
          <NavigationMenuList>
            {/* Duyệt Agents */}
            <NavigationMenuItem>
              <NavigationMenuTrigger
                className={cn(
                  "group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50",
                  "relative after:absolute after:bottom-0 after:left-1/2 after:h-0.5 after:w-0 after:-translate-x-1/2 after:rounded-full after:bg-primary after:transition-all after:duration-300 hover:after:w-3/4 data-[state=open]:after:w-3/4",
                  isAgentsActive && "after:w-3/4",
                )}
              >
                Duyệt Agents
                <ChevronDown className="ml-1 h-3 w-3 transition duration-200 group-data-[state=open]:rotate-180" />
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                  {browseItems.map((item) => (
                    <ListItem key={item.title} title={item.title} href={item.href}>
                      {item.description}
                    </ListItem>
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>

            {/* Hệ sinh thái */}
            <NavigationMenuItem>
              <NavigationMenuTrigger
                className={cn(
                  "group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50",
                  "relative after:absolute after:bottom-0 after:left-1/2 after:h-0.5 after:w-0 after:-translate-x-1/2 after:rounded-full after:bg-primary after:transition-all after:duration-300 hover:after:w-3/4 data-[state=open]:after:w-3/4",
                  isEcosystemActive && "after:w-3/4",
                )}
              >
                Hệ sinh thái
                <ChevronDown className="ml-1 h-3 w-3 transition duration-200 group-data-[state=open]:rotate-180" />
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                  {ecosystemItems.map((item) => (
                    <ListItem key={item.title} title={item.title} href={item.href}>
                      {item.description}
                    </ListItem>
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>

            {/* Bảng giá */}
            <NavigationMenuItem>
              <Link href="/pricing" legacyBehavior passHref>
                <NavigationMenuLink
                  className={cn(
                    "group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50",
                    "relative after:absolute after:bottom-0 after:left-1/2 after:h-0.5 after:w-0 after:-translate-x-1/2 after:rounded-full after:bg-primary after:transition-all after:duration-300 hover:after:w-3/4",
                    isActivePath(pathname, "/pricing") && "after:w-3/4",
                  )}
                >
                  Bảng giá
                </NavigationMenuLink>
              </Link>
            </NavigationMenuItem>

            {/* Doanh nghiệp */}
            <NavigationMenuItem>
              <Link href="/enterprise" legacyBehavior passHref>
                <NavigationMenuLink
                  className={cn(
                    "group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50",
                    "relative after:absolute after:bottom-0 after:left-1/2 after:h-0.5 after:w-0 after:-translate-x-1/2 after:rounded-full after:bg-primary after:transition-all after:duration-300 hover:after:w-3/4",
                    isActivePath(pathname, "/enterprise") && "after:w-3/4",
                  )}
                >
                  Doanh nghiệp
                </NavigationMenuLink>
              </Link>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>

        {/* Search - Hidden on mobile, visible from lg */}
        <div className="hidden flex-1 justify-center px-4 lg:flex">
          <div className="relative w-full max-w-sm" role="search">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" aria-hidden="true" />
            <Input
              placeholder="Tìm kiếm AI agents..."
              className="bg-muted/50 border-input pl-8 transition-all focus-visible:ring-2 focus-visible:ring-primary/20"
              aria-label="Tìm kiếm AI agents"
            />
          </div>
        </div>

        {/* Right side actions */}
        <div className="flex flex-1 items-center justify-end space-x-4 lg:flex-none">
          <div className="hidden items-center space-x-3 lg:flex">
            <LanguageSwitcher />
            <ThemeToggle />
          </div>

          <div className="hidden items-center space-x-3 md:flex">
            <Button variant="outline" size="sm" className="transition-colors">
              Đăng nhập
            </Button>
            <Button size="sm" className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 transition-all">
              Đăng ký
            </Button>
          </div>

          {/* Mobile menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Mở menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] overflow-y-auto sm:w-[400px]">
              <SheetHeader className="mb-6">
                <SheetTitle>Menu</SheetTitle>
              </SheetHeader>

              <div className="flex flex-col space-y-6">
                {/* Search box - Mobile */}
                <div className="space-y-2" role="search">
                  <div className="relative">
                    <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" aria-hidden="true" />
                    <Input
                      placeholder="Tìm kiếm AI agents..."
                      className="bg-muted/50 border-input pl-9 transition-all focus-visible:ring-2 focus-visible:ring-primary/20"
                      aria-label="Tìm kiếm AI agents"
                    />
                  </div>
                </div>

                {/* Browse Agents Section */}
                <div className="space-y-3 border-t pt-4">
                  <h4 className="px-2 text-sm font-semibold text-muted-foreground">Duyệt Agents</h4>
                  <div className="space-y-1">
                    {browseItems.map((item) => (
                      <Link
                        key={item.title}
                        href={item.href}
                        className="block rounded-md px-3 py-2.5 text-sm transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none"
                        onClick={() => setIsOpen(false)}
                      >
                        {item.title}
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Ecosystem Section */}
                <div className="space-y-3 border-t pt-4">
                  <h4 className="px-2 text-sm font-semibold text-muted-foreground">Hệ sinh thái</h4>
                  <div className="space-y-1">
                    {ecosystemItems.map((item) => (
                      <Link
                        key={item.title}
                        href={item.href}
                        className="block rounded-md px-3 py-2.5 text-sm transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none"
                        onClick={() => setIsOpen(false)}
                      >
                        {item.title}
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Other Links */}
                <div className="space-y-1 border-t pt-4">
                  <Link
                    href="/pricing"
                    className="block rounded-md px-3 py-2.5 text-sm transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none"
                    onClick={() => setIsOpen(false)}
                  >
                    Bảng giá
                  </Link>
                  <Link
                    href="/enterprise"
                    className="block rounded-md px-3 py-2.5 text-sm transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none"
                    onClick={() => setIsOpen(false)}
                  >
                    Doanh nghiệp
                  </Link>
                </div>

                {/* Settings Section - Language & Theme */}
                <div className="space-y-3 border-t pt-4">
                  <h4 className="px-2 text-sm font-semibold text-muted-foreground">Cài đặt</h4>
                  <div className="flex items-center justify-between px-3">
                    <span className="text-sm">Ngôn ngữ</span>
                    <LanguageSwitcher />
                  </div>
                  <div className="flex items-center justify-between px-3">
                    <span className="text-sm">Giao diện</span>
                    <ThemeToggle />
                  </div>
                </div>

                {/* Auth Buttons */}
                <div className="flex flex-col space-y-2 border-t pt-4">
                  <Button variant="outline" className="w-full" onClick={() => setIsOpen(false)}>
                    Đăng nhập
                  </Button>
                  <Button className="w-full bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 transition-all" onClick={() => setIsOpen(false)}>
                    Đăng ký
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
