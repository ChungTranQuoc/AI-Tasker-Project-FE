import { Card, CardContent } from "@/components/ui/card";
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
    <section className="w-full bg-muted-section/70 px-4 py-16 sm:px-6 lg:px-8 xl:px-10 2xl:px-12">
      <SectionHeader title="Frequently Asked Questions" />
      <div className="mx-auto grid max-w-4xl gap-4">
        {items.map((item) => (
          <Card key={item.question}>
            <CardContent className="p-6">
              <h3 className="font-bold text-foreground">{item.question}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                {item.answer}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

export default FAQSection;

