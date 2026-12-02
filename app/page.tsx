import CraftSection from "@/components/CraftSection";
import EmailLink from "@/components/EmailLink";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-white">
      <header className="px-4 md:px-6 pt-16 md:pt-20 pb-10 md:pb-12">
        <h1 className="text-4xl md:text-5xl font-semibold tracking-tighter font-sans">
          Francisco Garcia
        </h1>

        <p className="mt-4 max-w-md md:max-w-xl text-base md:text-lg leading-relaxed text-zinc-500">
          iOS engineer crafting interfaces that feel alive. Below is a collection of
          concepts, experiments, and shipped work. Get in touch via <EmailLink /> or{" "}
          <a
            href="https://www.linkedin.com/in/francisco-jdgarcia"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-white underline decoration-white/0 underline-offset-4 transition hover:decoration-white"
          >
            LinkedIn
          </a>
          .
        </p>
      </header>

      <CraftSection />
    </main>
  );
}
