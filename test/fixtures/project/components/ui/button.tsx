import { cn } from "@/lib/utils"

export function Button({
	className,
	size = "default",
	...props
}: React.ComponentProps<"button"> & { size?: "default" | "sm" | "lg" }) {
	return (
		<button
			data-slot="button"
			className={cn(
				"inline-flex items-center justify-center rounded-lg bg-primary px-2.5 text-sm font-medium text-primary-foreground",
				size === "sm" && "h-7 px-2",
				size === "lg" && "h-9 px-4",
				className,
			)}
			{...props}
		/>
	)
}
