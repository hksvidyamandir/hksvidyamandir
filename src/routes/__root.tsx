import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { captureAttribution } from "@/lib/google-sheets";
import { SITE } from "@/lib/site";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "author", content: "HKS Vidyamandir" },
      { name: "theme-color", content: "#303783" },
      { name: "geo.region", content: "IN-KA" },
      { name: "geo.placename", content: "Kengeri, Bengaluru" },
      { name: "geo.position", content: "12.936901;77.4470444" },
      { name: "ICBM", content: "12.936901, 77.4470444" },
      { property: "og:site_name", content: "HKS Vidyamandir" },
      { property: "og:locale", content: "en_IN" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", type: "image/png", sizes: "192x192", href: "/favicon.png" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Manrope:wght@400;500;600;700;800&display=swap" },
    ],
    scripts: [
      {
        async: true,
        src: "https://www.googletagmanager.com/gtm.js?id=GTM-P2CQB2P9",
      },
      {
        async: true,
        src: "https://www.googletagmanager.com/gtm.js?id=GTM-WPMHVVK8",
      },
      {
        children:
          "window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date());",
      },
      {
        children:
          "!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window, document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init', '1562182642386222');fbq('track', 'PageView');",
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": ["School", "EducationalOrganization"],
              "@id": "https://www.hksvidyamandir.com/#school",
              name: "HKS Vidyamandir",
              alternateName: "HKS Vidyamandir Kengeri",
              description:
                "HKS Vidyamandir is among the best CBSE schools in Bangalore, serving South Bangalore, West Bangalore & Kengeri from Nursery to Grade 12.",
              slogan: "Strengthening Your Wings of Success",
              foundingDate: "2010",
              telephone: SITE.phones.map((phone) => phone.href.replace("tel:", "")),
              email: SITE.email,
              url: "https://www.hksvidyamandir.com/",
              logo: "https://www.hksvidyamandir.com/favicon.png",
              image: "https://www.hksvidyamandir.com/media/hks-main-building.jpg",
              hasMap: SITE.mapsUrl,
              sameAs: [
                SITE.mapsUrl,
                "https://www.youtube.com/@HKSIS-25",
              ],
              areaServed: [
                "Kengeri",
                "South Bangalore",
                "West Bangalore",
                "Bengaluru",
                "RR Nagar",
                "Mysore Road",
              ],
              address: {
                "@type": "PostalAddress",
                streetAddress:
                  "Survey No. 28, Gram Panchayat, NPKL, S.M. Krishna Rd, near Sulikere, Kengeri",
                addressLocality: "Bengaluru",
                addressRegion: "Karnataka",
                postalCode: "560060",
                addressCountry: "IN",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: 12.936901,
                longitude: 77.4470444,
              },
              openingHoursSpecification: [
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: [
                    "Monday",
                    "Tuesday",
                    "Wednesday",
                    "Thursday",
                    "Friday",
                    "Saturday",
                  ],
                  opens: "08:30",
                  closes: "16:30",
                },
              ],
            },
            {
              "@type": "WebSite",
              "@id": "https://www.hksvidyamandir.com/#website",
              url: "https://www.hksvidyamandir.com/",
              name: "HKS Vidyamandir",
              inLanguage: "en-IN",
              publisher: { "@id": "https://www.hksvidyamandir.com/#school" },
            },
          ],
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <noscript>
          <img
            height={1}
            width={1}
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=1562182642386222&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  useEffect(() => {
    captureAttribution();
    const block = (e: Event) => e.preventDefault();
    const blockKeys = (e: KeyboardEvent) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") e.preventDefault(); };
    const blockDrag = (e: DragEvent) => { if (e.target instanceof HTMLImageElement || e.target instanceof HTMLVideoElement) e.preventDefault(); };
    document.addEventListener("contextmenu", block);
    document.addEventListener("dragstart", blockDrag);
    document.addEventListener("keydown", blockKeys);
    return () => { document.removeEventListener("contextmenu", block); document.removeEventListener("dragstart", blockDrag); document.removeEventListener("keydown", blockKeys); };
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <SiteHeader />
      <main>
        <Outlet />
      </main>
      <SiteFooter />
    </QueryClientProvider>
  );
}
