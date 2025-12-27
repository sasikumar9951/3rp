"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Users,
  LogOut,
  User,
  FolderKanban,
  LayoutDashboard,
  Settings,
  File,
  Star,
  Plug,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import { signOut } from "next-auth/react";
import { Button } from "../ui/button";
import Image from "next/image";

const navigationItems = [
  {
    title: "Dashboard",
    icon: LayoutDashboard,
    url: "/admin/dashboard",
  },
  {
    title: "Manage Contacts",
    icon: Users,
    url: "/admin/contacts",
  },
  {
    title: "Manage Projects",
    icon: Settings,
    url: "/admin/projects/manageProjects",
  },
  {
    title: "Manage Products",
    icon: Settings,
    url: "/admin/products/manageProducts",
  },
  {
    title: "Manage Reviews",
    icon: Star,
    url: "/admin/reviews/manageReviews",
  },
  {
    title: "Manage Teams",
    icon: Users,
    url: "/admin/teams/manageTeam",
  },
  {
    title: "Manage Integrations",
    icon: Plug,
    url: "/admin/integration/manageIntegration",
  },
  {
    title: "Files",
    icon: File,
    url: "/admin/files",
  },
];

export function AdminSidebar({
  ...props
}: React.ComponentProps<typeof Sidebar>) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    await signOut({ redirect: false });
    router.push("/admin");
  };

  // Color variables
  const adminColors = {
    "--admin-dark-blue": "#1A2A80",
    "--admin-medium-blue": "#3B38A0",
    "--admin-light-blue": "#7A85C1",
    "--admin-very-light-blue": "#B2B0E8",
  } as React.CSSProperties;

  return (
    <div style={adminColors}>
      <Sidebar
        collapsible="icon"
        className="admin-sidebar"
        style={{
          backgroundColor: "white",
          borderRight: "1px solid #7A85C1",
        }}
        {...props}
      >
        <SidebarHeader
          className="pb-4"
          style={{
            backgroundColor: "transparent",
          }}
        >
          <div className="flex items-center justify-center ">
            <Image
              src="/3RP TECHNETIUM.png"
              alt="3RP TECHNETIUM"
              width={160}
              height={40}
              className="h-auto w-40"
              priority
            />
          </div>
          <SidebarMenu></SidebarMenu>
        </SidebarHeader>

        <SidebarContent style={{ backgroundColor: "transparent" }}>
          <SidebarGroup>
            <SidebarGroupContent>
              <SidebarMenu className="space-y-1">
                {navigationItems.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      isActive={pathname === item.url}
                      tooltip={item.title}
                      className={`admin-sidebar-item transition-all duration-200 rounded-lg mx-2 px-3 py-2 ${
                        pathname === item.url ? "active" : ""
                      }`}
                    >
                      <Link
                        href={item.url}
                        className="flex items-center gap-3 w-full"
                      >
                        <item.icon className="size-5 flex-shrink-0" />
                        <span className="truncate">{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>

        <SidebarFooter
          className="border-t pt-4"
          style={{ borderTopColor: "#7A85C1" }}
        >
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild size="lg" tooltip="Sign out">
                <Button
                  variant="ghost"
                  className="w-full justify-start admin-sidebar-item transition-all duration-200 rounded-lg mx-2 px-3 py-2"
                  onClick={handleLogout}
                >
                  <LogOut className="size-5 flex-shrink-0" />
                  <span className="truncate">Log out</span>
                </Button>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>

        <SidebarRail />
      </Sidebar>
    </div>
  );
}
