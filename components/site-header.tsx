"use client"

import {
  CalculatorIcon,
  CalendarIcon,
  HomeIcon,
  LanguagesIcon,
  MenuIcon,
  MessageCircleIcon,
  MonitorIcon,
  MoonIcon,
  SearchIcon,
  ShoppingBagIcon,
  SunIcon,
  Volume2Icon,
  VolumeXIcon,
} from "lucide-react"
import { useLocale, useTranslations } from "next-intl"
import { useTheme } from "next-themes"
import * as React from "react"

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
import { useFeedback } from "@/hooks/use-feedback"
import { Link, usePathname, useRouter } from "@/i18n/navigation"
import { isRtlLocale, type AppLocale } from "@/i18n/routing"
import { buildWhatsAppUrl, SITE_CONFIG } from "@/lib/site-config"
import { cn } from "@/lib/utils"

export function SiteHeader() {
  const t = useTranslations("nav")
  const tCommon = useTranslations("common")
  const locale = useLocale() as AppLocale
  const isRtl = isRtlLocale(locale)
  const pathname = usePathname()
  const router = useRouter()
  const { setTheme, theme } = useTheme()
  const { enabled: soundEnabled, toggleEnabled } = useAppSound()
  const { itemCount, setDrawerOpen } = useCart()
  const feedback = useFeedback("click")

  const [searchOpen, setSearchOpen] = React.useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)

  const navItems = [
    { href: "/shop", label: t("shop") },
    { href: "/services", label: t("services") },
    { href: "/calculator", label: t("calculator") },
    { href: "/reviews", label: t("reviews") },
    { href: "/blog", label: t("blog") },
    { href: "/about", label: t("about") },
    { href: "/contact", label: t("contact") },
  ]

  const switchLocale = () => {
    feedback("toggle")
    const nextLocale: AppLocale = locale === "en" ? "ur" : "en"
    router.replace(pathname, { locale: nextLocale })
  }

  const whatsAppHref = buildWhatsAppUrl(
    locale === "ur"
      ? "السلام علیکم اسمارٹ سن پاور، مجھے سولر سسٹم کے بارے میں معلومات درکار ہیں۔"
      : "Assalam-o-Alaikum SmartSunPower, I would like information about solar equipment / installation."
  )

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger
                render={
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    className="lg:hidden"
                    aria-label={t("menu")}
                  />
                }
              >
                <MenuIcon />
              </SheetTrigger>
              <SheetContent
                side={isRtl ? "right" : "left"}
                className="flex w-72 flex-col gap-0 p-0"
              >
                <SheetHeader className="border-b px-5 py-4">
                  <SheetTitle className="flex items-center gap-2 text-base">
                    <span className="inline-flex size-7 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                      <SunIcon className="size-4" />
                    </span>
                    <span>
                      {locale === "ur" ? SITE_CONFIG.nameUr : SITE_CONFIG.name}
                    </span>
                  </SheetTitle>
                </SheetHeader>
                <nav
                  aria-label="Mobile navigation"
                  className="flex flex-1 flex-col gap-1 p-4"
                >
                  <Link
                    href="/"
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      "rounded-lg px-3 py-2.5 text-sm font-medium transition-colors hover:bg-muted",
                      pathname === "/" && "bg-muted text-foreground"
                    )}
                  >
                    {t("home")}
                  </Link>
                  {navItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={cn(
                        "rounded-lg px-3 py-2.5 text-sm font-medium transition-colors hover:bg-muted",
                        pathname.startsWith(item.href) &&
                          "bg-muted text-foreground"
                      )}
                    >
                      {item.label}
                    </Link>
                  ))}
                  <Separator className="my-3" />
                  <Button
                    render={<Link href="/consultation" />}
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full"
                  >
                    <CalendarIcon data-icon="inline-start" />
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
                    <MessageCircleIcon data-icon="inline-start" />
                    {tCommon("whatsappUs")}
                  </Button>
                </nav>
              </SheetContent>
            </Sheet>

            <Link
              href="/"
              className="flex items-center gap-2.5 font-semibold tracking-tight"
            >
              <span className="inline-flex size-8 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <SunIcon className="size-4" />
              </span>
              <span className="text-base">
                {locale === "ur" ? SITE_CONFIG.nameUr : SITE_CONFIG.name}
              </span>
            </Link>

            <nav
              aria-label="Primary navigation"
              className="ms-4 hidden items-center gap-1 lg:flex"
            >
              {navItems.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href)
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "rounded-lg px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
                      active && "bg-muted text-foreground"
                    )}
                  >
                    {item.label}
                  </Link>
                )
              })}
            </nav>
          </div>

          <div className="flex items-center gap-1.5">
            <Button
              type="button"
              variant="outline"
              size="sm"
              data-command-trigger
              aria-label={t("searchShort")}
              onClick={() => {
                feedback("open")
                setSearchOpen(true)
              }}
              className="gap-2 px-2.5 text-muted-foreground"
            >
              <SearchIcon data-icon="inline-start" />
              <span className="hidden xl:inline">{t("searchShort")}</span>
              <kbd className="hidden rounded border bg-muted px-1.5 py-0.5 font-mono text-[10px] xl:inline">
                ⌘K
              </kbd>
            </Button>

            <Button
              type="button"
              variant="ghost"
              size="sm"
              data-sound="custom"
              aria-label={
                locale === "en" ? "Switch to Urdu" : "Switch to English"
              }
              onClick={switchLocale}
              className="px-2.5 font-medium"
            >
              <LanguagesIcon data-icon="inline-start" />
              <span>{t("switchLanguage")}</span>
            </Button>

            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              data-sound="custom"
              aria-label={soundEnabled ? t("soundOn") : t("soundMuted")}
              aria-pressed={soundEnabled}
              onClick={toggleEnabled}
              className="hidden sm:inline-flex"
            >
              {soundEnabled ? <Volume2Icon /> : <VolumeXIcon />}
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    aria-label="Theme"
                  />
                }
              >
                {theme === "dark" ? (
                  <MoonIcon />
                ) : theme === "light" ? (
                  <SunIcon />
                ) : (
                  <MonitorIcon />
                )}
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuGroup>
                  <DropdownMenuItem
                    onClick={() => {
                      feedback("toggle")
                      setTheme("system")
                    }}
                  >
                    <MonitorIcon />
                    {t("themeSystem")}
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => {
                      feedback("toggle")
                      setTheme("light")
                    }}
                  >
                    <SunIcon />
                    {t("themeLight")}
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => {
                      feedback("toggle")
                      setTheme("dark")
                    }}
                  >
                    <MoonIcon />
                    {t("themeDark")}
                  </DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>

            <Button
              type="button"
              variant="outline"
              size="sm"
              aria-label={t("cart")}
              onClick={() => {
                feedback("open")
                setDrawerOpen(true)
              }}
              className="relative gap-1.5 px-2.5"
            >
              <ShoppingBagIcon data-icon="inline-start" />
              <span className="hidden sm:inline">{t("cart")}</span>
              {itemCount > 0 && (
                <Badge variant="default" className="h-5 min-w-5 px-1.5 text-xs">
                  {itemCount}
                </Badge>
              )}
            </Button>

            <Button
              size="sm"
              render={<Link href="/consultation" />}
              className="hidden md:inline-flex"
            >
              <CalendarIcon data-icon="inline-start" />
              {t("consultation")}
            </Button>
          </div>
        </div>
      </header>

      <CommandSearch open={searchOpen} onOpenChange={setSearchOpen} />
      <CartDrawer />

      {/* Mobile bottom thumb bar for effortless one-handed navigation */}
      <nav
        aria-label="Mobile quick actions"
        className="fixed inset-x-0 bottom-0 z-40 border-t bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden"
      >
        <div className="grid h-15 grid-cols-5 items-center px-1">
          <Link
            href="/"
            className={cn(
              "flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-muted-foreground",
              pathname === "/" && "text-foreground"
            )}
          >
            <HomeIcon className="size-4" />
            <span>{t("home")}</span>
          </Link>
          <Link
            href="/shop"
            className={cn(
              "flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-muted-foreground",
              pathname.startsWith("/shop") && "text-foreground"
            )}
          >
            <ShoppingBagIcon className="size-4" />
            <span>{t("shop")}</span>
          </Link>
          <Link
            href="/calculator"
            className={cn(
              "flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-muted-foreground",
              pathname.startsWith("/calculator") && "text-foreground"
            )}
          >
            <CalculatorIcon className="size-4" />
            <span>{t("calculator")}</span>
          </Link>
          <Link
            href="/consultation"
            className={cn(
              "flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-muted-foreground",
              pathname.startsWith("/consultation") && "text-foreground"
            )}
          >
            <CalendarIcon className="size-4" />
            <span>{t("consultation")}</span>
          </Link>
          <button
            type="button"
            onClick={() => {
              feedback("open")
              setDrawerOpen(true)
            }}
            className="relative flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-muted-foreground"
          >
            <div className="relative">
              <ShoppingBagIcon className="size-4" />
              {itemCount > 0 && (
                <span className="absolute -end-2 -top-1.5 inline-flex size-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                  {itemCount}
                </span>
              )}
            </div>
            <span>{t("cart")}</span>
          </button>
        </div>
      </nav>

      {/* Floating WhatsApp CTA */}
      <a
        href={whatsAppHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={tCommon("whatsappUs")}
        className="fixed end-4 bottom-20 z-30 inline-flex items-center gap-2 rounded-full border bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground shadow-lg transition-transform hover:scale-[1.02] md:bottom-6"
      >
        <MessageCircleIcon className="size-4" />
        <span className="hidden sm:inline">{tCommon("whatsappUs")}</span>
      </a>
    </>
  )
}
