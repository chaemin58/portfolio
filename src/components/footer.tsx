import { ArrowUp } from "lucide-react";

export function Footer() {
  return <footer className="wrap flex items-center justify-between">
    <span lang="en">© {new Date().getFullYear()} Chaemin</span>
    <a href="#main" className="text-link" lang="en">Back to top <ArrowUp size={16}/></a>
  </footer>;
}
