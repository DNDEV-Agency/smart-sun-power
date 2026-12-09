"use client"

import { RollingNumber } from "@kitlangton/rolling-number/react"
import { AnimatePresence, motion } from "motion/react"
import {
  BookOpenIcon,
  CalculatorIcon,
  CalendarIcon,
  CheckIcon,
  ChevronDownIcon,
  GlobeIcon,
  HomeIcon,
  InfoIcon,
  MailIcon,
  MenuIcon,
  MonitorIcon,
  MoonIcon,
  PhoneIcon,
  SearchIcon,
  ShoppingBagIcon,
  StarIcon,
  StoreIcon,
  SunIcon,
  Volume2Icon,
  VolumeXIcon,
  WrenchIcon,
} from "lucide-react"
import { useLocale, useTranslations } from "next-intl"
import { useTheme } from "next-themes"
import * as React from "react"

import { AnnouncementBar } from "@/components/announcement-bar"
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  WhatsAppIcon,
  XTwitterIcon,
  YouTubeIcon,
} from "@/components/brand-icons"
import { CartDrawer } from "@/components/cart-drawer"
import { useCart } from "@/components/cart-provider"
import { CommandSearch } from "@/components/command-search"
import { useAppSound } from "@/components/sound-provider"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { CATEGORIES, getLocalized } from "@/data/catalog"
import { SERVICES } from "@/data/services"
import { useFeedback } from "@/hooks/use-feedback"
import { Link, usePathname, useRouter } from "@/i18n/navigation"
import { isRtlLocale, type AppLocale } from "@/i18n/routing"
import { buildWhatsAppUrl, SITE_CONFIG } from "@/lib/site-config"
import { cn } from "@/lib/utils"

