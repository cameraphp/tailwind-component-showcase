import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { useState } from "react"
import { Bell, Check, Loader2, Send, Trash } from "lucide-react"

export function ComponentShowcase() {
    const [loading, setLoading] = useState(false)

    const simulateLoad = () => {
        setLoading(true)
        setTimeout(() => setLoading(false), 2000)
    }

    return (
        <section className="py-16 px-4 max-w-7xl mx-auto space-y-16">

            {/* Buttons */}
            <div className="space-y-6">
                <h2 className="text-3xl font-bold tracking-tight border-b pb-2">Buttons</h2>
                <div className="flex flex-wrap gap-4 items-center">
                    <Button>Default</Button>
                    <Button variant="secondary">Secondary</Button>
                    <Button variant="destructive">Destructive</Button>
                    <Button variant="outline">Outline</Button>
                    <Button variant="ghost">Ghost</Button>
                    <Button variant="link">Link</Button>
                </div>
                <div className="flex flex-wrap gap-4 items-center">
                    <Button size="sm">Small</Button>
                    <Button size="lg">Large</Button>
                    <Button size="icon"><Bell className="h-4 w-4" /></Button>
                    <Button className="rounded-full">Rounded</Button>
                </div>
                <div className="flex flex-wrap gap-4 items-center">
                    <Button disabled>Disabled</Button>
                    <Button disabled><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Please wait</Button>
                    <Button onClick={simulateLoad} disabled={loading}>
                        {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}
                        {loading ? "Sending..." : "Send Message"}
                    </Button>
                </div>
            </div>

            {/* Cards */}
            <div className="space-y-6">
                <h2 className="text-3xl font-bold tracking-tight border-b pb-2">Cards</h2>
                <div className="grid md:grid-cols-3 gap-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Notification</CardTitle>
                            <CardDescription>You have 3 unread messages.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="flex items-center space-x-4 rounded-md border p-4">
                                <Bell />
                                <div className="flex-1 space-y-1">
                                    <p className="text-sm font-medium leading-none">Push Notifications</p>
                                    <p className="text-sm text-muted-foreground">Send notifications to device.</p>
                                </div>
                            </div>
                        </CardContent>
                        <CardFooter>
                            <Button className="w-full">Mark all as read</Button>
                        </CardFooter>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Create Account</CardTitle>
                            <CardDescription>Enter your email below to create your account</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid gap-2">
                                <Label htmlFor="email">Email</Label>
                                <Input id="email" type="email" placeholder="m@example.com" />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="password">Password</Label>
                                <Input id="password" type="password" />
                            </div>
                        </CardContent>
                        <CardFooter>
                            <Button className="w-full">Create account</Button>
                        </CardFooter>
                    </Card>

                    <Card className="border-destructive/50 bg-destructive/10">
                        <CardHeader>
                            <CardTitle className="text-destructive">Danger Zone</CardTitle>
                            <CardDescription>Irreversible actions.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm">Deleting this project cannot be undone. Please be certain.</p>
                        </CardContent>
                        <CardFooter>
                            <Button variant="destructive" className="w-full">
                                <Trash className="mr-2 h-4 w-4" /> Delete Project
                            </Button>
                        </CardFooter>
                    </Card>
                </div>
            </div>

            {/* Modals */}
            <div className="space-y-6">
                <h2 className="text-3xl font-bold tracking-tight border-b pb-2">Modals / Dialogs</h2>
                <div className="flex items-center gap-4">
                    <Dialog>
                        <DialogTrigger asChild>
                            <Button variant="outline">Open Profile Dialog</Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[425px]">
                            <DialogHeader>
                                <DialogTitle>Edit profile</DialogTitle>
                                <DialogDescription>
                                    Make changes to your profile here. Click save when you're done.
                                </DialogDescription>
                            </DialogHeader>
                            <div className="grid gap-4 py-4">
                                <div className="grid grid-cols-4 items-center gap-4">
                                    <Label htmlFor="name" className="text-right">
                                        Name
                                    </Label>
                                    <Input id="name" value="Pedro Duarte" className="col-span-3" />
                                </div>
                                <div className="grid grid-cols-4 items-center gap-4">
                                    <Label htmlFor="username" className="text-right">
                                        Username
                                    </Label>
                                    <Input id="username" value="@peduarte" className="col-span-3" />
                                </div>
                            </div>
                            <DialogFooter>
                                <Button type="submit">Save changes</Button>
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>

                    <Dialog>
                        <DialogTrigger asChild>
                            <Button variant="secondary">View Terms</Button>
                        </DialogTrigger>
                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>Terms of Service</DialogTitle>
                            </DialogHeader>
                            <div className="p-4 bg-muted rounded-md h-[200px] overflow-y-auto text-sm">
                                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                                <br />
                                <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
                                <br />
                                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                            </div>
                            <DialogFooter>
                                <DialogTrigger asChild>
                                    <Button className="w-full"><Check className="mr-2 h-4 w-4" /> I Accept</Button>
                                </DialogTrigger>
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>
                </div>
            </div>
        </section>
    )
}
