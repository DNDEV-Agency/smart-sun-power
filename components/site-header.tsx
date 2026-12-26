"use client"

import { RollingNumber } from "@kitlangton/rolling-number/react"
import { AnimatePresence, motion } from "motion/react"
import {
  ArrowRightIcon,
  BookOpenIcon,
  CalculatorIcon,
  CheckIcon,
  GlobeIcon,
  HeartIcon,
  HomeIcon,
  InfoIcon,
  LogOutIcon,
  MailIcon,
  PackageIcon,
  PhoneIcon,
  SearchIcon,
  ShoppingBagIcon,
  StarIcon,
  StoreIcon,
  TextAlignEndIcon,
  TruckIcon,
  UserIcon,
  Volume2Icon,
  VolumeXIcon,
  WrenchIcon,
} from "lucide-react"
import { useLocale, useTranslations } from "next-intl"
import * as React from "react"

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
import { MaskedValue } from "@/components/masked-value"
import { ProductImage } from "@/components/product-image"
import { useAppSound } from "@/components/sound-provider"
import { buildConsultationWhatsAppMessage } from "@/components/cal-booking-trigger"
import { NavServiceIcon } from "@/components/home/service-illustrations"
import { SiteLogo } from "@/components/site-logo"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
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
import { toast } from "@/components/ui/toast"
import {
  Tooltip,
  TooltipContent,
  TooltipShortcut,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { CATEGORIES, getLocalized } from "@/data/catalog"
import { SERVICES, SOLUTION_SERVICES } from "@/data/services"
import { useFeedback } from "@/hooks/use-feedback"
import { Link, usePathname } from "@/i18n/navigation"
import { isRtlLocale, type AppLocale } from "@/i18n/routing"
import { buildWhatsAppUrl, SITE_CONFIG } from "@/lib/site-config"
import { cn } from "@/lib/utils"

const SOCIAL_LINKS = [
  { href: SITE_CONFIG.socials.facebook, label: "Facebook", Icon: FacebookIcon },
  { href: SITE_CONFIG.socials.x, label: "X", Icon: XTwitterIcon },
  {
    href: SITE_CONFIG.socials.instagram,
    label: "Instagram",
    Icon: InstagramIcon,
  },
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
  const { enabled: soundEnabled, toggleEnabled } = useAppSound()
  const { itemCount, setDrawerOpen } = useCart()
  const { user, isAuthenticated, wishlist, openAuthModal, signOut } = useAuth()
  const feedback = useFeedback("click")

  const [searchOpen, setSearchOpen] = React.useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)

  React.useEffect(() => {
    const openSearch = () => setSearchOpen(true)
    window.addEventListener("smart-sun-power:open-search", openSearch)
    return () => {
      window.removeEventListener("smart-sun-power:open-search", openSearch)
    }
  }, [])

  const directNav = [
    { href: "/calculator", label: t("calculator") },
    { href: "/about", label: t("about") },
    { href: "/blog", label: t("blog") },
    { href: "/contact", label: t("contact") },
  ]

  const drawerNav = [
    { href: "/", label: t("home"), icon: HomeIcon },
    { href: "/services", label: t("services"), icon: WrenchIcon },
    { href: "/shop", label: t("shop"), icon: StoreIcon },
    { href: "/calculator", label: t("calculator"), icon: CalculatorIcon },
    { href: "/reviews", label: t("reviews"), icon: StarIcon },
    { href: "/blog", label: t("blog"), icon: BookOpenIcon },
    { href: "/about", label: t("about"), icon: InfoIcon },
    { href: "/contact", label: t("contact"), icon: PhoneIcon },
    { href: "/track-order", label: t("trackOrder"), icon: TruckIcon },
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
    buildConsultationWhatsAppMessage(locale)
  )
  const isHome = pathname === "/"
  const homeOutlineHover = isHome
    ? "border border-transparent text-current hover:bg-transparent hover:border-current hover:text-current focus:bg-transparent focus:border-current data-open:bg-transparent data-open:border-current data-open:hover:bg-transparent data-open:focus:bg-transparent data-popup-open:bg-transparent data-popup-open:border-current data-popup-open:hover:bg-transparent data-[current]:bg-transparent data-[current]:border-current aria-expanded:bg-transparent aria-expanded:border-current"
    : ""

  return (
    <>
      <div
        className={cn(
          "hidden text-xs md:block",
          isHome
            ? "bg-[var(--solar-header-bg)] text-[var(--solar-ink)]"
            : "border-b bg-muted/35 text-muted-foreground"
        )}
      >
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-5">
            <a
              href={`tel:${SITE_CONFIG.phoneKarachi.replace(/\s+/g, "")}`}
              dir="ltr"
              className={cn(
                "flex items-center gap-1.5 font-medium tabular-nums transition-opacity hover:opacity-75",
                isHome ? "text-current" : "text-foreground"
              )}
            >
              <WhatsAppIcon
                className={cn(
                  "size-3.5",
                  isHome ? "text-[var(--solar-cta)]" : "text-foreground"
                )}
              />
              <span>Khi: {SITE_CONFIG.phoneKarachi}</span>
            </a>
            <a
              href={`tel:${SITE_CONFIG.phoneSales.replace(/\s+/g, "")}`}
              dir="ltr"
              className={cn(
                "flex items-center gap-1.5 font-medium tabular-nums transition-opacity hover:opacity-75",
                isHome ? "text-current" : "text-foreground"
              )}
            >
              <WhatsAppIcon
                className={cn(
                  "size-3.5",
                  isHome ? "text-[var(--solar-cta)]" : "text-foreground"
                )}
              />
              <span>Isl: {SITE_CONFIG.phoneSales}</span>
            </a>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className={cn(
                "hidden items-center gap-1.5 font-medium transition-opacity hover:opacity-75 lg:flex",
                isHome
                  ? "text-current"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <MailIcon className="size-3.5" aria-hidden="true" />
              <span>{SITE_CONFIG.email}</span>
            </a>
          </div>

          <div className="flex items-center gap-3.5">
            <Link
              href="/reviews"
              className={cn(
                "font-medium transition-opacity hover:opacity-75",
                isHome
                  ? "text-current"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {t("reviews")}
            </Link>
            <Separator
              orientation="vertical"
              size="sm"
              className={isHome ? "bg-[var(--solar-ink)]" : undefined}
            />
            {SOCIAL_LINKS.map(({ href, label, Icon }) => (
              <Tooltip key={label}>
                <TooltipTrigger
                  render={
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className={cn(
                        "transition-opacity hover:opacity-70",
                        isHome
                          ? "text-current"
                          : "text-muted-foreground hover:text-foreground"
                      )}
                    />
                  }
                >
                  <Icon className="size-3.5" />
                </TooltipTrigger>
                <TooltipContent side="bottom">{label}</TooltipContent>
              </Tooltip>
            ))}
          </div>
        </div>
      </div>

      <header
        className={cn(
          "sticky top-0 z-40 w-full pt-[env(safe-area-inset-top,0px)]",
          isHome
            ? "ssp-home-header bg-[var(--solar-header-bg)] text-[var(--solar-ink)]"
            : "border-b bg-background"
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-2 px-4 sm:gap-3 sm:px-6 lg:gap-6 lg:px-8">
          <Link
            href="/"
            aria-label={SITE_CONFIG.name}
            className="inline-flex shrink-0 items-center transition-opacity hover:opacity-80"
          >
            <SiteLogo className={cn("h-7 w-auto sm:h-8", isHome && "text-current")} />
          </Link>

          <NavigationMenu
            aria-label="Primary navigation"
            className="hidden lg:flex"
          >
            <NavigationMenuList className="gap-0.5">
              <NavigationMenuItem value="services">
                <NavigationMenuTrigger
                  className={cn(
                    pathname.startsWith("/services") &&
                      !isHome &&
                      "bg-secondary text-secondary-foreground",
                    homeOutlineHover
                  )}
                >
                  {t("services")}
                </NavigationMenuTrigger>
                <NavigationMenuContent className="w-[580px] max-w-[calc(100vw-2rem)] p-4 pb-4">
                  <div className="grid grid-cols-2 gap-1.5">
                    {SERVICES.map((service) => (
                      <NavigationMenuLink
                        key={service.slug}
                        render={<Link href={`/services/${service.slug}`} />}
                        current={pathname === `/services/${service.slug}`}
                        className="group/navitem items-center gap-3 rounded-none p-2"
                      >
                        <NavServiceIcon slug={service.slug} />
                        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                          <span className="flex items-center justify-between gap-1 text-sm font-medium text-foreground">
                            <span className="truncate">
                              {getLocalized(service.shortTitle, locale)}
                            </span>
                            <ArrowRightIcon
                              className="size-3.5 shrink-0 opacity-0 transition-[opacity,transform] duration-150 group-hover/navitem:translate-x-0.5 group-hover/navitem:opacity-75 rtl:rotate-180 rtl:group-hover/navitem:-translate-x-0.5"
                              aria-hidden="true"
                            />
                          </span>
                          <span className="line-clamp-1 text-xs text-muted-foreground">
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
                          ? "تمام سولر سولوشنز اور سروسز"
                          : "All Solutions & Services"}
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
                      render={
                        <a
                          href={whatsAppHref}
                          target="_blank"
                          rel="noopener noreferrer"
                        />
                      }
                    >
                      <WhatsAppIcon
                        data-icon="inline-start"
                        aria-hidden="true"
                      />
                      <span>{t("consultation")}</span>
                    </NavigationMenuLink>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem value="shop">
                <NavigationMenuTrigger
                  className={cn(
                    (pathname.startsWith("/shop") ||
                      pathname.startsWith("/products")) &&
                      !isHome &&
                      "bg-secondary text-secondary-foreground",
                    homeOutlineHover
                  )}
                >
                  {t("shop")}
                </NavigationMenuTrigger>
                <NavigationMenuContent className="w-[560px] max-w-[calc(100vw-2rem)] p-4 pb-4">
                  <div className="grid grid-cols-2 gap-1.5">
                    {CATEGORIES.map((cat, idx) => (
                      <NavigationMenuLink
                        key={cat.slug}
                        render={<Link href={`/shop/${cat.slug}`} />}
                        current={pathname === `/shop/${cat.slug}`}
                        className="group/navitem items-start gap-3 rounded-none p-2.5"
                      >
                        <div className="size-12 shrink-0 overflow-hidden border border-border/60 bg-white">
                          <ProductImage
                            src={cat.image}
                            alt={getLocalized(cat.name, locale)}
                            kind={cat.slug}
                            toneIndex={idx % 3}
                            sizes="48px"
                            className="size-full"
                            imageClassName="p-1"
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
                          : "Browse Full Equipment Shop"}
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
                      render={<Link href="/track-order" />}
                    >
                      <TruckIcon data-icon="inline-start" aria-hidden="true" />
                      <span>{t("trackOrder")}</span>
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
                      className={cn(navigationMenuTriggerStyle(), homeOutlineHover)}
                    >
                      {item.label}
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                )
              })}
            </NavigationMenuList>
          </NavigationMenu>

          <div className="ms-auto flex shrink-0 items-center gap-1.5">
            <Tooltip shortcut="mod+k">
              <TooltipTrigger
                render={
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    data-command-trigger
                    aria-label={t("searchShort")}
                    className={homeOutlineHover}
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
                <span>{locale === "ur" ? "فوری تلاش" : "Quick search"}</span>
                <TooltipShortcut />
              </TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger
                render={
                  <Button
                    type="button"
                    variant="ghost"
                    size={itemCount > 0 ? "sm" : "icon"}
                    className={homeOutlineHover}
                    aria-label={
                      itemCount > 0 ? `${t("cart")} (${itemCount})` : t("cart")
                    }
                    onClick={() => {
                      feedback("open")
                      setDrawerOpen(true)
                    }}
                  />
                }
              >
                <ShoppingBagIcon
                  data-icon={itemCount > 0 ? "inline-start" : undefined}
                  aria-hidden="true"
                />
                <AnimatePresence initial={false}>
                  {itemCount > 0 && (
                    <motion.span
                      key="cart-count"
                      initial={{ opacity: 0, scale: 0.88 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.88 }}
                      transition={{
                        type: "spring",
                        duration: 0.24,
                        bounce: 0.2,
                      }}
                      className="inline-flex"
                    >
                      <Badge variant="default" className="tabular-nums">
                        <RollingNumber value={itemCount} duration={240} />
                      </Badge>
                    </motion.span>
                  )}
                </AnimatePresence>
              </TooltipTrigger>
              <TooltipContent side="bottom">{t("cart")}</TooltipContent>
            </Tooltip>

            <DropdownMenu>
              <Tooltip>
                <TooltipTrigger
                  render={
                    <DropdownMenuTrigger
                      render={
                        isAuthenticated && user ? (
                          <button
                            type="button"
                            className="inline-flex shrink-0 rounded-full outline-none transition-opacity hover:opacity-85 focus-visible:ring-2 focus-visible:ring-ring"
                            aria-label={`${t("account")} (${user.fullName})`}
                          />
                        ) : (
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className={homeOutlineHover}
                            aria-label={t("account")}
                          />
                        )
                      }
                    />
                  }
                >
                  {isAuthenticated && user ? (
                    <Avatar size="default">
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
              <DropdownMenuContent align="end" className="w-60">
                {isAuthenticated && user ? (
                  <DropdownMenuGroup>
                    <DropdownMenuLabel className="flex flex-col gap-0.5">
                      <span className="truncate font-semibold text-foreground">
                        {user.fullName}
                      </span>
                      {(user.phone || user.email) && (
                        <MaskedValue
                          value={user.phone || user.email}
                          className="text-xs font-normal text-muted-foreground"
                        />
                      )}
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
                ) : (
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
                  </DropdownMenuGroup>
                )}

                <DropdownMenuSeparator />

                <DropdownMenuGroup>
                  <DropdownMenuSub>
                    <DropdownMenuSubTrigger>
                      <GlobeIcon aria-hidden="true" />
                      <span className="flex-1">
                        {locale === "ur" ? "زبان" : "Language"}
                      </span>
                    </DropdownMenuSubTrigger>
                    <DropdownMenuSubContent>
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
                    </DropdownMenuSubContent>
                  </DropdownMenuSub>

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

                {isAuthenticated && (
                  <>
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
                )}
              </DropdownMenuContent>
            </DropdownMenu>

            <Button
              size="default"
              render={
                <a
                  href={whatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
              className={cn(
                "ms-1 hidden sm:inline-flex",
                isHome &&
                  "border border-[var(--solar-border)] bg-[var(--solar-cta)] text-[var(--solar-cta-ink)] hover:bg-[var(--solar-cta-hover)]"
              )}
            >
              <WhatsAppIcon data-icon="inline-start" aria-hidden="true" />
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
                          size="icon"
                          className={cn(
                            "lg:hidden",
                            isHome &&
                              "border-current bg-transparent text-current hover:bg-transparent hover:opacity-75"
                          )}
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
                  <SheetTitle className="flex items-center">
                    <SiteLogo className="h-6 w-auto" />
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
                          {(user.phone || user.email) && (
                            <MaskedValue
                              value={user.phone || user.email}
                              className="text-xs text-muted-foreground"
                            />
                          )}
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
                        variant="outline"
                        size="sm"
                        fit="full"
                        onClick={() => {
                          setMobileMenuOpen(false)
                          openAuthModal()
                        }}
                      >
                        <UserIcon
                          data-icon="inline-start"
                          aria-hidden="true"
                        />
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
                      {locale === "ur" ? "سولر سولوشنز" : "Solar Solutions"}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {SOLUTION_SERVICES.map((sol) => (
                        <Button
                          key={sol.slug}
                          variant="outline"
                          size="xs"
                          render={<Link href={`/services/${sol.slug}`} />}
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {getLocalized(sol.shortTitle, locale)}
                        </Button>
                      ))}
                    </div>
                  </div>

                  <Separator className="my-3" />

                  <div className="flex items-center justify-end gap-1 px-1">
                    <Button
                      type="button"
                      variant="ghost"
                      size="xs"
                      onClick={() =>
                        selectLocale(locale === "ur" ? "en" : "ur")
                      }
                    >
                      <GlobeIcon
                        data-icon="inline-start"
                        aria-hidden="true"
                      />
                      {t("switchLanguage")}
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      data-sound="custom"
                      aria-label={
                        soundEnabled ? t("soundOn") : t("soundMuted")
                      }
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
                      render={
                        <a
                          href={whatsAppHref}
                          target="_blank"
                          rel="noopener noreferrer"
                        />
                      }
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <WhatsAppIcon
                        data-icon="inline-start"
                        aria-hidden="true"
                      />
                      {t("consultation")}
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

      <div className="fixed end-4 bottom-[calc(1rem+env(safe-area-inset-bottom,0px))] z-30 md:end-5 md:bottom-5">
        <Button
          variant="default"
          size="icon-xl"
          aria-label={tCommon("whatsappUs")}
          className={cn(
            "shadow-sm md:hidden",
            isHome &&
              "border border-[var(--solar-border)] bg-[var(--solar-cta)] text-[var(--solar-cta-ink)] hover:bg-[var(--solar-cta-hover)]"
          )}
          render={
            <a href={whatsAppHref} target="_blank" rel="noopener noreferrer" />
          }
        >
          <WhatsAppIcon />
        </Button>
        <Button
          variant="default"
          size="lg"
          className={cn(
            "hidden shadow-sm hover:-translate-y-0.5 md:inline-flex",
            isHome &&
              "border border-[var(--solar-border)] bg-[var(--solar-cta)] text-[var(--solar-cta-ink)] hover:bg-[var(--solar-cta-hover)]"
          )}
          render={
            <a href={whatsAppHref} target="_blank" rel="noopener noreferrer" />
          }
        >
          <WhatsAppIcon data-icon="inline-start" />
          {tCommon("whatsappUs")}
        </Button>
      </div>
    </>
  )
}
