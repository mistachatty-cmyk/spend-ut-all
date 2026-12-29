import type { Metadata, Viewport } from 'next';
import { AdvancedInterfaceControl } from '@/app/components/AdvancedInterfaceControl';
import { CardDistrictLink } from '@/app/components/CardDistrictLink';
import { DiscoveryNotifier } from '@/app/components/DiscoveryNotifier';
import { MicroAnimationLayer } from '@/app/components/MicroAnimationLayer';
import { StarterCompanionPrompt } from '@/app/components/StarterCompanionPrompt';
import { UpdateCenter } from '@/app/components/UpdateCenter';
import './globals.css';
import './updates.css';
import './empire.css';
import './collection.css';
import './art-district.css';
import './businesses.css';
import './money.css';
import './achievements.css';
import './time.css';
import './life-rpg.css';
import './settings.css';
import './custom-scenarios.css';
import './customizations.css';
import './pixel-pets.css';
import './looper-animations.css';
import './looper-hd.css';
import './looper-character-motion.css';
import './looper-signature-fx.css';
import './looper-vector-runtime.css';
import './looper-showcase.css';
import './looper-card-art.css';
import './lokdex.css';
import './card-shop.css';
import './card-releases.css';
import './card-universe-exchange.css';
import './micro-animations.css';
import './town-community.css';
import './world-atlas.css';
import './world-atlas-international.css';
import './fame-view.css';
import './effects-levels.css';
import './debt.css';
import './game-shell.css';
import './card-access.css';
import './card-district-access.css';
import './advanced-interface.css';
import './purchase-visuals.css';
import './pixel-purchase-integrations.css';
import './purchase-visual-integrations.css';
import './interface-style-deck.css';
import './rich-people.css';
import './gsix-visit-theme.css';

export const metadata: Metadata = {
  title: 'Spend It All – Spend Billionaire Money & Wealth Simulator',
  description: 'Spend billionaire fortunes or climb from $0 in this incremental economy and life simulation game featuring customizable avatars, sim needs & routines, interior furnishings, relationships, and vehicles.',
  keywords: [
    'spend it all',
    'spend bill gates money',
    'spend elon musk money',
    'spend jeff bezos money',
    'spend billionaire fortune',
    'wealth simulator',
    'billionaire simulator',
    'incremental game',
    'browser game',
    'idle game',
    'time spender game',
    'business tycoon',
    'rich simulator',
  ],
  authors: [{ name: 'Spend It All Studios' }],
  openGraph: {
    type: 'website',
    title: 'Spend It All – Spend Billionaire Money & Wealth Simulator',
    description: 'Spend Bill Gates, Elon Musk, and Jeff Bezos fortunes or build an empire from $0 in this interactive incremental wealth simulator and time spender game.',
    siteName: 'Spend It All',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Spend It All – Spend Billionaire Money & Wealth Simulator',
    description: 'Spend billionaire fortunes or climb from $0 in this incremental economy and life simulation game featuring customizable avatars, sim needs & routines, interior furnishings, relationships, and vehicles.',
  },
  manifest: '/manifest.webmanifest',
  icons: { icon: [{ url: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' }], apple: '/icons/apple-touch-icon.png' },
  appleWebApp: { capable: true, title: 'Spend It All', statusBarStyle: 'black-translucent' },
  other: {
    'apple-mobile-web-app-capable': 'yes',
    'application-name': 'Spend It All',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#f4f5f7',
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': ['WebApplication', 'VideoGame'],
  name: 'Spend It All',
  alternateName: 'Spend Billionaire Money & Wealth Simulator',
  applicationCategory: 'GameApplication',
  operatingSystem: 'All',
  browserRequirements: 'Requires JavaScript. Requires HTML5.',
  genre: ['Simulation', 'Incremental', 'Idle', 'Tycoon', 'Time Spender'],
  description: 'Spend Bill Gates, Elon Musk, and Jeff Bezos fortunes or build an empire from $0 in this interactive incremental wealth simulator and time spender game.',
  inLanguage: 'en',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
    availability: 'https://schema.org/InStock',
  },
  author: {
    '@type': 'Organization',
    name: 'Spend It All Studios',
  },
  playMode: 'SinglePlayer',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const adsenseClient = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID;

  return (
    <html lang="en" data-effects-level="1" data-interface-mode="simple" suppressHydrationWarning>
      <head>
        {/* Inside the GSix arcade frame only: lets the arcade game bar mute this game and show a sound meter. Standalone, nothing loads. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              'if (window.parent !== window) { var s = document.createElement("script"); s.src = "https://gsix.online/lok-audio-bridge.js"; document.head.appendChild(s); }',
          }}
        />
        {/* Lok Immersion: our status bar, keyboard and edge colors. */}
        <script src="https://gsix.online/lok-immersion.js" data-app="spend-it-all" data-surface="page" data-calm="pull,tap,zoom" defer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {adsenseClient ? (
          <script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseClient}`}
            crossOrigin="anonymous"
          />
        ) : null}
        <script src="https://gsix.online/lok-mail.js" data-auto="" defer />
        {/* Lok Services then GSIX intros, with the player's own choice */}
        <script src="https://lokdemos.gsix.online/packages/lok-launch/boot.js" data-app="spend" data-notice="off" defer />
      </head>
      <body suppressHydrationWarning>
        <CardDistrictLink />
        <StarterCompanionPrompt />
        {children}
        <AdvancedInterfaceControl />
        <DiscoveryNotifier />
        <MicroAnimationLayer />
        <UpdateCenter />
      </body>
    </html>
  );
}
