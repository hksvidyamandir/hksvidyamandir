import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, Phone, Mail, X } from "lucide-react";
import { NAV, SITE, VIDYA } from "@/lib/site";
import { CAMPUS_LIFE_MEGA_MENU } from "@/lib/campus-life-menu";
import { img } from "@/assets/site";
import { Button } from "@/components/ui/button";
import { CampusLifeMegaMenu } from "@/components/site/CampusLifeMegaMenu";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [expandedCat, setExpandedCat] = useState<string | null>(null);
  const [megaOpen, setMegaOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const megaTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dropdownTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastTouch = useRef(0);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  const closeMenu = () => {
    setOpen(false);
    setExpanded(null);
    setExpandedCat(null);
    setMegaOpen(false);
    setOpenDropdown(null);
  };

  const openMega = () => {
    if (megaTimer.current) clearTimeout(megaTimer.current);
    setOpenDropdown(null);
    setMegaOpen(true);
  };
  const scheduleCloseMega = () => {
    if (megaTimer.current) clearTimeout(megaTimer.current);
    megaTimer.current = setTimeout(() => setMegaOpen(false), 160);
  };

  const openNavDropdown = (label: string) => {
    if (dropdownTimer.current) clearTimeout(dropdownTimer.current);
    setMegaOpen(false);
    setOpenDropdown(label);
  };
  const scheduleCloseNavDropdown = () => {
    if (dropdownTimer.current) clearTimeout(dropdownTimer.current);
    dropdownTimer.current = setTimeout(() => setOpenDropdown(null), 160);
  };

  /* Close desktop dropdowns / mega menu on Escape or outside pointer press */
  useEffect(() => {
    if (!megaOpen && !openDropdown) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMegaOpen(false);
        setOpenDropdown(null);
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setMegaOpen(false);
        setOpenDropdown(null);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [megaOpen, openDropdown]);

  /* Lock scroll & trap focus for mobile/tablet drawer (< 1024px, matching lg:hidden) */
  useEffect(() => {
    if (!open) return;
    const mobileOrTablet = window.matchMedia("(max-width: 1023px)");
    const previousOverflow = document.body.style.overflow;
    if (mobileOrTablet.matches) {
      document.body.style.overflow = "hidden";
      document.body.dataset["mobileMenu"] = "open";
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        setExpanded(null);
        setExpandedCat(null);
        toggleRef.current?.focus();
      }
      if (event.key === "Tab" && mobileOrTablet.matches) {
        const items = headerRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])',
        );
        const visible = Array.from(items ?? []).filter((el) => el.getClientRects().length > 0);
        const first = visible[0];
        const last = visible[visible.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };
    const resize = () => {
      if (!mobileOrTablet.matches) {
        setOpen(false);
        setExpanded(null);
        setExpandedCat(null);
      }
    };
    mobileOrTablet.addEventListener("change", resize);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      mobileOrTablet.removeEventListener("change", resize);
      document.body.style.overflow = previousOverflow;
      delete document.body.dataset["mobileMenu"];
    };
  }, [open]);

  return (
    <header
      ref={headerRef}
      onTouchStart={() => {
        lastTouch.current = Date.now();
      }}
      className="site-header sticky top-0 z-50 border-b border-border bg-card/95 backdrop-blur"
    >
      <div className="site-topbar hidden bg-gold text-xs text-ink md:block">
        <div className="container-site flex min-h-9 flex-wrap items-center justify-between gap-x-4 gap-y-2 py-2">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            {SITE.phones.map((phone) => (
              <a key={phone.href} href={phone.href} className="flex items-center gap-1.5 hover:text-navy">
                <Phone className="h-3.5 w-3.5" />
                {phone.label}
              </a>
            ))}
            <a href={`mailto:${SITE.email}`} className="flex items-center gap-1.5 hover:text-navy">
              <Mail className="h-3.5 w-3.5" />
              {SITE.email}
            </a>
          </div>
          <div className="flex items-center font-bold">
            <Link to="/admissions" hash="enquire" className="px-3 hover:text-navy">Enquire Now</Link>
            <span className="opacity-50">|</span>
            <Link to="/campus" className="px-3 hover:text-navy">Campus Tour</Link>
            <span className="opacity-50">|</span>
            <Link to="/application-form" className="px-3 hover:text-navy">Application Form</Link>
            <span className="opacity-50">|</span>
            <Link to="/mandatory-public-disclosure" className="px-3 hover:text-navy">Mandatory Disclosure</Link>
            <span className="opacity-50">|</span>
            <Link to="/contact" className="pl-3 hover:text-navy">Contact</Link>
          </div>
        </div>
      </div>

      <div className="site-header-main container-site grid h-20 grid-cols-[minmax(0,1fr)_auto] items-center gap-3 md:flex md:justify-between md:gap-6 lg:h-24">
        <Link to="/" aria-label="HKS Vidyamandir home" className="min-w-0 shrink-0 md:min-w-auto">
          <img
            src={img.logoFull}
            alt="HKS Vidyamandir logo"
            className="block h-12 w-auto max-w-[180px] object-contain sm:h-16 sm:max-w-none"
            width={480}
            height={190}
          />
        </Link>

        {/* Desktop navigation (>= 1024px) — supports both mouse hover & touch/keyboard toggle */}
        <div className="hidden flex-col items-end gap-1.5 lg:flex">
          <div className="flex w-full flex-nowrap items-center justify-end gap-4 border-b border-border pb-2 text-xs font-medium text-muted-foreground xl:gap-5">
            {VIDYA.map((v) => (
              <Link
                key={v.label}
                to={v.to}
                onClick={closeMenu}
                className="flex shrink-0 items-center gap-1.5 whitespace-nowrap text-foreground transition-colors hover:text-navy"
              >
                <v.icon className={`h-4 w-4 shrink-0 ${v.tone}`} />
                {v.label}
              </Link>
            ))}
            <Link
              to="/cbse-school-academics-in-bangalore"
              onClick={closeMenu}
              className="hidden whitespace-nowrap transition-colors hover:text-navy min-[1600px]:inline"
            >
              CBSE · Nursery – Grade 12
            </Link>
            <Link
              to="/admissions"
              onClick={closeMenu}
              className="whitespace-nowrap font-medium text-navy transition-colors hover:text-cta"
            >
              Admissions Open 2026–27
            </Link>
          </div>
          <nav aria-label="Main" className="flex items-center gap-0.5">
            <Link
              to="/"
              className="px-3 py-2 text-sm font-semibold text-foreground hover:text-primary"
              activeOptions={{ exact: true }}
              activeProps={{ className: "text-primary" }}
            >
              Home
            </Link>
            {NAV.map((g) =>
              g.label === "Co-Curricular" ? (
                <div
                  key={g.label}
                  className="relative flex items-center"
                  onMouseEnter={() => {
                    if (Date.now() - lastTouch.current < 700) return;
                    openMega();
                  }}
                  onMouseLeave={() => {
                    if (Date.now() - lastTouch.current < 700) return;
                    scheduleCloseMega();
                  }}
                >
                  <Link
                    to={g.to}
                    onFocus={openMega}
                    onClick={() => setMegaOpen(false)}
                    aria-expanded={megaOpen}
                    className={`flex items-center gap-1 rounded-l-md py-2 pl-3 pr-1.5 text-sm font-semibold transition ${
                      megaOpen
                        ? "bg-card text-navy"
                        : "text-foreground hover:text-primary"
                    }`}
                  >
                    {g.label}
                  </Link>
                  <button
                    type="button"
                    aria-label={`${megaOpen ? "Close" : "Open"} Co-Curricular menu`}
                    aria-expanded={megaOpen}
                    onClick={() => {
                      setOpenDropdown(null);
                      setMegaOpen((v) => !v);
                    }}
                    className="grid h-8 w-7 touch-manipulation place-items-center rounded-r-md text-foreground transition hover:bg-muted hover:text-navy focus-visible:outline-2 focus-visible:outline-navy"
                  >
                    <ChevronDown className={`h-4 w-4 transition ${megaOpen ? "rotate-180" : ""}`} />
                  </button>
                </div>
              ) : g.children ? (
                <div
                  key={g.label}
                  className="relative flex items-center"
                  onMouseEnter={() => {
                    if (Date.now() - lastTouch.current < 700) return;
                    openNavDropdown(g.label);
                  }}
                  onMouseLeave={() => {
                    if (Date.now() - lastTouch.current < 700) return;
                    scheduleCloseNavDropdown();
                  }}
                >
                  <Link
                    to={g.to}
                    onFocus={() => openNavDropdown(g.label)}
                    onClick={() => setOpenDropdown(null)}
                    className="flex items-center gap-1 py-2 pl-3 pr-1.5 text-sm font-semibold text-foreground hover:text-primary"
                  >
                    {g.label}
                  </Link>
                  <button
                    type="button"
                    aria-label={`${openDropdown === g.label ? "Close" : "Open"} ${g.label} menu`}
                    aria-expanded={openDropdown === g.label}
                    onClick={() => {
                      setMegaOpen(false);
                      setOpenDropdown((curr) => (curr === g.label ? null : g.label));
                    }}
                    className="grid h-8 w-7 touch-manipulation place-items-center rounded-md text-foreground transition hover:bg-muted hover:text-navy focus-visible:outline-2 focus-visible:outline-navy"
                  >
                    <ChevronDown
                      className={`h-4 w-4 transition ${openDropdown === g.label ? "rotate-180" : ""}`}
                    />
                  </button>
                  {openDropdown === g.label && (
                    <div
                      className="absolute right-0 top-full z-50 w-80 pt-3"
                      onMouseEnter={() => openNavDropdown(g.label)}
                      onMouseLeave={scheduleCloseNavDropdown}
                    >
                      <div className="rounded-xl border border-border bg-card p-2 shadow-soft">
                        {g.children.map((c) => (
                          <Link
                            key={c.label}
                            to={c.to}
                            onClick={(e) => {
                              e.currentTarget.blur();
                              setOpenDropdown(null);
                            }}
                            className="block rounded-lg px-3 py-2.5 transition-colors hover:bg-background"
                          >
                            <span className="block text-sm font-medium text-navy">{c.label}</span>
                            <span className="block text-xs text-muted-foreground">{c.desc}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={g.label}
                  to={g.to}
                  onMouseEnter={() => {
                    setMegaOpen(false);
                    setOpenDropdown(null);
                  }}
                  className="px-3 py-2 text-sm font-medium text-foreground transition-colors hover:text-navy"
                  activeProps={{ className: "text-navy" }}
                >
                  {g.label}
                </Link>
              ),
            )}
            <Button asChild className="ml-2 h-9 rounded-lg px-4 text-sm font-medium">
              <Link to="/admissions" hash="enquire">Apply Now</Link>
            </Button>
          </nav>
        </div>

        {/* Mobile / Tablet header controls (< 1024px) */}
        <div className="flex shrink-0 items-center gap-2 lg:hidden">
          <Button asChild className="hidden min-h-11 px-5 font-bold sm:inline-flex">
            <Link to="/admissions" hash="enquire">Apply Now</Link>
          </Button>
          <Button
            ref={toggleRef}
            variant="ghost"
            size="icon"
            className="mobile-menu-toggle min-h-11 min-w-11 touch-manipulation text-navy lg:hidden"
            onClick={() => {
              setOpen((v) => !v);
              setExpanded(null);
              setExpandedCat(null);
            }}
            aria-label="Toggle menu"
            aria-controls="mobile-navigation"
            aria-expanded={open}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>

      {megaOpen && (
        <div
          className="absolute inset-x-0 top-full z-50 hidden pt-2 lg:block"
          onMouseEnter={openMega}
          onMouseLeave={scheduleCloseMega}
        >
          <div className="container-site">
            <CampusLifeMegaMenu onNavigate={() => setMegaOpen(false)} />
          </div>
        </div>
      )}

      {open && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile"
          className="max-h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain border-t border-border bg-card lg:hidden"
        >
          <div className="container-site py-3 pb-8">
            <div className="grid grid-cols-2 gap-2 pb-3 sm:flex sm:flex-wrap sm:items-center">
              {VIDYA.map((v) => (
                <Link
                  key={v.label}
                  to={v.to}
                  onClick={closeMenu}
                  className="flex min-h-11 min-w-0 touch-manipulation items-center gap-2 rounded-lg border border-border bg-background px-3 py-2 text-xs font-medium text-navy transition-colors hover:border-navy"
                >
                  <v.icon className={`h-4 w-4 shrink-0 ${v.tone}`} />
                  <span className="truncate">{v.label}</span>
                </Link>
              ))}
            </div>
            <Link
              to="/admissions"
              onClick={closeMenu}
              className="hidden border-b border-border pb-3 text-xs font-medium text-foreground/80 transition hover:text-primary max-[768px]:block"
            >
              Admissions Open 2026–27
            </Link>
            <Link to="/" onClick={closeMenu} className="block border-b border-border py-3 font-semibold">
              Home
            </Link>
            {NAV.map((g) => (
              <div key={g.label} className="border-b border-border">
                {g.children ? (
                  <>
                    <button
                      type="button"
                      className="flex min-h-12 w-full touch-manipulation items-center justify-between py-3 text-left text-base font-semibold text-navy"
                      aria-expanded={expanded === g.label}
                      onClick={() => {
                        setExpanded(expanded === g.label ? null : g.label);
                        setExpandedCat(null);
                      }}
                    >
                      <span>{g.label}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                          expanded === g.label ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {expanded === g.label && (
                      <div className="space-y-1 pb-3 pl-3">
                        {g.label === "Co-Curricular" ? (
                          <>
                            <Link
                              to="/co-curricular-activities-in-schools-in-bangalore"
                              onClick={closeMenu}
                              className="flex min-h-11 items-center rounded-lg bg-muted/60 px-3 py-2 text-sm font-semibold text-navy"
                            >
                              Co-Curricular Overview (All 4 Vidyas)
                            </Link>
                            {CAMPUS_LIFE_MEGA_MENU.map((cat) => {
                              const isCatOpen = expandedCat === cat.id;
                              return (
                                <div key={cat.id} className="rounded-lg border border-border/60 bg-background/60">
                                  <div className="flex items-center justify-between gap-2 px-3">
                                    <Link
                                      to={cat.to}
                                      onClick={closeMenu}
                                      className="flex min-h-11 flex-1 items-center py-2 text-sm font-medium text-navy"
                                    >
                                      {cat.label}
                                    </Link>
                                    <button
                                      type="button"
                                      aria-label={`${isCatOpen ? "Collapse" : "Expand"} ${cat.label} subpages`}
                                      aria-expanded={isCatOpen}
                                      onClick={() => setExpandedCat(isCatOpen ? null : cat.id)}
                                      className="grid h-10 w-10 shrink-0 touch-manipulation place-items-center rounded-md text-muted-foreground hover:bg-muted hover:text-navy"
                                    >
                                      <ChevronDown
                                        className={`h-4 w-4 transition-transform ${isCatOpen ? "rotate-180" : ""}`}
                                      />
                                    </button>
                                  </div>
                                  {isCatOpen && (
                                    <div className="space-y-1 border-t border-border/60 px-3 py-2">
                                      {cat.columns.map((col) => (
                                        <Link
                                          key={col.title}
                                          to={col.to}
                                          onClick={closeMenu}
                                          className="flex min-h-10 items-center rounded-md px-2 py-1.5 text-xs font-medium text-muted-foreground hover:bg-card hover:text-navy"
                                        >
                                          {col.title}
                                        </Link>
                                      ))}
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </>
                        ) : (
                          g.children.map((c) => (
                            <Link
                              key={c.label}
                              to={c.to}
                              onClick={closeMenu}
                              className="flex min-h-11 flex-col justify-center rounded-lg px-2 py-2 text-sm text-navy hover:bg-muted/60"
                            >
                              <span className="font-medium">{c.label}</span>
                              {c.desc && (
                                <span className="text-xs text-muted-foreground">{c.desc}</span>
                              )}
                            </Link>
                          ))
                        )}
                      </div>
                    )}
                  </>
                ) : (
                  <Link to={g.to} onClick={closeMenu} className="block py-3 font-semibold text-navy">
                    {g.label}
                  </Link>
                )}
              </div>
            ))}
            <Button asChild className="mt-4 min-h-11 w-full rounded-lg font-medium">
              <Link to="/admissions" hash="enquire" onClick={closeMenu}>Apply Now</Link>
            </Button>
            <div className="mt-4 hidden border-t border-border pt-3 max-[768px]:block">
              <div className="grid grid-cols-2 gap-x-3 text-sm font-semibold">
                <Link to="/admissions" hash="enquire" onClick={closeMenu} className="flex min-h-11 items-center">Enquire Now</Link>
                <Link to="/campus" onClick={closeMenu} className="flex min-h-11 items-center">Campus Tour</Link>
                <Link to="/application-form" onClick={closeMenu} className="flex min-h-11 items-center">Application Form</Link>
                <Link to="/mandatory-public-disclosure" onClick={closeMenu} className="flex min-h-11 items-center">Mandatory Disclosure</Link>
                <Link to="/contact" onClick={closeMenu} className="flex min-h-11 items-center">Contact</Link>
              </div>
              <div className="mt-2 border-t border-border pt-2">
                {SITE.phones.map((phone) => (
                  <a key={phone.href} href={phone.href} className="flex min-h-11 items-center gap-2 text-sm text-navy">
                    <Phone className="h-4 w-4 shrink-0" />
                    {phone.label}
                  </a>
                ))}
                <a
                  href={`mailto:${SITE.email}`}
                  className="grid min-h-11 grid-cols-[auto_minmax(0,1fr)] items-center gap-2 text-xs text-navy"
                >
                  <Mail className="h-4 w-4 shrink-0" />
                  <span className="min-w-0 break-all">{SITE.email}</span>
                </a>
              </div>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
