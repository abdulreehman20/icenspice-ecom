"use client";

import {
  ArrowLeftIcon,
  LayoutDashboardIcon,
  LogOutIcon,
  MailIcon,
  MapPinnedIcon,
  PackageIcon,
  SettingsIcon,
  ShoppingBagIcon,
  UsersIcon,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarSeparator,
} from "@/components/ui/sidebar";
import { adminNav } from "@/config/admin-navigation";
import { authClient } from "@/lib/auth-client";

const icons = {
  dashboard: LayoutDashboardIcon,
  orders: ShoppingBagIcon,
  products: PackageIcon,
  users: UsersIcon,
  delivery: MapPinnedIcon,
  contact: MailIcon,
  settings: SettingsIcon,
} as const;

function isActive(pathname: string, href: string) {
  if (href === "/admin/products") {
    return pathname === href || pathname.startsWith("/admin/products/");
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <Sidebar
      collapsible="icon"
      className="border-r border-white/10 bg-brand-black text-white"
    >
      <SidebarHeader className="gap-3 p-3">
        <Link
          href="/admin/dashboard"
          className="flex items-center gap-2 overflow-hidden rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-brand-lime"
          aria-label="IceNSpice admin home"
        >
          <span className="truncate font-heading text-xl font-extrabold tracking-tight text-white group-data-[collapsible=icon]:hidden">
            IceN<span className="text-white">Spice</span>
          </span>
          <span className="hidden font-heading text-lg font-extrabold text-white group-data-[collapsible=icon]:inline">
            IS
          </span>
        </Link>
      </SidebarHeader>

      <SidebarSeparator className="bg-white/10" />

      <SidebarContent className="pt-4">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {adminNav.map((item) => {
                const Icon = icons[item.id];
                const active = isActive(pathname, item.href);
                return (
                  <SidebarMenuItem key={item.id}>
                    <SidebarMenuButton
                      render={<Link href={item.href} />}
                      isActive={active}
                      tooltip={item.label}
                      className="text-white hover:bg-white/10 hover:text-white data-active:bg-brand-lime data-active:font-bold data-active:text-foreground max-md:data-active:bg-transparent max-md:data-active:text-white"
                    >
                      <Icon />
                      <span>{item.label}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="gap-1 p-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              render={<Link href="/" />}
              tooltip="Back to Storefront"
              className="text-white hover:bg-white/10 hover:text-white"
            >
              <ArrowLeftIcon />
              <span>Back to Storefront</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              tooltip="Logout"
              className="text-white hover:bg-destructive/20 hover:text-white"
              onClick={async () => {
                await authClient.signOut();
                router.push("/");
              }}
            >
              <LogOutIcon />
              <span>Logout</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
