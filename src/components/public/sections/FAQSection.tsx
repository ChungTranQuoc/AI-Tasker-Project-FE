import { HelpCircle } from "lucide-react";

import SectionHeader from "@/components/public/common/SectionHeader";

type FAQItem = {
  question: string;
  answer: string;
};

type FAQSectionProps = {
  items: FAQItem[];
};

function FAQSection({ items }: FAQSectionProps) {
  return (
    <section className="w-full bg-muted-section/70 px-4 py-16 sm:px-6 lg:px-8 lg:py-20 xl:px-10 2xl:px-12">
      <SectionHeader
        eyebrow="FAQ"
        title="Những câu hỏi khách hàng và chuyên gia thường quan tâm"
      />
      <div className="mx-auto grid max-w-4xl gap-4">
        {items.map((item) => (
          <article
            key={item.question}
            className="rounded-md border border-border bg-card p-6 shadow-sm"
          >
            <div className="flex gap-4">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-md border border-primary/15 bg-primary/10 text-primary">
                <HelpCircle className="size-5" />
              </div>
              <div>
                <h3 className="font-black text-foreground">{item.question}</h3>
                <p className="mt-2 text-sm font-medium leading-6 text-muted-foreground">
                  {item.answer}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default FAQSection;
