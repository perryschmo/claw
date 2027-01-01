import { InquiryForm } from "@/components/inquiry-form";
import { SiteShell } from "@/components/site-shell";
import { FORM_COPY, type FormKind } from "@/lib/forms";

export function FormPage({ kind }: { kind: FormKind }) {
  const copy = FORM_COPY[kind];

  return (
    <SiteShell>
      <section className="mx-auto grid max-w-[720px] gap-6 px-6 py-10">
        <div>
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">{copy.title}</h1>
          <p className="mt-4 text-lg">{copy.intro}</p>
        </div>
        <div className="rounded-[18px] border-2 border-blue bg-cream p-6 md:p-8">
          <InquiryForm kind={kind} />
        </div>
      </section>
    </SiteShell>
  );
}
