import {mergeProps, useRender} from '@base-ui/react';
import { cva, type VariantProps } from "class-variance-authority";
import { twMerge} from 'tailwind-merge';

const buttonVariants = cva(
  "inline-flex justify-center items-center cursor-pointer focus-visibility: ring-foreground focus-visibility:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none text-foreground/90 rounded-xs font-primary active:scale-99 hover:translate-y-[-2px] active:translate-y-0 transition-all duration-300 shadow-drop border-transparent border-1 rounded-[3px] [&>svg]:mt-[2px] [&>svg]:size-3 [&:has(svg)]:gap-2.5 active:[&>svg]:rotate-45 [&>svg]:transition-all [&>svg]:duration-500",
  {
    variants: {
      variant: {
        default: "hover:bg-primary/80 active:bg-primary/50 focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-primary/50",
        outline: "border-1 border-foreground hover:text-foreground/80 hover:border-foreground/80 active:text-foreground/50 active:border-foreground/50",
        ghost: " hover:bg-muted/10  active:bg-muted/20",
        warning: "bg-warning/50 hover:bg-warning/90 active:bg-warning/80",
        destructive: "bg-destructive/50 text-foreground hover:bg-destructive/90 active:bg-destructive/80",
        link: "text-foreground underline-offset-4 hover:underline",
        muted: "pointer-events-none text-muted [&_path]:stroke-muted",
      },
      size: {
        default: "gap-3 px-[24px] py-[8px]",
        xs: "h-6 gap-1 rounded-[min(var(--radius-md),10px)] px-2 text-xs in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-7 gap-1 rounded-[min(var(--radius-md),12px)] px-2.5 text-[0.8rem] in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-9 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-3 has-data-[icon=inline-start]:pl-3",
        icon: "size-8",
        "icon-xs": "size-6 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-lg [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-7 rounded-[min(var(--radius-md),12px)] in-data-[slot=button-group]:rounded-lg",
        "icon-lg": "size-11",
        "icon-circle": "rounded-full size-9 px-[12px] py-[8px]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)
interface ButtonProps 
extends useRender.ComponentProps<"button">,
VariantProps<typeof buttonVariants>{}

export default function Button(props: ButtonProps) {
  const mergedProps = mergeProps(props, {
    className:twMerge(
    buttonVariants({
      variant: props.variant, 
      size: props.size
    }),
      props.className,
    ),
  })
  const element = useRender({
    defaultTagName: 'button', 
    render: props.render, 
    props: mergedProps,
  });
  return (
    element
  )
}

