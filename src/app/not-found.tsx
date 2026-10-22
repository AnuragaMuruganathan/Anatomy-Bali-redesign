import FitText from "@/components/motion/FitText";
import BookButton from "@/components/ui/BookButton";

export default function NotFound() {
  return (
    <section className="gutter flex min-h-[80svh] flex-col justify-end gap-8 pt-28 pb-10">
      <h1 className="sr-only">Page not found</h1>
      <FitText animate="load">404</FitText>
      <div className="flex flex-col gap-5 border-t border-ink pt-5 md:flex-row md:items-center md:justify-between">
        <p className="text-[14px] font-bold tracking-[0.12em]">Wrong turn. The studio is this way.</p>
        <BookButton href="/" label="Back home" variant="ink" />
      </div>
    </section>
  );
}
