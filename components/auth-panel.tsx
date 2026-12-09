"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import {
  ArrowLeftIcon,
  MailIcon,
  ShieldCheckIcon,
  SmartphoneIcon,
  SparklesIcon,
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
    password: z
      .string()
      .min(
        6,
        locale === "ur"
          ? "پاس ورڈ کم از کم 6 حروف کا ہونا چاہیے"
          : "Password must be at least 6 characters"
      ),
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

  const [tab, setTab] = React.useState<"phone" | "email">(
    options?.defaultTab ?? "phone"
  )
  const [otpStep, setOtpStep] = React.useState(false)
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
      password: "",
    },
  })

  React.useEffect(() => {
    if (resendTimer <= 0) return
    const id = window.setTimeout(() => setResendTimer((s) => s - 1), 1000)
    return () => window.clearTimeout(id)
  }, [resendTimer])

  const activePhoneValue = phoneForm.getValues("phone")
  const formattedPhone = formatPakistaniPhone(activePhoneValue)

  const handleSendOtp = async () => {
    setSubmitting(true)
    feedback("tick")
    await new Promise((r) => setTimeout(r, 300))
    setSubmitting(false)
    setOtpStep(true)
    setOtpCode("")
    setResendTimer(30)
  }

  const completePhoneVerify = React.useCallback(
    async (code: string) => {
      if (code.length < 6) return
      setSubmitting(true)
      await new Promise((r) => setTimeout(r, 300))
      const values = phoneForm.getValues()
      const profile = signInWithPhone({
        phone: values.phone,
        fullName: values.fullName || undefined,
      })
      setSubmitting(false)
      feedback("pop")
      toast.success(t("welcomeBack", { name: profile.fullName }))
      onSignedIn?.(profile)
    },
    [phoneForm, signInWithPhone, feedback, t, onSignedIn]
  )

  const handleEmailSubmit = async (values: EmailValues) => {
    setSubmitting(true)
    await new Promise((r) => setTimeout(r, 300))
    const profile = signInWithEmail({
      email: values.email,
      fullName: options?.defaultName || undefined,
    })
    setSubmitting(false)
    feedback("pop")
    toast.success(t("welcomeBack", { name: profile.fullName }))
    onSignedIn?.(profile)
  }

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

      <Tabs
        value={tab}
        onValueChange={(next) => {
          if (!next) return
          feedback("tick")
          setTab(next as "phone" | "email")
          setOtpStep(false)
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
          {!otpStep ? (
            <form
              onSubmit={phoneForm.handleSubmit(handleSendOtp)}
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
                  <FieldLabel htmlFor="auth-name">{t("nameLabel")}</FieldLabel>
                  <Input
                    id="auth-name"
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
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault()
                void completePhoneVerify(otpCode)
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
                    setOtpStep(false)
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
                  <p className="text-muted-foreground">{t("otpSentTo")}</p>
                  <span
                    dir="ltr"
                    className="w-fit font-mono text-base font-semibold tabular-nums text-foreground"
                  >
                    {formattedPhone}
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
                      void completePhoneVerify(val)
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
                  {resendTimer > 0
                    ? t("resendIn", { seconds: resendTimer })
                    : t("resendCode")}
                </Button>
              </div>
            </form>
          )}
        </TabsContent>

        <TabsContent value="email" className="pt-4">
          <form
            onSubmit={emailForm.handleSubmit(handleEmailSubmit)}
            noValidate
            className="flex flex-col gap-4"
          >
            <FieldGroup>
              <Field data-invalid={!!emailErrors.email}>
                <FieldLabel htmlFor="auth-email">{t("emailLabel")}</FieldLabel>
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

              <Field data-invalid={!!emailErrors.password}>
                <FieldLabel htmlFor="auth-password">
                  {t("passwordLabel")}
                </FieldLabel>
                <Input
                  id="auth-password"
                  type="password"
                  autoComplete="current-password"
                  aria-invalid={!!emailErrors.password}
                  placeholder={t("passwordPlaceholder")}
                  {...emailForm.register("password")}
                />
                <FieldError errors={[emailErrors.password]} />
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
              {t("continueEmail")}
            </Button>
          </form>
        </TabsContent>
      </Tabs>

      <div className="flex items-center gap-3">
        <Separator className="flex-1" />
        <span className="text-xs text-muted-foreground">{t("orDivider")}</span>
        <Separator className="flex-1" />
      </div>

      <Button
        type="button"
        variant="secondary"
        size="lg"
        fit="full"
        onClick={handleDemoLogin}
      >
        <SparklesIcon data-icon="inline-start" aria-hidden="true" />
        {t("demoLogin")}
      </Button>

      <p className="text-center text-xs leading-relaxed text-muted-foreground">
        {t("prototypeNote")}
      </p>
    </div>
  )
}
