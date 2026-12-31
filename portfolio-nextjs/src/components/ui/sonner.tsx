"use client"

import { Toaster as Sonner, ToasterProps } from "sonner"

const Toaster = ({ ...props }: ToasterProps) => (
  <Sonner
    theme="light"
    className="toaster group"
    style={
      {
        "--normal-bg": "var(--paper)",
        "--normal-text": "var(--ink)",
        "--normal-border": "var(--wash)",
        "--border-radius": "0",
        fontFamily: "var(--text)",
      } as React.CSSProperties
    }
    {...props}
  />
)

export { Toaster }
