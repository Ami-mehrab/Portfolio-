import { Link, usePage } from '@inertiajs/react';
import {
    Briefcase,
    FolderKanban,
    GraduationCap,
    LayoutGrid,
    Mail,
    Palette,
    PenLine,
    Quote,
    Layers,
    Sparkles,
    SquareUser,
    SwatchBook,
    UserRound,
} from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { dashboard, home } from '@/routes';
import { edit as editBrand } from '@/routes/admin/brand';
import { index as education } from '@/routes/admin/education';
import { index as experiences } from '@/routes/admin/experiences';
import { index as messages } from '@/routes/admin/messages';
import { index as posts } from '@/routes/admin/posts';
import { edit as editProfile } from '@/routes/admin/profile';
import { index as projects } from '@/routes/admin/projects';
import { index as services } from '@/routes/admin/services';
import { index as skills } from '@/routes/admin/skills';
import { index as socialLinks } from '@/routes/admin/social-links';
import { index as testimonials } from '@/routes/admin/testimonials';
import type { NavItem } from '@/types';

const footerNavItems: NavItem[] = [
    {
        title: 'View site',
        href: home(),
        icon: SquareUser,
    },
];

export function AppSidebar() {
    const { admin } = usePage().props;

    const mainNavItems: NavItem[] = [
        { title: 'Dashboard', href: dashboard(), icon: LayoutGrid },
        { title: 'Profile', href: editProfile(), icon: UserRound },
        { title: 'Branding', href: editBrand(), icon: Palette },
        { title: 'Social links', href: socialLinks(), icon: SwatchBook },
        { title: 'Experience', href: experiences(), icon: Briefcase },
        { title: 'Education', href: education(), icon: GraduationCap },
        { title: 'Skills', href: skills(), icon: Sparkles },
        { title: 'Services', href: services(), icon: Layers },
        { title: 'Projects', href: projects(), icon: FolderKanban },
        { title: 'Testimonials', href: testimonials(), icon: Quote },
        { title: 'Writing', href: posts(), icon: PenLine },
        {
            title: 'Messages',
            href: messages(),
            icon: Mail,
            badge: admin.unreadMessages,
        },
    ];

    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboard()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
