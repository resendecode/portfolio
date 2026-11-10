// Tous les textes du site, dans les deux langues. Les composants ne contiennent plus de prose.
export const languages = { fr: 'Français', en: 'English' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'fr';

export interface Project {
    title: string;
    description: string;
    url?: string;           // absent = dépôt privé
    tags: string[];
    featured?: boolean;
}

const fr = {
    meta: {
        title: 'Gabriel Resende — Développeur full stack Java / Angular',
        description: "Développeur full stack Java / Angular à Pau. Spring Boot, Angular, PostgreSQL, Docker. Découvrez mon parcours et mes projets.",
    },
    nav: { about: 'À propos', projects: 'Projets', cv: 'CV', contact: 'Contact', theme: 'Changer de thème', lang: 'Switch to English' },
    cvFile: 'CV_Gabriel_Resende_web.pdf',
    hero: {
        line1: 'Salut !',
        line2: 'Je suis',
        line3: 'développeur full stack Java / Angular.',
        cv: 'VOIR MON CV',
        contact: 'ME CONTACTER',
        photoAlt: 'Portrait de Gabriel Resende',
    },
    about: {
        title: 'À propos',
        p: [
            "Je sors d'un Master Technologies Internet (UPPA, Pau) et de six mois comme seul développeur d'UPDAT3D, un studio de rendu 3D pour l'horlogerie : j'y ai construit la plateforme SaaS destinée à remplacer leur application vitrine, de la première ligne de code à la mise en production.",
            "J'aime les architectures qu'on comprend encore six mois plus tard, les tests qui tournent sur une vraie base de données et les déploiements sans surprise.",
            "Je cherche mon premier poste de développeur full stack ou backend, en télétravail ou partout en France. Je parle portugais, français, anglais et espagnol.",
            'En dehors du code : musculation, jeux de stratégie en temps réel, musique expérimentale et danse.',
        ],
    },
    stack: {
        title: 'Ma stack',
        intro: 'Les technologies avec lesquelles je travaille au quotidien.',
        outro: 'La liste s\'allonge avec les projets.',
    },
    projects: {
        title: 'Projets',
        intro: 'Ce que j\'ai construit, du plus récent au plus ancien.',
        private: 'Dépôt privé — présenté en entretien',
        list: [
            {
                featured: true,
                title: 'Gecko — Digital Asset Management pour rendus 3D',
                description: "Plateforme SaaS construite seul chez UPDAT3D (avril – septembre 2026), conçue pour qu'une grande marque horlogère y parcoure ses catalogues de rendus, approuve les versions et laisse ses retours directement sur l'image. API Spring Boot 4 / Java 25, SPA Angular 21, PostgreSQL, Cloudflare R2 avec upload par URL pré-signée, JWT à refresh token rotatif, déploiement VPS avec Docker Compose, Caddy et CI GitHub Actions. Déployée en production en août 2026.",
                tags: ['Java', 'Spring Boot', 'Angular', 'PostgreSQL', 'Docker', 'Cloudflare'],
            },
            {
                title: 'spring-jwt-refresh-cookie',
                description: "Le mécanisme d'authentification de Gecko, réécrit de zéro pour pouvoir le montrer : access token JWT de courte durée, refresh token rotatif en cookie HttpOnly, détection de réutilisation. Tests d'intégration sur PostgreSQL avec Testcontainers, CI GitHub Actions.",
                url: 'https://github.com/resendecode/spring-jwt-refresh-cookie',
                tags: ['Java', 'Spring Boot', 'Spring Security', 'PostgreSQL', 'Testcontainers'],
            },
            {
                title: 'SocioPulse',
                description: 'Projet tuteuré avec Capgemini : réseau social reliant développeurs locaux et responsables de communauté, authentification et déploiement Docker compris.',
                url: 'https://github.com/resendecode/2025_SocioPulse',
                tags: ['Angular', 'Laravel', 'MySQL', 'Docker'],
            },
            {
                title: 'ProjectManager',
                description: 'Projet de génie logiciel : application full stack Angular / Spring Boot, avec modélisation UML et document de spécification.',
                url: 'https://github.com/resendecode/ProjectManager',
                tags: ['Angular', 'Spring Boot', 'SQLite'],
            },
            {
                title: 'Nuit de l\'Info 2023 & 2024',
                description: 'Un livrable en une nuit, en équipe, sur des défis nationaux sponsorisés par Capgemini.',
                url: 'https://github.com/resendecode/nuitdelinfo',
                tags: ['Angular', 'Astro', 'Spring Boot', 'Docker'],
            },
            {
                title: 'BetterFood',
                description: 'Informations nutritionnelles d\'un produit à partir de son code-barres, via l\'API OpenFoodFacts.',
                url: 'https://github.com/resendecode/BetterFood',
                tags: ['Java'],
            },
            {
                title: 'jenkinsrepo',
                description: 'Pipeline CI/CD Jenkins avec Docker et Maven, montée pour comprendre la chaîne de bout en bout.',
                url: 'https://github.com/resendecode/jenkinsrepo',
                tags: ['Jenkins', 'Docker', 'Maven'],
            },
        ] as Project[],
    },
    contact: {
        title: 'Contact',
        intro: 'Un poste, un projet, une question ? Écrivez-moi.',
        name: 'Nom', email: 'E-mail', subject: 'Objet', message: 'Message', send: 'ENVOYER',
        social: 'Me retrouver',
    },
    footer: { rights: 'Gabriel Resende', powered: 'Propulsé par' },
};

const en: typeof fr = {
    meta: {
        title: 'Gabriel Resende — Full-stack developer, Java / Angular',
        description: 'Full-stack developer (Java / Angular) based in Pau, France. Spring Boot, Angular, PostgreSQL, Docker. Background and projects.',
    },
    nav: { about: 'About', projects: 'Projects', cv: 'Resume', contact: 'Contact', theme: 'Toggle theme', lang: 'Passer en français' },
    cvFile: 'CV_Gabriel_Resende_EN_web.pdf',
    hero: {
        line1: 'Hi!',
        line2: "I'm",
        line3: 'a full-stack developer, Java / Angular.',
        cv: 'VIEW MY RESUME',
        contact: 'CONTACT ME',
        photoAlt: 'Portrait of Gabriel Resende',
    },
    about: {
        title: 'About me',
        p: [
            "I just finished a Master's in Internet Technologies (UPPA, Pau) and six months as the only developer at UPDAT3D, a 3D rendering studio for the watch industry, where I built the SaaS platform meant to replace their showcase app, from the first line of code to production.",
            'I like architectures you can still understand six months later, tests that run against a real database, and boring deployments.',
            "I'm looking for my first full-stack or backend position, remote or anywhere in France. I speak Portuguese, French, English and Spanish.",
            'Outside of code: weight training, real-time strategy games, experimental music and dancing.',
        ],
    },
    stack: {
        title: 'My stack',
        intro: 'The technologies I work with day to day.',
        outro: 'The list grows with the projects.',
    },
    projects: {
        title: 'Projects',
        intro: 'What I have built, newest first.',
        private: 'Private repository — happy to walk through it in an interview',
        list: [
            {
                featured: true,
                title: 'Gecko — Digital Asset Management for 3D renders',
                description: 'SaaS platform built single-handedly at UPDAT3D (April – September 2026), designed for a major watch brand to browse its render catalogues, approve versions and leave feedback right on the image. Spring Boot 4 / Java 25 API, Angular 21 SPA, PostgreSQL, Cloudflare R2 with pre-signed URL uploads, JWT with rotating refresh token, VPS deployment with Docker Compose, Caddy and GitHub Actions CI. Deployed to production in August 2026.',
                tags: ['Java', 'Spring Boot', 'Angular', 'PostgreSQL', 'Docker', 'Cloudflare'],
            },
            {
                title: 'spring-jwt-refresh-cookie',
                description: "Gecko's authentication scheme, rewritten from scratch so I can show it: short-lived JWT access token, rotating refresh token in an HttpOnly cookie, reuse detection. Integration tests on PostgreSQL with Testcontainers, GitHub Actions CI.",
                url: 'https://github.com/resendecode/spring-jwt-refresh-cookie',
                tags: ['Java', 'Spring Boot', 'Spring Security', 'PostgreSQL', 'Testcontainers'],
            },
            {
                title: 'SocioPulse',
                description: 'Tutored project with Capgemini: a social network connecting local developers and community managers, including authentication and Docker deployment.',
                url: 'https://github.com/resendecode/2025_SocioPulse',
                tags: ['Angular', 'Laravel', 'MySQL', 'Docker'],
            },
            {
                title: 'ProjectManager',
                description: 'Software engineering project: full-stack Angular / Spring Boot application with UML modelling and a requirements specification.',
                url: 'https://github.com/resendecode/ProjectManager',
                tags: ['Angular', 'Spring Boot', 'SQLite'],
            },
            {
                title: "Nuit de l'Info 2023 & 2024",
                description: 'A deliverable built overnight, as a team, on nationwide challenges sponsored by Capgemini.',
                url: 'https://github.com/resendecode/nuitdelinfo',
                tags: ['Angular', 'Astro', 'Spring Boot', 'Docker'],
            },
            {
                title: 'BetterFood',
                description: 'Nutritional information for a product from its barcode, through the OpenFoodFacts API.',
                url: 'https://github.com/resendecode/BetterFood',
                tags: ['Java'],
            },
            {
                title: 'jenkinsrepo',
                description: 'Jenkins CI/CD pipeline with Docker and Maven, set up to understand the whole chain end to end.',
                url: 'https://github.com/resendecode/jenkinsrepo',
                tags: ['Jenkins', 'Docker', 'Maven'],
            },
        ],
    },
    contact: {
        title: 'Contact',
        intro: 'A position, a project, a question? Drop me a line.',
        name: 'Name', email: 'Email', subject: 'Subject', message: 'Message', send: 'SEND MESSAGE',
        social: 'Find me on',
    },
    footer: { rights: 'Gabriel Resende', powered: 'Powered by' },
};

export const ui = { fr, en } as const;

export function getLangFromUrl(url: URL): Lang {
    const base = import.meta.env.BASE_URL.replace(/\/$/, '');
    const seg = url.pathname.slice(base.length).split('/')[1];
    return seg in languages ? (seg as Lang) : defaultLang;
}

export function t(lang: Lang) {
    return ui[lang];
}

/** Chemin d'une page dans la langue donnée (la langue par défaut n'a pas de préfixe). */
export function localePath(lang: Lang, path = '') {
    const base = import.meta.env.BASE_URL.replace(/\/$/, '');
    return lang === defaultLang ? `${base}/${path}` : `${base}/${lang}/${path}`;
}

/** URL d'un fichier de public/ (BASE_URL n'a pas de barre finale). */
export function asset(path: string) {
    return `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path}`;
}
