import { Button } from '@/components/ui/button';

export default function App() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto flex max-w-3xl flex-col items-start gap-8 px-6 py-24">
        <span className="rounded-full border border-border bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
          webdiy-template-spa starter
        </span>
        <h1 className="text-4xl font-semibold tracking-tight">
          A blank canvas for frontend-only apps.
        </h1>
        <p className="max-w-prose text-lg text-muted-foreground">
          This template ships React, Tailwind 4, Radix Primitives, cva, motion, and react-router-dom
          on Cloudflare Workers Static Assets. Tell WebDIY what to build — it will pick a Design
          Register and replace these placeholder tokens before writing components.
        </p>
        <div className="flex gap-3">
          <Button>Start building</Button>
          <Button variant="outline">View the README</Button>
        </div>
      </div>
    </main>
  );
}
