export default function Footer() {
    return(
        <footer className="border-t py-6">
            <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
                <span>© {new Date().getFullYear()} Eventory. All rights reserved.</span>
                <div className="flex gap-4">
                    <button className="hover:text-foreground">Privacy</button>
                    <button className="hover:text-foreground">Terms</button>
                    <button className="hover:text-foreground">Contact</button>
                </div>
            </div>
        </footer>
    );
}