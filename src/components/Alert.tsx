import { useRender, mergeProps } from '@base-ui/react'
import { cva, type VariantProps } from 'class-variance-authority'

// ----------------------
// 1️⃣ Variants for Alert
// ----------------------
const alertVariants = cva(
  "relative grid w-1/2 h-fit grid-cols-[0_1fr] items-center gap-y-1 rounded-lg border-1 border-transparent px-4 py-3 text-sm shadow-drop" +
    "has-[>svg]:grid-cols-[1fr_1fr] has-[>svg]:gap-x-7 [&>svg]:size-5 [&>svg]:translate-y-0.5 [&>svg]:text-primary",
  {
    variants: {
      variant: {
        default: "bg-background text-foreground shadow-drop",
        destructive:
          "bg-destructive/10 text-destructive/80 *:data-[slot=alert-description]:text-destructive/50 [&>svg]:stroke-destructive shadow-drop",
        success: "bg-success/20 text-success *:data-[slot=alert-description]:text-success/50 [&>svg]:stroke-success shadow-drop ",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

// ----------------------
// 2️⃣ Alert Component
// ----------------------
interface AlertProps
  extends useRender.ComponentProps<"div">,
    VariantProps<typeof alertVariants> {}

export function Alert(props: AlertProps) {
  const {variant, ...rest } = props

  const mergedProps = mergeProps(rest, {
    className: alertVariants({ variant }),
  })

  const element = useRender({
    defaultTagName: "div",
    render: props.render,
    props: mergedProps,
  })

  return element
}

// ----------------------
// 3️⃣ AlertTitle Subcomponent
// ----------------------
export function AlertTitle(props: useRender.ComponentProps<"h1">) {
  const mergedProps = mergeProps(props, {
    className:
      "col-start-2 font-medium tracking-tight line-clamp-1 min-h-4",
    "data-slot": "alert-title",
  })

  const element = useRender({
    defaultTagName: "h1",
    render: props.render,
    props: mergedProps,
  })

  return element
}

// ----------------------
// 4️⃣ AlertDescription Subcomponent

export function AlertDescription(props: useRender.ComponentProps<"p">) {
  const mergedProps = mergeProps(props, {
    className:
      "col-start-2 grid gap-1 text-sm text-gray-500 [&_p]:leading-relaxed",
    "data-slot": "alert-description",
  })

  const element = useRender({
    defaultTagName: "p",
    render: props.render,
    props: mergedProps,
  })

  return element
}