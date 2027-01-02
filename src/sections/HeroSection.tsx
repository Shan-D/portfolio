import { useRef, useState } from "react";
import { ArrowRight, Download } from "lucide-react";
import { useGSAP } from "../animations/gsap-config";
import { setupHeroAnimations } from "../animations/hero-animations";
import { smoothScrollToSection } from "../animations/smooth-scroll";
import { profileData } from "../data/profile";
import { Container } from "../components/layout/Container";
import { HeroSceneCanvas } from "../components/three/HeroSceneCanvas";

const roleSegments = profileData.descriptor.split(" | ");

const CV_PATH = profileData.cvUrl ?? "/cv/Shanaka-Dilsara-CV.pdf";
const CV_FILENAME = "Shanaka-Dilsara-CV.pdf";

function DotNetIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      className="h-4 w-4 shrink-0"
      aria-hidden="true"
    >
      <rect
        x="1.5"
        y="2.5"
        width="13"
        height="11"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M5 10.5V5.5L8.2 10.5V5.5M10.5 6.5V9.5M9.5 8H11.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TypeScriptIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      className="h-4 w-4 shrink-0"
      aria-hidden="true"
    >
      <rect
        x="1.75"
        y="1.75"
        width="12.5"
        height="12.5"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M4.5 7.25H8M6.25 7.25V11.5M9.5 11.1C9.85 11.4 10.35 11.55 10.85 11.5C11.45 11.45 11.8 11.1 11.8 10.6C11.8 9.65 9.6 9.85 9.6 8.75C9.6 8.2 10.05 7.75 10.75 7.75C11.2 7.75 11.55 7.88 11.8 8.1"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ReactIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      className="h-4 w-4 shrink-0"
      aria-hidden="true"
    >
      <circle cx="8" cy="8" r="1.25" fill="currentColor" />
      <ellipse
        cx="8"
        cy="8"
        rx="6.2"
        ry="2.4"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      <ellipse
        cx="8"
        cy="8"
        rx="6.2"
        ry="2.4"
        transform="rotate(60 8 8)"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      <ellipse
        cx="8"
        cy="8"
        rx="6.2"
        ry="2.4"
        transform="rotate(120 8 8)"
        stroke="currentColor"
        strokeWidth="1.25"
      />
    </svg>
  );
}

function PythonFastApiIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      className="h-4 w-4 shrink-0"
      aria-hidden="true"
    >
      <path
        d="M8.75 1.75L4.25 8.5H8L7.25 14.25L11.75 7.5H8L8.75 1.75Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PostgresIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      className="h-4 w-4 shrink-0"
      aria-hidden="true"
    >
      <ellipse
        cx="8"
        cy="4"
        rx="5"
        ry="2"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <path
        d="M3 4V8C3 9.1 5.24 10 8 10C10.76 10 13 9.1 13 8V4"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <path
        d="M3 8V12C3 13.1 5.24 14 8 14C10.76 14 13 13.1 13 12V8"
        stroke="currentColor"
        strokeWidth="1.35"
      />
    </svg>
  );
}

