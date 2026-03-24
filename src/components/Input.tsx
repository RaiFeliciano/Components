import { cva, type VariantProps } from "class-variance-authority";
import { twMerge } from "tailwind-merge";
import { mergeProps, useRender } from "@base-ui/react";

const inputVariants = cva( " bg-background px-5 py-2 w-full outline-0 shadow-reverse rounded-xs placeholder:text-primary",{
  variants:{
    variant:{
      default: "",
      withIcon: "pl-10"
    },
    inputWidth:{
      default: "w-full",     
      half: "w-1/2",         
      third: "w-1/3",        
      twoThird: "w-2/3",     
      quarter: "w-1/4",      
    }
  },
  defaultVariants:{
    variant: "default",
    inputWidth: "default"
  }
})

interface inputProps 
extends useRender.ComponentProps<'input'>,
VariantProps <typeof inputVariants> {}

export default function Input(props:inputProps) {
  const {className, variant, inputWidth, ...rest} = props
  const mergedProps = mergeProps(rest, {
    className: twMerge(inputVariants({ variant, inputWidth}), className)})
  
    const element = useRender({
      defaultTagName:"input",
      render: props.render,
      props: mergedProps
    })

  return element;
}