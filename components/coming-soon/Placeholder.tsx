import ButtonLink from "@/components/ui/ButtonLink";

export default function Placeholder({ title, message }: { title: string; message: string }) {
  return (
    <section>
      <div className="container-page flex min-h-[60vh] flex-col items-start justify-center py-24">
        <h1 className="enter text-4xl font-extrabold tracking-tight md:text-6xl">{title}</h1>
        <p className="enter mt-5 max-w-xl text-lg text-navy/75 [--i:1]">{message}</p>
        <div className="enter mt-9 [--i:2]">
          <ButtonLink href="/">Back to home</ButtonLink>
        </div>
      </div>
    </section>
  );
}
