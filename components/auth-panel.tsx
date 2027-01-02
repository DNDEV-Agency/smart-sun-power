"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { RollingNumber } from "@kitlangton/rolling-number/react"
import {
  ArrowLeftIcon,
  MailIcon,
  ShieldCheckIcon,
  SmartphoneIcon,
  UserCheckIcon,
} from "lucide-react"
import { useLocale, useTranslations } from "next-intl"
import * as React from "react"
import { useForm } from "react-hook-form"
import { z } from "zod"

import {
  formatPakistaniPhone,
  isValidPakistaniMobile,
  useAuth,
  type AuthModalOptions,
  type UserProfile,
} from "@/components/auth-provider"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp"
import { Separator } from "@/components/ui/separator"
import { Spinner } from "@/components/ui/spinner"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { toast } from "@/components/ui/toast"
import { useStorefront } from "@/components/storefront-provider"
import { useFeedback } from "@/hooks/use-feedback"
import type { AppLocale } from "@/i18n/routing"

function createPhoneSchema(locale: AppLocale) {
  return z.object({
    phone: z
      .string()
      .trim()
      .refine(isValidPakistaniMobile, {
        message:
          locale === "ur"
            ? "درست پاکستانی موبائل نمبر درج کریں (مثلاً 300 1234567)"
            : "Enter a valid 10-digit Pakistani mobile number (3XX XXXXXXX)",
      }),
    fullName: z.string().trim().optional(),
  })
}

function createEmailSchema(locale: AppLocale) {
  return z.object({
    email: z
      .string()
      .trim()
      .email(
        locale === "ur"
          ? "درست ای میل ایڈریس درج کریں"
          : "Enter a valid email address"
      ),
    fullName: z.string().trim().optional(),
  })
}

type PhoneValues = z.infer<ReturnType<typeof createPhoneSchema>>
type EmailValues = z.infer<ReturnType<typeof createEmailSchema>>

