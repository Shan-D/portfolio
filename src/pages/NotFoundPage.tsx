import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router";
import { profileData } from "../data/profile";
import { applyDocumentMeta } from "../lib/seo";
import { SkipLink } from "../components/layout/SkipLink";
import { Navbar } from "../components/layout/Navbar";
import { Footer } from "../components/layout/Footer";
import { Container } from "../components/layout/Container";

export function NotFoundPage() {
  useEffect(() => {
    applyDocumentMeta(
      `Page Not Found — ${profileData.name}`,
      "The requested portfolio path does not exist. Return to the portfolio homepage or browse the selected projects.",
      { robots: "noindex" }
    );
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[#07080C] text-[#F2F4F8]">
      <SkipLink />
      <Navbar />
      <main id="main-content" tabIndex={-1} className="flex flex-1 items-center py-20">
        <Container>
          <div className="mx-auto max-w-xl rounded-2xl border border-[rgba(242,244,248,0.12)] bg-[#151924] p-8">
            <p className="font-mono text-xs text-[#7AA7FF]">404 // ROUTE NOT FOUND</p>
            <h1 className="mt-3 font-display text-3xl font-bold text-[#F2F4F8]">
              Page not found
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[#A0A8B8]">
              The requested path does not exist. Return to the portfolio homepage or
              browse the selected projects.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#F2F4F8] px-5 py-2.5 text-sm font-semibold text-[#07080C] transition-colors hover:bg-[#4F8BFF]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Return Home</span>
              </Link>
              <Link
                to="/projects/aats"
                className="inline-flex min-h-[44px] items-center rounded-xl border border-[rgba(242,244,248,0.16)] bg-[#0E1118] px-5 py-2.5 text-sm font-medium text-[#F2F4F8] hover:border-[#4F8BFF]/50"
              >
                AATS Case Study
              </Link>
            </div>
          </div>
        </Container>
      </main>
      <Footer />
    </div>
  );
}