const SOCIAL_LINKS = [
  { href: SITE_CONFIG.socials.facebook, label: "Facebook", Icon: FacebookIcon },
  { href: SITE_CONFIG.socials.x, label: "X", Icon: XTwitterIcon },
  { href: SITE_CONFIG.socials.instagram, label: "Instagram", Icon: InstagramIcon },
  { href: SITE_CONFIG.socials.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
  { href: SITE_CONFIG.socials.youtube, label: "YouTube", Icon: YouTubeIcon },
] as const

export function SiteHeader() {
  const t = useTranslations("nav")
  const tCommon = useTranslations("common")
  const locale = useLocale() as AppLocale
  const isRtl = isRtlLocale(locale)
  const pathname = usePathname()
  const router = useRouter()
  const { setTheme } = useTheme()
  const { enabled: soundEnabled, toggleEnabled } = useAppSound()
  const { itemCount, setDrawerOpen } = useCart()
  const feedback = useFeedback("click")

  const [searchOpen, setSearchOpen] = React.useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)

  const directNav = [
    { href: "/calculator", label: t("calculator") },
    { href: "/reviews", label: t("reviews") },
    { href: "/blog", label: t("blog") },
    { href: "/contact", label: t("contact") },
  ]

  const drawerNav = [
    { href: "/", label: t("home"), icon: HomeIcon },
    { href: "/shop", label: t("shop"), icon: StoreIcon },
    { href: "/services", label: t("services"), icon: WrenchIcon },
    { href: "/calculator", label: t("calculator"), icon: CalculatorIcon },
    { href: "/reviews", label: t("reviews"), icon: StarIcon },
    { href: "/blog", label: t("blog"), icon: BookOpenIcon },
    { href: "/about", label: t("about"), icon: InfoIcon },
    { href: "/contact", label: t("contact"), icon: PhoneIcon },
  ]

  const selectLocale = (nextLocale: AppLocale) => {
    if (nextLocale === locale) return
    feedback("toggle")
    const targetPath =
      nextLocale === "en"
        ? pathname === "/"
          ? "/en"
          : `/en${pathname}`
        : pathname === "/"
          ? "/ur"
          : `/ur${pathname}`
    window.location.assign(targetPath)
  }

  const whatsAppHref = buildWhatsAppUrl(
    locale === "ur"
      ? "السلام علیکم اسمارٹ سن پاور، مجھے سولر سسٹم کے بارے میں معلومات درکار ہیں۔"
      : "Assalam-o-Alaikum Smart Sun Power, I would like information about solar equipment or installation."
  )

  return (
    <>
      <AnnouncementBar />

      <div className="hidden border-b bg-muted/40 text-xs text-foreground md:block">
        <div className="mx-auto flex h-10 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-6">
            <a
              href={`tel:${SITE_CONFIG.phoneKarachi.replace(/\s+/g, "")}`}
              dir="ltr"
              className="flex items-center gap-1.5 font-semibold tabular-nums text-foreground transition-opacity hover:opacity-75"
            >
              <WhatsAppIcon className="size-4 text-foreground" />
              <span>Khi: {SITE_CONFIG.phoneKarachi}</span>
            </a>
            <a
              href={`tel:${SITE_CONFIG.phoneSales.replace(/\s+/g, "")}`}
              dir="ltr"
              className="flex items-center gap-1.5 font-semibold tabular-nums text-foreground transition-opacity hover:opacity-75"
            >
              <WhatsAppIcon className="size-4 text-foreground" />
              <span>Isl: {SITE_CONFIG.phoneSales}</span>
            </a>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="hidden items-center gap-1.5 font-medium text-foreground transition-opacity hover:opacity-75 lg:flex"
            >
              <MailIcon className="size-4 text-foreground" aria-hidden="true" />
              <span>{SITE_CONFIG.email}</span>
            </a>
          </div>

          <div className="flex items-center gap-3.5">
            {SOCIAL_LINKS.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="text-foreground transition-transform duration-150 ease-[var(--ease-out)] hover:-translate-y-0.5 hover:opacity-75"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-40 w-full border-b bg-background/95 pt-[env(safe-area-inset-top,0px)] backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:px-6 lg:gap-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-2">
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger
                render={
                  <Button
                    type="button"
                    variant="outline"
                    size="icon-sm"
                    className="lg:hidden"
                    aria-label={t("menu")}
                  />
                }
              >
                <MenuIcon aria-hidden="true" />
              </SheetTrigger>
              <SheetContent side={isRtl ? "right" : "left"}>
                <SheetHeader>
                  <SheetTitle translate="no">
                    {locale === "ur" ? SITE_CONFIG.nameUr : SITE_CONFIG.name}
                  </SheetTitle>
                </SheetHeader>
                <nav
                  aria-label="Mobile navigation"
                  className="flex flex-1 flex-col gap-1 overflow-y-auto px-4 pb-6"
                >
                  {drawerNav.map((item) => {
                    const Icon = item.icon
                    const active =
                      item.href === "/"
                        ? pathname === "/"
                        : pathname.startsWith(item.href)
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={cn(
                          "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
                          active && "bg-muted text-foreground"
                        )}
                      >
                        <Icon className="size-4 shrink-0" aria-hidden="true" />
                        <span>{item.label}</span>
                      </Link>
                    )
                  })}

                  <Separator className="my-3" />

                  <div className="flex items-center justify-between gap-2 px-1">
                    <div className="flex items-center gap-1">
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        aria-label={t("themeLight")}
                        onClick={() => {
                          feedback("toggle")
                          setTheme("light")
                        }}
                      >
                        <SunIcon aria-hidden="true" />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        aria-label={t("themeDark")}
                        onClick={() => {
                          feedback("toggle")
                          setTheme("dark")
                        }}
                      >
                        <MoonIcon aria-hidden="true" />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        aria-label={t("themeSystem")}
                        onClick={() => {
                          feedback("toggle")
                          setTheme("system")
                        }}
                      >
                        <MonitorIcon aria-hidden="true" />
                      </Button>
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      data-sound="custom"
                      aria-label={soundEnabled ? t("soundOn") : t("soundMuted")}
                      onClick={toggleEnabled}
                    >
                      {soundEnabled ? (
                        <Volume2Icon aria-hidden="true" />
                      ) : (
                        <VolumeXIcon aria-hidden="true" />
                      )}
                    </Button>
                  </div>

                  <Separator className="my-3" />

                  <div className="flex flex-col gap-2">
                    <Button
                      render={<Link href="/consultation" />}
                      onClick={() => setMobileMenuOpen(false)}
                      className="w-full"
                    >
                      <CalendarIcon
                        data-icon="inline-start"
                        aria-hidden="true"
                      />
                      {t("consultation")}
                    </Button>
                    <Button
                      variant="outline"
                      render={
                        <a
                          href={whatsAppHref}
                          target="_blank"
                          rel="noopener noreferrer"
                        />
                      }
                      className="w-full"
                    >
                      <WhatsAppIcon data-icon="inline-start" />
                      {tCommon("whatsappUs")}
                    </Button>
                  </div>
                </nav>
              </SheetContent>
            </Sheet>

            <Link
              href="/"
              className="min-w-0 shrink truncate text-[15px] font-bold tracking-tight text-foreground sm:text-lg"
            >
              <span translate="no">
                {locale === "ur" ? SITE_CONFIG.nameUr : SITE_CONFIG.name}
              </span>
            </Link>
          </div>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button
                    type="button"
                    variant={
                      pathname.startsWith("/shop") ||
                      pathname.startsWith("/products")
                        ? "secondary"
                        : "ghost"
                    }
                    size="default"
                  />
                }
              >
                {t("shop")}
                <ChevronDownIcon data-icon="inline-end" aria-hidden="true" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DropdownMenuGroup>
                  <DropdownMenuItem onClick={() => router.push("/shop")}>
                    {locale === "ur" ? "تمام سولر آلات" : "All Solar Equipment"}
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  {CATEGORIES.map((cat) => (
                    <DropdownMenuItem
                      key={cat.slug}
                      onClick={() => router.push(`/shop/${cat.slug}`)}
                    >
                      {getLocalized(cat.name, locale)}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button
                    type="button"
                    variant={
                      pathname.startsWith("/services") ? "secondary" : "ghost"
                    }
                    size="default"
                  />
                }
              >
                {t("services")}
                <ChevronDownIcon data-icon="inline-end" aria-hidden="true" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DropdownMenuGroup>
                  <DropdownMenuItem onClick={() => router.push("/services")}>
                    {locale === "ur" ? "تمام سروسز" : "All Services"}
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  {SERVICES.map((service) => (
                    <DropdownMenuItem
                      key={service.slug}
                      onClick={() => router.push(`/services/${service.slug}`)}
                    >
                      {getLocalized(service.shortTitle, locale)}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>

            {directNav.map((item) => {
              const active = pathname.startsWith(item.href)
              return (
                <Button
                  key={item.href}
                  variant={active ? "secondary" : "ghost"}
                  size="default"
                  render={<Link href={item.href} />}
                >
                  {item.label}
                </Button>
              )
            })}
          </nav>

          <div className="ms-auto flex shrink-0 items-center gap-1.5 sm:gap-2">
            <Button
              type="button"
              variant="outline"
              size="default"
              data-command-trigger
              aria-label={t("searchShort")}
              className="size-9 px-0 xl:h-10 xl:w-auto xl:px-4"
              onClick={() => {
                feedback("open")
                setSearchOpen(true)
              }}
            >
              <SearchIcon data-icon="inline-start" aria-hidden="true" />
              <span className="hidden xl:inline">{t("searchShort")}</span>
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button
                    type="button"
                    variant="outline"
                    size="icon-sm"
                    aria-label={locale === "ur" ? "زبان" : "Language"}
                  />
                }
              >
                <GlobeIcon aria-hidden="true" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuGroup>
                  <DropdownMenuLabel>
                    {locale === "ur" ? "زبان" : "Language"}
                  </DropdownMenuLabel>
                  <DropdownMenuItem onClick={() => selectLocale("en")}>
                    <span className="flex-1">English</span>
                    {locale === "en" && (
                      <CheckIcon className="ms-auto" aria-hidden="true" />
                    )}
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => selectLocale("ur")}>
                    <span className="flex-1">اردو</span>
                    {locale === "ur" && (
                      <CheckIcon className="ms-auto" aria-hidden="true" />
                    )}
                  </DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button
                    type="button"
                    variant="outline"
                    size="icon-sm"
                    className="hidden sm:inline-flex"
                    aria-label={
                      locale === "ur" ? "تھیم اور آواز" : "Appearance and audio"
                    }
                  />
                }
              >
                <SunIcon className="dark:hidden" aria-hidden="true" />
                <MoonIcon className="hidden dark:block" aria-hidden="true" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuGroup>
                  <DropdownMenuLabel>
                    {locale === "ur" ? "تھیم" : "Appearance"}
                  </DropdownMenuLabel>
                  <DropdownMenuItem
                    onClick={() => {
                      feedback("toggle")
                      setTheme("system")
                    }}
                  >
                    <MonitorIcon aria-hidden="true" />
                    {t("themeSystem")}
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => {
                      feedback("toggle")
                      setTheme("light")
                    }}
                  >
                    <SunIcon aria-hidden="true" />
                    {t("themeLight")}
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => {
                      feedback("toggle")
                      setTheme("dark")
                    }}
                  >
                    <MoonIcon aria-hidden="true" />
                    {t("themeDark")}
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem
                    data-sound="custom"
                    onClick={toggleEnabled}
                  >
                    {soundEnabled ? (
                      <Volume2Icon aria-hidden="true" />
                    ) : (
                      <VolumeXIcon aria-hidden="true" />
                    )}
                    {soundEnabled ? t("soundOn") : t("soundMuted")}
                  </DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>

            <Button
              type="button"
              variant="outline"
              size="default"
              aria-label={
                itemCount > 0 ? `${t("cart")} (${itemCount})` : t("cart")
              }
              onClick={() => {
                feedback("open")
                setDrawerOpen(true)
              }}
            >
              <ShoppingBagIcon data-icon="inline-start" aria-hidden="true" />
              <span className="hidden sm:inline">{t("cart")}</span>
              <AnimatePresence initial={false}>
                {itemCount > 0 && (
                  <motion.span
                    key="cart-count"
                    initial={{ opacity: 0, scale: 0.88 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.88 }}
                    transition={{ type: "spring", duration: 0.24, bounce: 0.2 }}
                    className="inline-flex"
                  >
                    <Badge variant="default" className="tabular-nums">
                      <RollingNumber value={itemCount} duration={240} />
                    </Badge>
                  </motion.span>
                )}
              </AnimatePresence>
            </Button>

            <Button
              size="default"
              render={<Link href="/consultation" />}
              className="hidden md:inline-flex"
            >
              <CalendarIcon data-icon="inline-start" aria-hidden="true" />
              {t("consultation")}
            </Button>
          </div>
        </div>
      </header>

      <CommandSearch open={searchOpen} onOpenChange={setSearchOpen} />
      <CartDrawer />

      <div className="fixed end-5 bottom-5 z-30 hidden md:block">
        <Button
          variant="default"
          size="lg"
          className="shadow-sm hover:-translate-y-0.5"
          render={
            <a href={whatsAppHref} target="_blank" rel="noopener noreferrer" />
          }
        >
          <WhatsAppIcon data-icon="inline-start" />
          {tCommon("whatsappUs")}
        </Button>
      </div>

      <nav
        aria-label="Mobile quick actions"
        className="fixed inset-x-0 bottom-0 z-40 border-t bg-background/95 pb-[env(safe-area-inset-bottom,0px)] backdrop-blur-sm md:hidden"
      >
        <div className="grid h-16 grid-cols-5 items-center px-1">
          <Link
            href="/shop"
            className={cn(
              "flex flex-col items-center justify-center gap-1 py-1 text-xs font-medium text-foreground/70 transition-colors",
              pathname.startsWith("/shop") && "font-semibold text-foreground"
            )}
          >
            <StoreIcon className="size-5 text-foreground" aria-hidden="true" />
            <span>{t("shop")}</span>
          </Link>
          <Link
            href="/services"
            className={cn(
              "flex flex-col items-center justify-center gap-1 py-1 text-xs font-medium text-foreground/70 transition-colors",
              pathname.startsWith("/services") && "font-semibold text-foreground"
            )}
          >
            <WrenchIcon className="size-5 text-foreground" aria-hidden="true" />
            <span>{t("services")}</span>
          </Link>
          <Link
            href="/calculator"
            className={cn(
              "flex flex-col items-center justify-center gap-1 py-1 text-xs font-medium text-foreground/70 transition-colors",
              pathname.startsWith("/calculator") &&
                "font-semibold text-foreground"
            )}
          >
            <CalculatorIcon
              className="size-5 text-foreground"
              aria-hidden="true"
            />
            <span>{t("calculator")}</span>
          </Link>
          <Link
            href="/blog"
            className={cn(
              "flex flex-col items-center justify-center gap-1 py-1 text-xs font-medium text-foreground/70 transition-colors",
              pathname.startsWith("/blog") && "font-semibold text-foreground"
            )}
          >
            <BookOpenIcon
              className="size-5 text-foreground"
              aria-hidden="true"
            />
            <span>{t("blog")}</span>
          </Link>
          <a
            href={whatsAppHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center gap-1 py-1 text-xs font-medium text-foreground/80 transition-colors hover:text-foreground"
          >
            <WhatsAppIcon className="size-5 text-foreground" />
            <span>{tCommon("whatsappUs")}</span>
          </a>
        </div>
      </nav>
    </>
  )
}