export function AuthPanel({
  options,
  onSignedIn,
}: {
  options?: AuthModalOptions | null
  onSignedIn?: (user: UserProfile) => void
}) {
  const t = useTranslations("auth")
  const locale = useLocale() as AppLocale
  const feedback = useFeedback("pop")
  const { signInWithPhone, signInWithEmail, signInDemo } = useAuth()
  const { source, storeConfig } = useStorefront()
  const isLive = source === "erpnext"
  const waEnabled = !isLive || storeConfig.whatsappOtpEnabled

  const [tab, setTab] = React.useState<"phone" | "email">(
    options?.defaultTab ?? (waEnabled ? "phone" : "email")
  )
  const [otpChannel, setOtpChannel] = React.useState<"phone" | "email" | null>(
    null
  )
  const [otpTarget, setOtpTarget] = React.useState("")
  const [otpName, setOtpName] = React.useState("")
  const [otpCode, setOtpCode] = React.useState("")
  const [resendTimer, setResendTimer] = React.useState(0)
  const [submitting, setSubmitting] = React.useState(false)

  const phoneSchema = React.useMemo(() => createPhoneSchema(locale), [locale])
  const emailSchema = React.useMemo(() => createEmailSchema(locale), [locale])

  const phoneForm = useForm<PhoneValues>({
    resolver: zodResolver(phoneSchema),
    mode: "all",
    defaultValues: {
      phone: options?.defaultPhone
        ? options.defaultPhone.replace(/^\+?92\s?/, "").replace(/^0/, "")
        : "",
      fullName: options?.defaultName ?? "",
    },
  })

  const emailForm = useForm<EmailValues>({
    resolver: zodResolver(emailSchema),
    mode: "all",
    defaultValues: {
      email: "",
      fullName: options?.defaultName ?? "",
    },
  })

  React.useEffect(() => {
    if (resendTimer <= 0) return
    const id = window.setTimeout(() => setResendTimer((s) => s - 1), 1000)
    return () => window.clearTimeout(id)
  }, [resendTimer])

  const startOtpFlow = async (
    channel: "phone" | "email",
    target: string,
    fullName?: string
  ) => {
    setSubmitting(true)
    feedback("tick")
    const formattedTarget =
      channel === "phone" ? formatPakistaniPhone(target) : target.trim()

    if (isLive) {
      try {
        const res = await fetch("/api/auth/otp/request", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            channel: channel === "phone" ? "whatsapp" : "email",
            target: formattedTarget,
            fullName: fullName?.trim() || undefined,
          }),
        })
        const data = (await res.json().catch(() => null)) as {
          sent?: boolean
          error?: string
          resendAfterSec?: number
        } | null
        if (!res.ok || !data?.sent) {
          toast.error(
            data?.error === "whatsapp_otp_unavailable"
              ? locale === "ur"
                ? "واٹس ایپ او ٹی پی ابھی دستیاب نہیں، براہ کرم ای میل استعمال کریں"
                : "WhatsApp OTP is not enabled yet. Please use Email sign-in."
              : (data?.error ??
                  (locale === "ur"
                    ? "کوڈ بھیجنے میں مسئلہ آیا، دوبارہ کوشش کریں"
                    : "Could not send verification code."))
          )
          setSubmitting(false)
          return
        }
        setResendTimer(data.resendAfterSec ?? 60)
      } catch {
        toast.error(
          locale === "ur"
            ? "نیٹ ورک مسئلہ، دوبارہ کوشش کریں"
            : "Network error. Please try again."
        )
        setSubmitting(false)
        return
      }
    } else {
      await new Promise((r) => setTimeout(r, 280))
      setResendTimer(30)
    }

    setSubmitting(false)
    setOtpChannel(channel)
    setOtpTarget(formattedTarget)
    setOtpName(fullName?.trim() ?? "")
    setOtpCode("")
  }

  const completeVerify = React.useCallback(
    async (code: string) => {
      if (code.length < 6 || !otpChannel) return
      setSubmitting(true)
      let profile: UserProfile

      if (isLive) {
        try {
          const res = await fetch("/api/auth/otp/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              channel: otpChannel === "phone" ? "whatsapp" : "email",
              target: otpTarget,
              code,
              fullName: otpName || undefined,
            }),
          })
          const data = (await res.json().catch(() => null)) as {
            verified?: boolean
            error?: string
            user?: UserProfile
          } | null
          if (!res.ok || !data?.verified || !data.user) {
            toast.error(
              locale === "ur"
                ? "غلط یا میعاد ختم شدہ کوڈ، دوبارہ کوشش کریں"
                : "Invalid or expired code. Please try again."
            )
            setSubmitting(false)
            return
          }
          profile =
            otpChannel === "phone"
              ? signInWithPhone({
                  phone: data.user.phone || otpTarget,
                  fullName: data.user.fullName,
                  email: data.user.email,
                  city: data.user.city,
                  province: data.user.province,
                })
              : signInWithEmail({
                  email: data.user.email || otpTarget,
                  fullName: data.user.fullName,
                  phone: data.user.phone,
                })
        } catch {
          toast.error(
            locale === "ur"
              ? "نیٹ ورک مسئلہ، دوبارہ کوشش کریں"
              : "Network error. Please try again."
          )
          setSubmitting(false)
          return
        }
      } else {
        await new Promise((r) => setTimeout(r, 280))
        profile =
          otpChannel === "phone"
            ? signInWithPhone({
                phone: otpTarget,
                fullName: otpName || undefined,
              })
            : signInWithEmail({
                email: otpTarget,
                fullName: otpName || undefined,
              })
      }

      setSubmitting(false)
      feedback("pop")
      toast.success(t("welcomeBack", { name: profile.fullName }))
      onSignedIn?.(profile)
    },
    [
      isLive,
      locale,
      otpChannel,
      otpTarget,
      otpName,
      signInWithPhone,
      signInWithEmail,
      feedback,
      t,
      onSignedIn,
    ]
  )

  const handleDemoLogin = () => {
    feedback("pop")
    const profile = signInDemo()
    toast.success(t("welcomeBack", { name: profile.fullName }))
    onSignedIn?.(profile)
  }

  const phoneErrors = phoneForm.formState.errors
  const phoneValid = phoneForm.formState.isValid
  const emailErrors = emailForm.formState.errors
  const emailValid = emailForm.formState.isValid

  return (
    <div className="flex flex-col gap-5">
      {options?.reason && (
        <Alert>
          <ShieldCheckIcon aria-hidden="true" />
          <AlertDescription>{options.reason}</AlertDescription>
        </Alert>
      )}

      {otpChannel ? (
        <form
          onSubmit={(e) => {
            e.preventDefault()
            void completeVerify(otpCode)
          }}
          noValidate
          className="flex flex-col gap-5"
        >
          <div className="flex flex-col gap-2">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="-ms-2 w-fit text-muted-foreground"
              onClick={() => {
                feedback("tick")
                setOtpChannel(null)
                setOtpCode("")
              }}
            >
              <ArrowLeftIcon
                data-icon="inline-start"
                className="rtl:rotate-180"
                aria-hidden="true"
              />
              {t("backToPhone")}
            </Button>

            <div className="flex flex-col gap-0.5 text-sm">
              <p className="text-muted-foreground">
                {otpChannel === "phone" ? t("otpSentPhone") : t("otpSentEmail")}
              </p>
              <span
                dir="ltr"
                className="w-fit font-mono text-base font-semibold tabular-nums text-foreground"
              >
                {otpTarget}
              </span>
            </div>
          </div>

          <Field>
            <div dir="ltr" className="flex justify-center py-1">
              <InputOTP
                maxLength={6}
                pattern="digits"
                value={otpCode}
                onValueChange={setOtpCode}
                onValueCommit={(val) => {
                  void completeVerify(val)
                }}
                aria-label="6-digit verification code"
              >
                <InputOTPGroup>
                  <InputOTPSlot index={0} />
                  <InputOTPSlot index={1} />
                  <InputOTPSlot index={2} />
                </InputOTPGroup>
                <InputOTPSeparator />
                <InputOTPGroup>
                  <InputOTPSlot index={3} />
                  <InputOTPSlot index={4} />
                  <InputOTPSlot index={5} />
                </InputOTPGroup>
              </InputOTP>
            </div>
            <FieldDescription className="text-center text-xs">
              {t("otpDemoHint")}
            </FieldDescription>
          </Field>

          <Button
            type="submit"
            size="lg"
            fit="full"
            disabled={submitting || otpCode.length < 6}
          >
            {submitting && (
              <Spinner data-icon="inline-start" aria-hidden="true" />
            )}
            {t("verifyOtp")}
          </Button>

          <div className="flex justify-center">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              disabled={resendTimer > 0}
              onClick={() => {
                feedback("tick")
                setResendTimer(30)
                toast(
                  locale === "ur"
                    ? "نیا کوڈ بھیج دیا گیا (123456)"
                    : "New verification code sent (123456)"
                )
              }}
            >
              {resendTimer > 0 ? (
                <span className="inline-flex items-baseline gap-1 tabular-nums">
                  {locale === "ur" ? (
                    <>
                      <RollingNumber value={resendTimer} duration={220} />
                      <span>سیکنڈ میں دوبارہ بھیجیں</span>
                    </>
                  ) : (
                    <>
                      <span>Resend in</span>
                      <span dir="ltr" className="inline-flex items-baseline">
                        <RollingNumber value={resendTimer} duration={220} />
                        <span>s</span>
                      </span>
                    </>
                  )}
                </span>
              ) : (
                t("resendCode")
              )}
            </Button>
          </div>
        </form>
      ) : (
        <Tabs
          value={tab}
          onValueChange={(next) => {
            if (!next) return
            feedback("tick")
            setTab(next as "phone" | "email")
          }}
        >
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="phone">
              <SmartphoneIcon data-icon="inline-start" aria-hidden="true" />
              {t("tabPhone")}
            </TabsTrigger>
            <TabsTrigger value="email">
              <MailIcon data-icon="inline-start" aria-hidden="true" />
              {t("tabEmail")}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="phone" className="pt-4">
            <form
              onSubmit={phoneForm.handleSubmit((values) =>
                startOtpFlow("phone", values.phone, values.fullName)
              )}
              noValidate
              className="flex flex-col gap-4"
            >
              <FieldGroup>
                <Field data-invalid={!!phoneErrors.phone}>
                  <FieldLabel htmlFor="auth-phone">
                    {t("phoneLabel")}
                  </FieldLabel>
                  <div dir="ltr">
                    <InputGroup>
                      <InputGroupAddon className="font-mono text-xs font-medium text-foreground">
                        +92
                      </InputGroupAddon>
                      <InputGroupInput
                        id="auth-phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel-national"
                        aria-invalid={!!phoneErrors.phone}
                        placeholder={t("phonePlaceholder")}
                        {...phoneForm.register("phone")}
                      />
                    </InputGroup>
                  </div>
                  <FieldError errors={[phoneErrors.phone]} />
                </Field>

                <Field>
                  <FieldLabel htmlFor="auth-phone-name">
                    {t("nameLabel")}
                  </FieldLabel>
                  <Input
                    id="auth-phone-name"
                    autoComplete="name"
                    placeholder={t("namePlaceholder")}
                    {...phoneForm.register("fullName")}
                  />
                </Field>
              </FieldGroup>

              <Button
                type="submit"
                size="lg"
                fit="full"
                disabled={!phoneValid || submitting}
              >
                {submitting && (
                  <Spinner data-icon="inline-start" aria-hidden="true" />
                )}
                {t("sendOtp")}
              </Button>
            </form>
          </TabsContent>

          <TabsContent value="email" className="pt-4">
            <form
              onSubmit={emailForm.handleSubmit((values) =>
                startOtpFlow("email", values.email, values.fullName)
              )}
              noValidate
              className="flex flex-col gap-4"
            >
              <FieldGroup>
                <Field data-invalid={!!emailErrors.email}>
                  <FieldLabel htmlFor="auth-email">
                    {t("emailLabel")}
                  </FieldLabel>
                  <Input
                    id="auth-email"
                    type="email"
                    dir="ltr"
                    autoComplete="email"
                    aria-invalid={!!emailErrors.email}
                    placeholder={t("emailPlaceholder")}
                    {...emailForm.register("email")}
                  />
                  <FieldError errors={[emailErrors.email]} />
                </Field>

                <Field>
                  <FieldLabel htmlFor="auth-email-name">
                    {t("nameLabel")}
                  </FieldLabel>
                  <Input
                    id="auth-email-name"
                    autoComplete="name"
                    placeholder={t("namePlaceholder")}
                    {...emailForm.register("fullName")}
                  />
                </Field>
              </FieldGroup>

              <Button
                type="submit"
                size="lg"
                fit="full"
                disabled={!emailValid || submitting}
              >
                {submitting && (
                  <Spinner data-icon="inline-start" aria-hidden="true" />
                )}
                {t("sendOtp")}
              </Button>
            </form>
          </TabsContent>
        </Tabs>
      )}

      {!isLive && (
        <>
          <div className="flex items-center gap-3">
            <Separator className="flex-1" />
            <span className="text-xs text-muted-foreground">
              {t("orDivider")}
            </span>
            <Separator className="flex-1" />
          </div>

          <Button
            type="button"
            variant="secondary"
            size="lg"
            fit="full"
            onClick={handleDemoLogin}
          >
            <UserCheckIcon data-icon="inline-start" aria-hidden="true" />
            {t("demoLogin")}
          </Button>
        </>
      )}
    </div>
  )
}
