"use client"

import {
  CalculatorIcon,
  CalendarIcon,
  HomeIcon,
  MenuIcon,
  MessageCircleIcon,
  MonitorIcon,
  MoonIcon,
  SearchIcon,
  ShoppingBagIcon,
  SlidersHorizontalIcon,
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
  const { setTheme } = useTheme()
  const { enabled: soundEnabled, toggleEnabled } = useAppSound()
  const { itemCount, setDrawerOpen } = useCart()
  const feedback = useFeedback("click")

  const [searchOpen, setSearchOpen] = React.useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)

  const primaryNav = [
    { href: "/shop", label: t("shop") },
    { href: "/services", label: t("services") },
    { href: "/calculator", label: t("calculator") },
    { href: "/reviews", label: t("reviews") },
    { href: "/contact", label: t("contact") },
  ]

  const drawerNav = [
    { href: "/", label: t("home") },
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
      : "Assalam-o-Alaikum SmartSunPower, I would like information about solar equipment or installation."
  )

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b bg-background/85 backdrop-blur-md">
        <div className="relative mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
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
              <SheetContent side={isRtl ? "right" : "left"}>
                <SheetHeader>
                  <SheetTitle>
                    {locale === "ur" ? SITE_CONFIG.nameUr : SITE_CONFIG.name}
                  </SheetTitle>
                </SheetHeader>
                <nav
                  aria-label="Mobile navigation"
                  className="flex flex-1 flex-col gap-1 px-4 pb-6"
                >
                  {drawerNav.map((item) => {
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
                          "rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
                          active && "bg-muted text-foreground"
                        )}
                      >
                        {item.label}
                      </Link>
                    )
                  })}
                  <Separator className="my-3" />
                  <div className="flex flex-col gap-2">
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
                  </div>
                </nav>
              </SheetContent>
            </Sheet>

            <Link
              href="/"
              className="flex min-w-0 shrink items-center gap-2 truncate text-sm font-semibold tracking-tight text-foreground sm:text-base"
            >
              <SunIcon className="size-4 shrink-0" />
              <span className="truncate">
                {locale === "ur" ? SITE_CONFIG.nameUr : SITE_CONFIG.name}
              </span>
            </Link>
          </div>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 lg:absolute lg:top-1/2 lg:left-1/2 lg:flex lg:-translate-x-1/2 lg:-translate-y-1/2"
          >
            {primaryNav.map((item) => {
              const active = pathname.startsWith(item.href)
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "whitespace-nowrap text-sm font-medium transition-colors hover:text-foreground",
                    active ? "text-foreground" : "text-muted-foreground"
                  )}
                >
                  {item.label}
                </Link>
              )
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-1">
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              data-command-trigger
              aria-label={t("searchShort")}
              onClick={() => {
                feedback("open")
                setSearchOpen(true)
              }}
            >
              <SearchIcon />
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
            >
              <span className="sm:hidden">
                {locale === "ur" ? "EN" : "اردو"}
              </span>
              <span className="hidden sm:inline">{t("switchLanguage")}</span>
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    className="hidden sm:inline-flex"
                    aria-label="Display & audio preferences"
                  />
                }
              >
                <SlidersHorizontalIcon />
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
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem
                    data-sound="custom"
                    onClick={toggleEnabled}
                  >
                    {soundEnabled ? <Volume2Icon /> : <VolumeXIcon />}
                    {soundEnabled ? t("soundOn") : t("soundMuted")}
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
            >
              <ShoppingBagIcon data-icon="inline-start" />
              <span className="hidden sm:inline">{t("cart")}</span>
              {itemCount > 0 && (
                <span className="font-mono text-xs tabular-nums">
                  ({itemCount})
                </span>
              )}
            </Button>
          </div>
        </div>
      </header>

      <CommandSearch open={searchOpen} onOpenChange={setSearchOpen} />
      <CartDrawer />

      <nav
        aria-label="Mobile quick actions"
        className="fixed inset-x-0 bottom-0 z-40 border-t bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden"
      >
        <div className="grid h-14 grid-cols-4 items-center px-2">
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
          <button
            type="button"
            onClick={() => {
              feedback("open")
              setDrawerOpen(true)
            }}
            className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-muted-foreground"
          >
            <span className="relative inline-flex">
              <ShoppingBagIcon className="size-4" />
              {itemCount > 0 && (
                <span className="absolute -end-2.5 -top-1.5 inline-flex size-4 items-center justify-center rounded-full bg-primary text-[10px] font-semibold text-primary-foreground">
                  {itemCount}
                </span>
              )}
            </span>
            <span>{t("cart")}</span>
          </button>
        </div>
      </nav>
    </>
  )
}