const coreStackStrip = [
  { label: "C# / .NET 10", Icon: DotNetIcon },
  { label: "TypeScript", Icon: TypeScriptIcon },
  { label: "React 19", Icon: ReactIcon },
  { label: "Python / FastAPI", Icon: PythonFastApiIcon },
  { label: "PostgreSQL", Icon: PostgresIcon },
] as const;

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [cvNote, setCvNote] = useState<string | null>(null);

  useGSAP(
    () => {
      if (!sectionRef.current) return;
      return setupHeroAnimations(sectionRef.current);
    },
    { scope: sectionRef }
  );

  const handleCvClick = async (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    try {
      const response = await fetch(CV_PATH, { method: "HEAD" });
      const contentType = response.headers.get("content-type")?.toLowerCase() ?? "";
      if (response.ok && contentType.includes("pdf")) {
        const tempLink = document.createElement("a");
        tempLink.href = CV_PATH;
        tempLink.download = CV_FILENAME;
        document.body.appendChild(tempLink);
        tempLink.click();
        tempLink.remove();
        setCvNote(null);
        return;
      }
    } catch {
      // Fall through to graceful contact fallback
    }

    setCvNote("CV PDF is available on request — reach out below.");
    smoothScrollToSection("contact");
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative overflow-hidden border-b border-[rgba(220,228,238,0.09)] hero-atmosphere"
    >
      <Container className="py-20 sm:py-24">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div
              data-hero-descriptor
              className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-2.5"
            >
              <span className="inline-flex items-center gap-2 rounded-md border border-[rgba(220,228,238,0.14)] bg-[#131316]/90 px-3 py-1 font-mono text-xs text-[#DCE4EE]">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[#DCE4EE]"
                />
                <span>{profileData.name}</span>
              </span>
              <p className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#8E9BAE]">
                {roleSegments.map((role) => (
                  <span
                    key={role}
                    className="inline-flex items-center rounded-md border border-[rgba(220,228,238,0.09)] bg-[#0C0C0E] px-2.5 py-1"
                  >
                    {role}
                  </span>
                ))}
              </p>
            </div>

            <h1 className="font-display text-[clamp(2.4rem,5.4vw,4.65rem)] font-bold leading-[1.04] tracking-[-0.03em] text-[#F2F4F8]">
              <span data-hero-headline-line className="block">
                <span data-decode-hero>I Build Things </span>
              </span>
              <span data-hero-headline-line className="block text-[#F2F4F8]">
                <span data-decode-hero>That </span>
                <span data-decode-hero className="text-[#DCE4EE]">
                  Matter.
                </span>
              </span>
            </h1>

            <p
              data-hero-supporting
              className="mt-5 max-w-[54ch] text-base leading-relaxed text-[#A4ACB8] sm:mt-6 sm:text-lg md:text-xl"
            >
              {profileData.heroSupportingText}
            </p>

            <div
              data-hero-actions
              className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5"
            >
              <a
                href="#projects"
                data-cursor="magnetic"
                className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#DCE4EE] px-6 py-3 text-sm font-semibold text-[#050506] transition-colors duration-200 hover:bg-[#EFF4FA] hover:text-[#050506] sm:w-auto"
              >
                <span>View Projects</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href={CV_PATH}
                download={CV_FILENAME}
                onClick={handleCvClick}
                data-cursor="magnetic"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-[rgba(220,228,238,0.22)] bg-[#131316]/70 px-6 py-3 text-sm font-medium text-[#DCE4EE] transition-colors duration-200 hover:border-[#DCE4EE]/50 hover:bg-[#1A1A1F] hover:text-[#EFF4FA] sm:w-auto"
              >
                <Download className="h-4 w-4 text-[#DCE4EE]" aria-hidden="true" />
                <span>Download CV</span>
              </a>
            </div>

            {cvNote ? (
              <p
                role="status"
                aria-live="polite"
                className="mt-3 font-mono text-xs text-[#8E9BAE]"
              >
                {cvNote}
              </p>
            ) : null}

            <div
              data-hero-supporting
              aria-label="Core technology stack"
              className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-[rgba(220,228,238,0.09)] pt-5"
            >
              {coreStackStrip.map(({ label, Icon }) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-[#8E9BAE] transition-colors duration-200 hover:text-[#DCE4EE]"
                >
                  <Icon />
                  <span>{label}</span>
                </span>
              ))}

              <span
                aria-hidden="true"
                className="hidden h-4 w-px bg-[rgba(220,228,238,0.14)] sm:inline-block"
              />

              <a
                href="#skills"
                data-cursor="link"
                className="inline-flex min-h-[36px] items-center rounded-md px-1.5 font-mono text-xs font-medium text-[#DCE4EE] transition-colors duration-200 hover:text-[#EFF4FA]"
              >
                + More
              </a>
            </div>
          </div>

          <div data-hero-visual className="lg:col-span-5">
            <HeroSceneCanvas />
          </div>
        </div>
      </Container>
    </section>
  );
}
