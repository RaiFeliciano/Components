"use client"

import * as React from "react"
import { createPortal } from "react-dom"

interface AlertDialogContextType {
  open: boolean
  setOpen: (open: boolean) => void
}

const AlertDialogContext = React.createContext<AlertDialogContextType | null>(null)

function useAlertDialog() {
  const context = React.useContext(AlertDialogContext)

  if (!context) {
    throw new Error("AlertDialog components must be inside AlertDialog")
  }
  return context
}

export function AlertDialog({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false)

  return (
    <AlertDialogContext.Provider value={{ open, setOpen }}>
      {children}
    </AlertDialogContext.Provider>
  )
}

type ClickableProps = { onClick?: React.MouseEventHandler }

export function AlertDialogTrigger({
  children,
}: {
  children: React.ReactElement<ClickableProps >
}) {
  const { setOpen } = useAlertDialog()

  return React.cloneElement(children, {
    onClick: () => setOpen(true),
  })
}

export function AlertDialogContent({
  children,
}: {
  children: React.ReactNode
}) {
  const { open, setOpen } = useAlertDialog()

  if (!open) return null

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-lg">

      <div
        className="absolute inset-0 bg-black/40"
        onClick={() => setOpen(false)}
      />

      <div className="relative bg-background rounded-lg shadow-drop w-full max-w-sm p-6">
        {children}
      </div>

    </div>,
    document.body
  )
}

export function AlertDialogHeader({
  children,
}: {
  children: React.ReactNode
}) {
  return <div className="space-y-4 text-center divide-y">{children}</div>
}

export function AlertDialogTitle({
  children,
}: {
  children: React.ReactNode
}) {
  return <h2 className="text-lg font-semibold text-foreground">{children}</h2>
}

export function AlertDialogDescription({
  children,
}: {
  children: React.ReactNode
}) {
  return <p className="text-sm text-foreground space-y-4">{children}</p>
}

export function AlertDialogFooter({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex justify-end gap-2 mt-4 ">
      {children}
    </div>
  )
}

export function AlertDialogCancel({
  children,
}: {
  children: React.ReactNode
}) {
  const { setOpen } = useAlertDialog()

  return (
    <div
      onClick={() => setOpen(false)}
    >
      {children}
    </div>
  )
}

export function AlertDialogAction({
  children,
  onClick,
}: {
  children: React.ReactNode
  onClick?: () => void
}) {
  const { setOpen } = useAlertDialog()

  return (
    <div
      onClick={() => {
        onClick?.()
        setOpen(false)
      }}
    >
      {children}
    </div>
  )
}
/**
 AlertDialog, AlertDialogTrigger, AlertContent, AlertHeader, AlertTitle, AlertDialogDescription, AlertFooter, AlertDialogCancel, AlertDialogAction
 */
/** <AlertDialog>
          <AlertDialogTrigger>
            
          </AlertDialogTrigger>
      <AlertDialogContent>
      <AlertDialogHeader>
          <AlertDialogTitle>
            Delete item
          </AlertDialogTitle>

          <AlertDialogDescription>
            This action cannot be undone.
          </AlertDialogDescription>
      </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction>
              Delete
            </AlertDialogAction>
        </AlertDialogFooter>

      </AlertDialogContent>

        </AlertDialog> */