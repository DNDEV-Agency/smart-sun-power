"use client"

import * as React from "react"

import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Link, useRouter } from "@/i18n/navigation"

export interface BreadcrumbTrailItem {
  label: string
  href?: string
}

export function ResponsiveBreadcrumb({
  items,
}: {
  items: BreadcrumbTrailItem[]
}) {
  const router = useRouter()

  if (items.length === 0) {
    return null
  }

  const first = items[0]
  const last = items[items.length - 1]
  const middle = items.slice(1, -1)
  const collapseAlways = items.length > 4

  return (
    <Breadcrumb>
      <BreadcrumbList className="flex-nowrap overflow-hidden">
        <BreadcrumbItem className="shrink-0">
          {first.href && items.length > 1 ? (
            <BreadcrumbLink render={<Link href={first.href} />}>
              {first.label}
            </BreadcrumbLink>
          ) : (
            <BreadcrumbPage>{first.label}</BreadcrumbPage>
          )}
        </BreadcrumbItem>

        {middle.length > 0 && (
          <>
            <BreadcrumbSeparator
              className={collapseAlways ? "shrink-0" : "shrink-0 sm:hidden"}
            />
            <BreadcrumbItem
              className={collapseAlways ? "shrink-0" : "shrink-0 sm:hidden"}
            >
              <DropdownMenu>
                <DropdownMenuTrigger
                  aria-label="Toggle breadcrumb path"
                  className="inline-flex size-6 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
                >
                  <BreadcrumbEllipsis className="size-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start">
                  <DropdownMenuGroup>
                    {middle.map((item) => (
                      <DropdownMenuItem
                        key={item.label}
                        onClick={() => {
                          if (item.href) {
                            router.push(item.href)
                          }
                        }}
                      >
                        {item.label}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            </BreadcrumbItem>

            {!collapseAlways &&
              middle.map((item) => (
                <React.Fragment key={item.label}>
                  <BreadcrumbSeparator className="hidden shrink-0 sm:inline-flex" />
                  <BreadcrumbItem className="hidden shrink-0 sm:inline-flex">
                    {item.href ? (
                      <BreadcrumbLink render={<Link href={item.href} />}>
                        {item.label}
                      </BreadcrumbLink>
                    ) : (
                      <span>{item.label}</span>
                    )}
                  </BreadcrumbItem>
                </React.Fragment>
              ))}
          </>
        )}

        {items.length > 1 && (
          <>
            <BreadcrumbSeparator className="shrink-0" />
            <BreadcrumbItem className="min-w-0">
              <BreadcrumbPage className="block truncate">
                {last.label}
              </BreadcrumbPage>
            </BreadcrumbItem>
          </>
        )}
      </BreadcrumbList>
    </Breadcrumb>
  )
}
