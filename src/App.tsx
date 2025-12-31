import { ComponentShowcase } from "./components/sections/ComponentShowcase"
import { Hero } from "./components/sections/Hero"
import { Navigation } from "./components/sections/Navigation"

function App() {
    return (
        <div className="min-h-screen bg-background text-foreground font-sans antialiased">
            <Navigation />
            <Hero />
            <ComponentShowcase />

            <footer className="py-6 md:px-8 px-4 border-t">
                <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-muted-foreground text-sm">
                    <p>Built with React, Vite, Tailwind CSS and Radix UI.</p>
                    <p>&copy; 2024 Showcase.</p>
                </div>
            </footer>
        </div>
    )
}

export default App
