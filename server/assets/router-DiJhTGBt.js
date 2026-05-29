import { jsxs, Fragment, jsx } from "react/jsx-runtime";
import { Link, createRootRoute, Outlet, HeadContent, Scripts, createFileRoute, lazyRouteComponent, createRouter, useRouter } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, Instagram } from "lucide-react";
const links = [
  { to: "/", label: "Home" },
  { to: "/organizations", label: "Organizations We Support" },
  { to: "/projects", label: "Our Projects" },
  { to: "/articles", label: "Favorite Articles" },
  { to: "/interviews", label: "Interviews" },
  { to: "/past", label: "The Past" },
  { to: "/join", label: "Join Our Movement" },
  { to: "/contact", label: "Contact" }
];
function SiteMenu() {
  const [open, setOpen] = useState(false);
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(
      "button",
      {
        onClick: () => setOpen(true),
        "aria-label": "Open menu",
        className: "fixed top-5 left-5 z-40 paper-pink p-2 hover:scale-110 transition-transform",
        children: /* @__PURE__ */ jsx(Menu, { className: "h-5 w-5 text-ink" })
      }
    ),
    /* @__PURE__ */ jsx(
      Link,
      {
        to: "/",
        className: "fixed top-5 right-5 z-40 paper px-3 py-1.5 font-typewriter text-xs tracking-[0.2em] uppercase hover:rotate-2 transition-transform",
        children: "WOOF"
      }
    ),
    open && /* @__PURE__ */ jsxs("div", { className: "fixed inset-0 z-50 bg-hot-pink animate-fade-in overflow-auto", children: [
      /* @__PURE__ */ jsx(
        "button",
        {
          onClick: () => setOpen(false),
          "aria-label": "Close menu",
          className: "absolute top-5 right-5 paper p-2 hover:rotate-90 transition-transform duration-300",
          children: /* @__PURE__ */ jsx(X, { className: "h-5 w-5" })
        }
      ),
      /* @__PURE__ */ jsxs("div", { className: "min-h-screen flex flex-col items-center justify-center gap-5 px-8 py-20", children: [
        /* @__PURE__ */ jsx("p", { className: "font-script text-5xl text-cream-paper -rotate-3 mb-2", children: "Women of Our Future" }),
        /* @__PURE__ */ jsx("div", { className: "border-t-2 border-dashed border-cream-paper w-32 mb-4" }),
        links.map((l, i) => /* @__PURE__ */ jsx(
          Link,
          {
            to: l.to,
            onClick: () => setOpen(false),
            className: "font-display text-3xl md:text-4xl text-cream-paper hover:text-baby-blue hover:scale-110 transition-all animate-pop",
            style: {
              animationDelay: `${i * 50}ms`,
              ["--rot"]: `${(i % 2 === 0 ? -1 : 1) * 2}deg`,
              transform: `rotate(${(i % 2 === 0 ? -1 : 1) * 2}deg)`
            },
            children: l.label
          },
          l.to
        )),
        /* @__PURE__ */ jsx(
          "a",
          {
            href: "https://instagram.com/womenofourfuture",
            target: "_blank",
            rel: "noreferrer",
            className: "mt-8 paper p-3 hover:scale-110 transition-transform",
            children: /* @__PURE__ */ jsx(Instagram, { className: "h-5 w-5" })
          }
        )
      ] })
    ] })
  ] });
}
const appCss = "/WomenOfOurFuture/assets/styles-KpjLwa0c.css";
function NotFoundComponent() {
  return /* @__PURE__ */ jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsx("h1", { className: "font-display text-7xl", children: "404" }),
    /* @__PURE__ */ jsx("h2", { className: "mt-4 text-xl font-display", children: "Page not found" }),
    /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "The page you're looking for doesn't exist." }),
    /* @__PURE__ */ jsx("div", { className: "mt-6", children: /* @__PURE__ */ jsx(
      Link,
      {
        to: "/",
        className: "inline-flex items-center justify-center rounded-sm bg-primary px-5 py-2.5 text-xs tracking-[0.2em] uppercase text-primary-foreground hover:bg-accent transition-colors",
        children: "Go home"
      }
    ) })
  ] }) });
}
const Route$8 = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Women of Our Future" },
      {
        name: "description",
        content: "A student-led organization based in Houston, Texas advocating for women's equality worldwide."
      },
      { property: "og:title", content: "Women of Our Future" },
      {
        property: "og:description",
        content: "A student-led organization based in Houston, Texas advocating for women's equality worldwide."
      },
      { property: "og:type", content: "website" }
    ],
    links: [
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Abril+Fatface&family=Dancing+Script:wght@600;700&family=Special+Elite&family=Inter:wght@400;500;600&display=swap"
      },
      { rel: "stylesheet", href: appCss }
    ]
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent
});
function RootShell({ children }) {
  return /* @__PURE__ */ jsxs("html", { lang: "en", children: [
    /* @__PURE__ */ jsx("head", { children: /* @__PURE__ */ jsx(HeadContent, {}) }),
    /* @__PURE__ */ jsxs("body", { children: [
      children,
      /* @__PURE__ */ jsx(Scripts, {})
    ] })
  ] });
}
function RootComponent() {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(SiteMenu, {}),
    /* @__PURE__ */ jsx(Outlet, {})
  ] });
}
const $$splitComponentImporter$7 = () => import("./projects-1O7Beq7f.js");
const Route$7 = createFileRoute("/projects")({
  head: () => ({
    meta: [{
      title: "Our Projects · Women of Our Future"
    }, {
      name: "description",
      content: "Projects from Women of Our Future, coming soon."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
const $$splitComponentImporter$6 = () => import("./past-CF19Tq_1.js");
const Route$6 = createFileRoute("/past")({
  head: () => ({
    meta: [{
      title: "The Past · Women of Our Future"
    }, {
      name: "description",
      content: "An archive of everything we've covered."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
const $$splitComponentImporter$5 = () => import("./organizations-DNS0f3rY.js");
const Route$5 = createFileRoute("/organizations")({
  head: () => ({
    meta: [{
      title: "Organizations We Support · Women of Our Future"
    }, {
      name: "description",
      content: "The organizations fighting for women's equality that we stand behind."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
const $$splitComponentImporter$4 = () => import("./join-BG74xLED.js");
const Route$4 = createFileRoute("/join")({
  head: () => ({
    meta: [{
      title: "Join Our Movement · Women of Our Future"
    }, {
      name: "description",
      content: "Open positions for hardworking individuals 15+ who want to help."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
const $$splitComponentImporter$3 = () => import("./interviews-Cxyo8cQ_.js");
const Route$3 = createFileRoute("/interviews")({
  head: () => ({
    meta: [{
      title: "Interviews · Women of Our Future"
    }, {
      name: "description",
      content: "Conversations with women shaping our future, coming soon."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
const $$splitComponentImporter$2 = () => import("./contact-DJSs3BFq.js");
const Route$2 = createFileRoute("/contact")({
  head: () => ({
    meta: [{
      title: "Contact · Women of Our Future"
    }, {
      name: "description",
      content: "Reach Women of Our Future via Instagram or email."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
const $$splitComponentImporter$1 = () => import("./articles-Dc-w3BBc.js");
const Route$1 = createFileRoute("/articles")({
  head: () => ({
    meta: [{
      title: "Favorite Articles · Women of Our Future"
    }, {
      name: "description",
      content: "A reading list of feminist articles we love."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
const $$splitComponentImporter = () => import("./index-rQbpWyT_.js");
const Route = createFileRoute("/")({
  component: lazyRouteComponent($$splitComponentImporter, "component")
});
const ProjectsRoute = Route$7.update({
  id: "/projects",
  path: "/projects",
  getParentRoute: () => Route$8
});
const PastRoute = Route$6.update({
  id: "/past",
  path: "/past",
  getParentRoute: () => Route$8
});
const OrganizationsRoute = Route$5.update({
  id: "/organizations",
  path: "/organizations",
  getParentRoute: () => Route$8
});
const JoinRoute = Route$4.update({
  id: "/join",
  path: "/join",
  getParentRoute: () => Route$8
});
const InterviewsRoute = Route$3.update({
  id: "/interviews",
  path: "/interviews",
  getParentRoute: () => Route$8
});
const ContactRoute = Route$2.update({
  id: "/contact",
  path: "/contact",
  getParentRoute: () => Route$8
});
const ArticlesRoute = Route$1.update({
  id: "/articles",
  path: "/articles",
  getParentRoute: () => Route$8
});
const IndexRoute = Route.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$8
});
const rootRouteChildren = {
  IndexRoute,
  ArticlesRoute,
  ContactRoute,
  InterviewsRoute,
  JoinRoute,
  OrganizationsRoute,
  PastRoute,
  ProjectsRoute
};
const routeTree = Route$8._addFileChildren(rootRouteChildren)._addFileTypes();
function DefaultErrorComponent({ error, reset }) {
  const router = useRouter();
  return /* @__PURE__ */ jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsx("div", { className: "mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10", children: /* @__PURE__ */ jsx(
      "svg",
      {
        xmlns: "http://www.w3.org/2000/svg",
        className: "h-8 w-8 text-destructive",
        fill: "none",
        viewBox: "0 0 24 24",
        stroke: "currentColor",
        strokeWidth: 2,
        children: /* @__PURE__ */ jsx(
          "path",
          {
            strokeLinecap: "round",
            strokeLinejoin: "round",
            d: "M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"
          }
        )
      }
    ) }),
    /* @__PURE__ */ jsx("h1", { className: "text-2xl font-bold tracking-tight text-foreground", children: "Something went wrong" }),
    /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "An unexpected error occurred. Please try again." }),
    false,
    /* @__PURE__ */ jsxs("div", { className: "mt-6 flex items-center justify-center gap-3", children: [
      /* @__PURE__ */ jsx(
        "button",
        {
          onClick: () => {
            router.invalidate();
            reset();
          },
          className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
          children: "Try again"
        }
      ),
      /* @__PURE__ */ jsx(
        "a",
        {
          href: "/",
          className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
          children: "Go home"
        }
      )
    ] })
  ] }) });
}
const getRouter = () => {
  const router = createRouter({
    routeTree,
    context: {},
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
    defaultErrorComponent: DefaultErrorComponent
  });
  return router;
};
export {
  getRouter
};
