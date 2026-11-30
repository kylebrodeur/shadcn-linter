import { Button } from "@/components/ui/button"
import { Card, CardContent, CardTitle } from "@/components/ui/card"

// Every line here is a deliberate policy violation. The tests assert which
// rule reports which line, so keep one violation per element.
export function Violations() {
	return (
		<Card>
			{/* no-arbitrary-values: off-scale spacing, has an on-scale replacement */}
			<div className="p-[13px]" />
			{/* no-arbitrary-values: fixed pixel width, the rem-first target case */}
			<div className="w-[320px]" />
			{/* no-raw-colors: palette hex instead of a theme token */}
			<div className="bg-[#333333]" />
			{/* no-inline-styles */}
			<div style={{ padding: 16 }} />
			{/* no-restyle: Button owns its padding and shape */}
			<Button className="p-4 rounded-full">Save</Button>
			{/* no-restyle contract: CardTitle may size text but not change weight */}
			<CardTitle className="font-black">Title</CardTitle>
			<CardContent className="p-6">Body</CardContent>
		</Card>
	)
}
