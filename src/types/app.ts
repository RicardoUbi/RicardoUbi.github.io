import type { JSX } from "react";

export interface AppObject {
    id: string;
    date: string;
    category: 'util' | 'lab' | 'pro' | 'play';
    /** Caminho público do app (ex.: /apps/analise-curso/). */
    href: string;
    /** Apps estáticos publicados em /apps/<slug>/ abrem em navegação completa. */
    external?: boolean;
    /** Conteúdo de apps que são páginas internas da SPA. */
    index?: JSX.Element;
}
