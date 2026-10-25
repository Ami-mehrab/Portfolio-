import type { Auth } from '@/types/auth';
import type { PortfolioShared, SeoMeta } from '@/types/portfolio';

declare module 'react' {
    interface InputHTMLAttributes<T> {
        passwordrules?: string;
    }
}

declare module '@inertiajs/core' {
    export interface InertiaConfig {
        sharedPageProps: {
            name: string;
            auth: Auth;
            portfolio: PortfolioShared;
            seo: SeoMeta;
            admin: {
                unreadMessages: number;
            };
            canRegister: boolean;
            sidebarOpen: boolean;
            [key: string]: unknown;
        };
    }
}
