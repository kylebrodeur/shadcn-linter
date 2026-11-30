import { cn } from "@/lib/utils"

export function Card({ className, ...props }: React.ComponentProps<"div">) {
	return <div data-slot="card" className={cn("rounded-lg border bg-background p-6", className)} {...props} />
}

export function CardTitle({ className, ...props }: React.ComponentProps<"h3">) {
	return <h3 data-slot="card-title" className={cn("text-base font-semibold", className)} {...props} />
}

export function CardContent({ className, ...props }: React.ComponentProps<"div">) {
	return <div data-slot="card-content" className={cn("px-6", className)} {...props} />
}
