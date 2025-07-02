import ContactPopup from "./contact-popup";
import { Button } from "./ui/button";

export default function CallToAction() {
    return (
        <section className="mt-22 mb-5">
            <div className="rounded-xl border border-border bg-card grid gap-2 py-8 px-8">
                <h1 className="text-xl font-bold text-center">Let’s build something great together</h1>
                <p className="text-sm text-foreground/80 text-center">Whether you’re looking to collaborate on a project, need a developer for your team, or just want to chat about ideas — I’d love to hear from you. Let’s connect and see what we can create!</p>
                <ContactPopup><Button className="text-primary-foreground mt-5">Connect With Me</Button></ContactPopup>
            </div>
        </section>
    )
}