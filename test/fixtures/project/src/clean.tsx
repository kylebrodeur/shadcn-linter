import { Button } from "@/components/ui/button"
import { Card, CardContent, CardTitle } from "@/components/ui/card"

// Fluid, rem-first, on-token. Nothing here should be reported by remFirst.
export function Clean() {
	return (
		<Card className="mt-4">
			<div className="w-full max-w-2xl p-4" />
			<div className="bg-primary text-primary-foreground" />
			<Button className="w-full mt-4" size="lg">
				Save
			</Button>
			<CardTitle className="text-lg">Title</CardTitle>
			<CardContent className="p-6">Body</CardContent>
		</Card>
	)
}
