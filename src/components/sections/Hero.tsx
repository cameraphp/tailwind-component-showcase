import { Button } from "@/components/ui/button"

export function Hero() {
    return (
        <section className="py-20 md:py-32 bg-background text-center px-4">
            <div className="container mx-auto max-w-4xl space-y-6">
                <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight lg:text-7xl bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent pb-2">
                    Build Stunning Interfaces <br className="hidden md:inline" /> with Ease.
                </h1>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                    A comprehensive component showcase demonstrating the power of React, Tailwind CSS, and Radix UI. Accessible, responsive, and beautiful.
                </p>
                <div className="flex gap-4 justify-center pt-4">
                    <Button size="lg" className="rounded-full px-8 text-lg">Explore Components</Button>
                    <Button size="lg" variant="outline" className="rounded-full px-8 text-lg">View on GitHub</Button>
                </div>
            </div>
        </section>
    )
}
