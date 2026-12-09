"use client"

import { RollingNumber } from "@kitlangton/rolling-number/react"
import { AnimatePresence, motion } from "motion/react"
import {
  ArrowRightIcon,
  BookOpenIcon,
  CalculatorIcon,
  CalendarIcon,
  CheckIcon,
  GlobeIcon,
  HeartIcon,
  HomeIcon,
  InfoIcon,
  LogOutIcon,
  MailIcon,
  MonitorIcon,
  MoonIcon,
  PackageIcon,
  PhoneIcon,
  SearchIcon,
  ShoppingBagIcon,
  StarIcon,
  StoreIcon,
  SunIcon,
  TextAlignEndIcon,
  TruckIcon,
  UserIcon,
  Volume2Icon,
  VolumeXIcon,
  WrenchIcon,
} from "lucide-react"
import { useLocale, useTranslations } from "next-intl"
import { useTheme } from "next-themes"
import * as React from "react"

import { AnnouncementBar } from "@/components/announcement-bar"
import { AuthDialog } from "@/components/auth-dialog"
import { getUserInitials, useAuth } from "@/components/auth-provider"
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
import { ProductImage } from "@/components/product-image"
import { useAppSound } from "@/components/sound-provider"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import {
  Tooltip,
  TooltipContent,
  TooltipShortcut,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { CATEGORIES, getLocalized } from "@/data/catalog"
import { SERVICES } from "@/data/services"
import { useFeedback } from "@/hooks/use-feedback"
import { Link, usePathname } from "@/i18n/navigation"
import { isRtlLocale, type AppLocale } from "@/i18n/routing"
import { buildWhatsAppUrl, formatPkr, SITE_CONFIG } from "@/lib/site-config"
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
  const tAuth = useTranslations("auth")
  const locale = useLocale() as AppLocale
  const isRtl = isRtlLocale(locale)
  const pathname = usePathname()
  const { setTheme } = useTheme()
  const { enabled: soundEnabled, toggleEnabled } = useAppSound()
  const { itemCount, setDrawerOpen } = useCart()
  const { user, isAuthenticated, wishlist, openAuthModal, signOut } = useAuth()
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
    { href: "/track-order", label: t("trackOrder"), icon: TruckIcon },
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
            <Link
              href="/track-order"
              className="inline-flex items-center gap-1.5 font-medium text-foreground transition-opacity hover:opacity-75"
            >
              <TruckIcon className="size-3.5" aria-hidden="true" />
              <span>{t("trackOrder")}</span>
            </Link>
            <Separator orientation="vertical" className="h-3.5" />
            {SOCIAL_LINKS.map(({ href, label, Icon }) => (
              <Tooltip key={label}>
                <TooltipTrigger
                  render={
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="text-foreground transition-opacity hover:opacity-75"
                    />
                  }
                >
                  <Icon className="size-4" />
                </TooltipTrigger>
                <TooltipContent side="bottom">{label}</TooltipContent>
              </Tooltip>
            ))}
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-40 w-full border-b bg-background/95 pt-[env(safe-area-inset-top,0px)] backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-2 px-4 sm:gap-3 sm:px-6 lg:gap-4 lg:px-8">
          <Link
            href="/"
            className="shrink-0 whitespace-nowrap text-[15px] font-semibold tracking-[-0.02em] text-foreground transition-opacity hover:opacity-80 sm:text-base lg:text-[17px]"
          >
            <span translate="no">
              {locale === "ur" ? SITE_CONFIG.nameUr : SITE_CONFIG.name}
            </span>
          </Link>

          <NavigationMenu
            aria-label="Primary navigation"
            className="hidden lg:flex"
          >
            <NavigationMenuList className="gap-0.5">
              <NavigationMenuItem value="shop">
                <NavigationMenuTrigger
                  className={cn(
                    (pathname.startsWith("/shop") ||
                      pathname.startsWith("/products")) &&
                      "bg-secondary text-secondary-foreground"
                  )}
                >
                  {t("shop")}
                </NavigationMenuTrigger>
                <NavigationMenuContent className="w-[560px] max-w-[calc(100vw-2rem)] p-3">
                  <div className="grid grid-cols-2 gap-1.5">
                    {CATEGORIES.map((cat, idx) => (
                      <NavigationMenuLink
                        key={cat.slug}
                        render={<Link href={`/shop/${cat.slug}`} />}
                        current={pathname === `/shop/${cat.slug}`}
                        className="group/navitem items-start gap-3 rounded-2xl p-2.5"
                      >
                        <div className="size-12 shrink-0 overflow-hidden rounded-xl bg-muted">
                          <ProductImage
                            alt={getLocalized(cat.name, locale)}
                            kind={cat.slug}
                            toneIndex={idx % 3}
                            className="size-full"
                          />
                        </div>
                        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                          <span className="flex items-center justify-between gap-1 text-sm font-medium text-foreground">
                            <span className="truncate">
                              {getLocalized(cat.name, locale)}
                            </span>
                            <ArrowRightIcon
                              className="size-3.5 shrink-0 opacity-0 transition-[opacity,transform] duration-150 group-hover/navitem:translate-x-0.5 group-hover/navitem:opacity-75 rtl:rotate-180 rtl:group-hover/navitem:-translate-x-0.5"
                              aria-hidden="true"
                            />
                          </span>
                          <span className="line-clamp-2 text-xs leading-snug text-muted-foreground">
                            {getLocalized(cat.description, locale)}
                          </span>
                        </div>
                      </NavigationMenuLink>
                    ))}
                  </div>
                  <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-border/70 pt-2.5">
                    <NavigationMenuLink
                      variant="ghost"
                      size="sm"
                      render={<Link href="/shop" />}
                      current={pathname === "/shop"}
                      className="flex-1 justify-between"
                    >
                      <span>
                        {locale === "ur"
                          ? "تمام سولر آلات دیکھیں"
                          : "All Solar Equipment"}
                      </span>
                      <ArrowRightIcon
                        data-icon="inline-end"
                        className="rtl:rotate-180"
                        aria-hidden="true"
                      />
                    </NavigationMenuLink>
                    <NavigationMenuLink
                      variant="outline"
                      size="sm"
                      render={<Link href="/calculator" />}
                    >
                      <CalculatorIcon
                        data-icon="inline-start"
                        aria-hidden="true"
                      />
                      <span>{t("calculator")}</span>
                    </NavigationMenuLink>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem value="services">
                <NavigationMenuTrigger
                  className={cn(
                    pathname.startsWith("/services") &&
                      "bg-secondary text-secondary-foreground"
                  )}
                >
                  {t("services")}
                </NavigationMenuTrigger>
                <NavigationMenuContent className="w-[560px] max-w-[calc(100vw-2rem)] p-3">
                  <div className="grid grid-cols-2 gap-1.5">
                    {SERVICES.map((service, idx) => (
                      <NavigationMenuLink
                        key={service.slug}
                        render={<Link href={`/services/${service.slug}`} />}
                        current={pathname === `/services/${service.slug}`}
                        className="group/navitem items-start gap-3 rounded-2xl p-2.5"
                      >
                        <div className="size-12 shrink-0 overflow-hidden rounded-xl bg-muted">
                          <ProductImage
                            alt={getLocalized(service.title, locale)}
                            kind="service"
                            toneIndex={idx % 3}
                            className="size-full"
                          />
                        </div>
                        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                          <span className="flex items-center justify-between gap-1.5 text-sm font-medium text-foreground">
                            <span className="truncate">
                              {getLocalized(service.shortTitle, locale)}
                            </span>
                            <span className="shrink-0 text-[11px] font-medium tabular-nums text-muted-foreground">
                              {service.startingPricePkr === 0
                                ? tCommon("free")
                                : formatPkr(service.startingPricePkr, locale)}
                            </span>
                          </span>
                          <span className="line-clamp-2 text-xs leading-snug text-muted-foreground">
                            {getLocalized(service.summary, locale)}
                          </span>
                        </div>
                      </NavigationMenuLink>
                    ))}
                  </div>
                  <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-border/70 pt-2.5">
                    <NavigationMenuLink
                      variant="ghost"
                      size="sm"
                      render={<Link href="/services" />}
                      current={pathname === "/services"}
                      className="flex-1 justify-between"
                    >
                      <span>
                        {locale === "ur"
                          ? "تمام انجینئرنگ سروسز"
                          : "All Engineering Services"}
                      </span>
                      <ArrowRightIcon
                        data-icon="inline-end"
                        className="rtl:rotate-180"
                        aria-hidden="true"
                      />
                    </NavigationMenuLink>
                    <NavigationMenuLink
                      variant="outline"
                      size="sm"
                      render={<Link href="/consultation" />}
                    >
                      <CalendarIcon
                        data-icon="inline-start"
                        aria-hidden="true"
                      />
                      <span>{t("consultation")}</span>
                    </NavigationMenuLink>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              {directNav.map((item) => {
                const active = pathname.startsWith(item.href)
                return (
                  <NavigationMenuItem key={item.href}>
                    <NavigationMenuLink
                      render={<Link href={item.href} />}
                      current={active}
                      className={navigationMenuTriggerStyle()}
                    >
                      {item.label}
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                )
              })}
            </NavigationMenuList>
          </NavigationMenu>

          <div className="ms-auto flex shrink-0 items-center gap-1.5 sm:gap-2">
            <Tooltip shortcut="mod+k">
              <TooltipTrigger
                render={
                  <Button
                    type="button"
                    variant="outline"
                    size="icon-sm"
                    data-command-trigger
                    aria-label={t("searchShort")}
                    className="xl:hidden"
                    onClick={() => {
                      feedback("open")
                      setSearchOpen(true)
                    }}
                  />
                }
              >
                <SearchIcon aria-hidden="true" />
              </TooltipTrigger>
              <TooltipContent side="bottom">
                <span>{t("searchShort")}</span>
                <TooltipShortcut />
              </TooltipContent>
            </Tooltip>

            <Tooltip shortcut="mod+k">
              <TooltipTrigger
                render={
                  <Button
                    type="button"
                    variant="outline"
                    size="default"
                    data-command-trigger
                    aria-label={t("searchShort")}
                    className="hidden xl:inline-flex"
                    onClick={() => {
                      feedback("open")
                      setSearchOpen(true)
                    }}
                  />
                }
              >
                <SearchIcon data-icon="inline-start" aria-hidden="true" />
                <span>{t("searchShort")}</span>
              </TooltipTrigger>
              <TooltipContent side="bottom">
                <span>{locale === "ur" ? "فوری تلاش" : "Quick search"}</span>
                <TooltipShortcut />
              </TooltipContent>
            </Tooltip>

            <Separator
              orientation="vertical"
              className="mx-0.5 hidden h-5 sm:block"
            />

            <DropdownMenu>
              <Tooltip>
                <TooltipTrigger
                  render={
                    <DropdownMenuTrigger
                      render={
                        <Button
                          type="button"
                          variant="outline"
                          size="icon-sm"
                          aria-label={locale === "ur" ? "زبان" : "Language"}
                        />
                      }
                    />
                  }
                >
                  <GlobeIcon aria-hidden="true" />
                </TooltipTrigger>
                <TooltipContent side="bottom">
                  {locale === "ur" ? "زبان تبدیل کریں" : "Language (EN / اردو)"}
                </TooltipContent>
              </Tooltip>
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
              <Tooltip>
                <TooltipTrigger
                  render={
                    <DropdownMenuTrigger
                      render={
                        <Button
                          type="button"
                          variant="outline"
                          size="icon-sm"
                          className="hidden sm:inline-flex"
                          aria-label={
                            locale === "ur"
                              ? "تھیم اور آواز"
                              : "Appearance and audio"
                          }
                        />
                      }
                    />
                  }
                >
                  <SunIcon className="dark:hidden" aria-hidden="true" />
                  <MoonIcon className="hidden dark:block" aria-hidden="true" />
                </TooltipTrigger>
                <TooltipContent side="bottom">
                  {locale === "ur" ? "تھیم اور آواز" : "Theme & sound"}
                </TooltipContent>
              </Tooltip>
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

            <Separator
              orientation="vertical"
              className="mx-0.5 hidden h-5 sm:block"
            />

            <DropdownMenu>
              <Tooltip>
                <TooltipTrigger
                  render={
                    <DropdownMenuTrigger
                      render={
                        <Button
                          type="button"
                          variant="outline"
                          size="icon-sm"
                          className="hidden p-0 sm:inline-flex"
                          aria-label={
                            isAuthenticated && user
                              ? `${t("account")} (${user.fullName})`
                              : t("account")
                          }
                        />
                      }
                    />
                  }
                >
                  {isAuthenticated && user ? (
                    <Avatar size="sm">
                      {user.avatar && (
                        <AvatarImage src={user.avatar} alt={user.fullName} />
                      )}
                      <AvatarFallback>
                        {getUserInitials(user.fullName)}
                      </AvatarFallback>
                    </Avatar>
                  ) : (
                    <UserIcon aria-hidden="true" />
                  )}
                </TooltipTrigger>
                <TooltipContent side="bottom">
                  {isAuthenticated && user ? user.fullName : t("account")}
                </TooltipContent>
              </Tooltip>
              <DropdownMenuContent align="end" className="w-56">
                {isAuthenticated && user ? (
                  <>
                    <DropdownMenuGroup>
                      <DropdownMenuLabel className="flex flex-col gap-0.5">
                        <span className="truncate font-semibold text-foreground">
                          {user.fullName}
                        </span>
                        <span
                          dir="ltr"
                          className="truncate text-xs font-normal text-muted-foreground"
                        >
                          {user.phone || user.email}
                        </span>
                      </DropdownMenuLabel>
                      <DropdownMenuItem render={<Link href="/account" />}>
                        <UserIcon aria-hidden="true" />
                        {t("account")}
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        render={<Link href="/account?tab=orders" />}
                      >
                        <PackageIcon aria-hidden="true" />
                        {t("myOrders")}
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        render={<Link href="/account?tab=saved" />}
                      >
                        <HeartIcon aria-hidden="true" />
                        <span className="flex-1">{t("savedItems")}</span>
                        {wishlist.length > 0 && (
                          <Badge variant="secondary" className="tabular-nums">
                            {wishlist.length}
                          </Badge>
                        )}
                      </DropdownMenuItem>
                      <DropdownMenuItem render={<Link href="/track-order" />}>
                        <TruckIcon aria-hidden="true" />
                        {t("trackOrder")}
                      </DropdownMenuItem>
                    </DropdownMenuGroup>
                    <DropdownMenuSeparator />
                    <DropdownMenuGroup>
                      <DropdownMenuItem
                        onClick={() => {
                          feedback("toggle")
                          signOut()
                          toast(tAuth("signedOut"))
                        }}
                      >
                        <LogOutIcon aria-hidden="true" />
                        {t("signOut")}
                      </DropdownMenuItem>
                    </DropdownMenuGroup>
                  </>
                ) : (
                  <>
                    <DropdownMenuGroup>
                      <DropdownMenuLabel>{t("account")}</DropdownMenuLabel>
                      <DropdownMenuItem
                        onClick={() => {
                          feedback("open")
                          openAuthModal()
                        }}
                      >
                        <UserIcon aria-hidden="true" />
                        {t("signIn")}
                      </DropdownMenuItem>
                      <DropdownMenuItem render={<Link href="/track-order" />}>
                        <TruckIcon aria-hidden="true" />
                        {t("trackOrder")}
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        render={<Link href="/account?tab=saved" />}
                      >
                        <HeartIcon aria-hidden="true" />
                        <span className="flex-1">{t("savedItems")}</span>
                        {wishlist.length > 0 && (
                          <Badge variant="secondary" className="tabular-nums">
                            {wishlist.length}
                          </Badge>
                        )}
                      </DropdownMenuItem>
                    </DropdownMenuGroup>
                  </>
                )}
              </DropdownMenuContent>
            </DropdownMenu>

            <Button
              type="button"
              variant="outline"
              size={itemCount > 0 ? "sm" : "icon-sm"}
              className="sm:hidden"
              aria-label={
                itemCount > 0 ? `${t("cart")} (${itemCount})` : t("cart")
              }
              onClick={() => {
                feedback("open")
                setDrawerOpen(true)
              }}
            >
              <ShoppingBagIcon
                data-icon={itemCount > 0 ? "inline-start" : undefined}
                aria-hidden="true"
              />
              {itemCount > 0 && (
                <Badge variant="default" className="tabular-nums">
                  <RollingNumber value={itemCount} duration={240} />
                </Badge>
              )}
            </Button>

            <Button
              type="button"
              variant="outline"
              size="default"
              className="hidden sm:inline-flex"
              aria-label={
                itemCount > 0 ? `${t("cart")} (${itemCount})` : t("cart")
              }
              onClick={() => {
                feedback("open")
                setDrawerOpen(true)
              }}
            >
              <ShoppingBagIcon data-icon="inline-start" aria-hidden="true" />
              <span>{t("cart")}</span>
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

            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <Tooltip>
                <TooltipTrigger
                  render={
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
                    />
                  }
                >
                  <TextAlignEndIcon
                    className="rtl:scale-x-[-1]"
                    aria-hidden="true"
                  />
                </TooltipTrigger>
                <TooltipContent side="bottom">{t("menu")}</TooltipContent>
              </Tooltip>
              <SheetContent side={isRtl ? "left" : "right"}>
                <SheetHeader className="border-b border-border/60 pe-14">
                  <SheetTitle translate="no">
                    {locale === "ur" ? SITE_CONFIG.nameUr : SITE_CONFIG.name}
                  </SheetTitle>
                </SheetHeader>
                <nav
                  aria-label="Mobile navigation"
                  className="flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto px-4 py-4"
                >
                  {isAuthenticated && user ? (
                    <div className="mb-2 flex items-center justify-between gap-2 rounded-2xl border border-border bg-muted/40 p-3">
                      <Link
                        href="/account"
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex min-w-0 flex-1 items-center gap-2.5"
                      >
                        <Avatar size="default">
                          {user.avatar && (
                            <AvatarImage
                              src={user.avatar}
                              alt={user.fullName}
                            />
                          )}
                          <AvatarFallback>
                            {getUserInitials(user.fullName)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex min-w-0 flex-col">
                          <span className="truncate text-sm font-semibold text-foreground">
                            {user.fullName}
                          </span>
                          <span
                            dir="ltr"
                            className="truncate text-xs text-muted-foreground"
                          >
                            {user.phone || user.email}
                          </span>
                        </div>
                      </Link>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-xs"
                        aria-label={t("signOut")}
                        onClick={() => {
                          feedback("toggle")
                          signOut()
                          toast(tAuth("signedOut"))
                        }}
                      >
                        <LogOutIcon aria-hidden="true" />
                      </Button>
                    </div>
                  ) : (
                    <div className="mb-2 flex items-center gap-2">
                      <Button
                        type="button"
                        size="sm"
                        fit="full"
                        onClick={() => {
                          setMobileMenuOpen(false)
                          openAuthModal()
                        }}
                      >
                        <UserIcon data-icon="inline-start" aria-hidden="true" />
                        {t("signIn")}
                      </Button>
                    </div>
                  )}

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
                          "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
                          active && "bg-muted text-foreground"
                        )}
                      >
                        <Icon className="size-4 shrink-0" aria-hidden="true" />
                        <span>{item.label}</span>
                      </Link>
                    )
                  })}

                  <Separator className="my-3" />

                  <div className="flex flex-col gap-2 px-1">
                    <span className="text-xs font-medium text-muted-foreground">
                      {locale === "ur" ? "کیٹیگریز" : "Shop Categories"}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {CATEGORIES.map((cat) => (
                        <Button
                          key={cat.slug}
                          variant="outline"
                          size="xs"
                          render={<Link href={`/shop/${cat.slug}`} />}
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {getLocalized(cat.name, locale)}
                        </Button>
                      ))}
                    </div>
                  </div>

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

                  <div className="flex flex-col gap-2 pb-2">
                    <Button
                      fit="full"
                      render={<Link href="/consultation" />}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <CalendarIcon
                        data-icon="inline-start"
                        aria-hidden="true"
                      />
                      {t("consultation")}
                    </Button>
                    <Button
                      variant="outline"
                      fit="full"
                      render={
                        <a
                          href={whatsAppHref}
                          target="_blank"
                          rel="noopener noreferrer"
                        />
                      }
                    >
                      <WhatsAppIcon data-icon="inline-start" />
                      {tCommon("whatsappUs")}
                    </Button>
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <CommandSearch open={searchOpen} onOpenChange={setSearchOpen} />
      <CartDrawer />
      <AuthDialog />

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
            href="/account"
            className={cn(
              "relative flex flex-col items-center justify-center gap-1 py-1 text-xs font-medium text-foreground/70 transition-colors",
              pathname.startsWith("/account") && "font-semibold text-foreground"
            )}
          >
            <span className="relative">
              <UserIcon className="size-5 text-foreground" aria-hidden="true" />
              {isAuthenticated && (
                <span
                  className="absolute -end-0.5 -top-0.5 size-2 rounded-full bg-foreground ring-2 ring-background"
                  aria-hidden="true"
                />
              )}
            </span>
            <span>{t("account")}</span>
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
