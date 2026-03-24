import { useRender, mergeProps } from '@base-ui/react'
import { cva, type VariantProps } from 'class-variance-authority'
import { twMerge } from 'tailwind-merge' // <-- add tailwind-merge

// ----------------------
// 1️⃣ Table Variants (for striped, bordered, etc.)
// ----------------------
const tableVariants = cva("w-full border-collapse text-foreground m-0 shadow-drop rounded-[3px]", {
  variants: {
    variant: {
      default: "",
      bordered: "border border-primary/10",
    },
  },
  defaultVariants: {
    variant: "default",
  },
})

// ----------------------
// 2️⃣ Table Component
// ----------------------
interface TableProps
  extends useRender.ComponentProps<"table">,
    VariantProps<typeof tableVariants> {}

export function Table(props: TableProps) {
  const { variant, className, ...rest } = props

  const mergedProps = mergeProps(rest, {
    className: twMerge(tableVariants({ variant }), className),
  })

  return useRender({
    defaultTagName: "table",
    render: props.render,
    props: mergedProps,
  })
}

// ----------------------
// 3️⃣ TableHeader Component
// ----------------------
export function Header(props: useRender.ComponentProps<"thead">) {
  const { className, ...rest } = props

  const mergedProps = mergeProps(rest, {
    className: twMerge("", className),
  })

  return useRender({
    defaultTagName: "thead",
    render: props.render,
    props: mergedProps,
  })
}

// ----------------------
// 4️⃣ TableBody Component
// ----------------------
export function Body(props: useRender.ComponentProps<"tbody">) {
  const { className, ...rest } = props

  const mergedProps = mergeProps(rest, {
    className: twMerge("divide-y ", className),
  })

  return useRender({
    defaultTagName: "tbody",
    render: props.render,
    props: mergedProps,
  })
}

// ----------------------
// 5️⃣ TableRow Component
// ----------------------
export function Row(props: useRender.ComponentProps<"tr">) {
  const { className, ...rest } = props

  const mergedProps = mergeProps(rest, {
    className: twMerge("hover:bg-muted/10 border-b-foreground/10", className),
  })

  return useRender({
    defaultTagName: "tr",
    render: props.render,
    props: mergedProps,
  })
}

// ----------------------
// 6️⃣ TableCell Component
// ----------------------
export function Cell(props: useRender.ComponentProps<"td">) {
  const { className, ...rest } = props

  const mergedProps = mergeProps(rest, {
    className: twMerge("px-4 py-2 text-left text-foreground", className),
  })

  return useRender({
    defaultTagName: "td",
    render: props.render,
    props: mergedProps,
  })
}

// ----------------------
// 7️⃣ TableHeadCell Component
// ----------------------
export function HeadCell(props: useRender.ComponentProps<"th">) {
  const { className, ...rest } = props

  const mergedProps = mergeProps(rest, {
    className: twMerge("px-4 py-2 text-left font-semibold text-foreground border-b-1", className),
  })

  return useRender({
    defaultTagName: "th",
    render: props.render,
    props: mergedProps,
  })
}

/** Table, TableHeader, TableHeadCell, TableCell, TableRow, TableBody*/