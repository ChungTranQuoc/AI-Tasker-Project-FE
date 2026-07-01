import { Card, CardContent } from "@/components/ui/card";
import SectionHeader from "@/components/public/common/SectionHeader";

type ComparisonTableProps = {
  rows: string[];
};

function ComparisonTable({ rows }: ComparisonTableProps) {
  return (
    <section className="w-full bg-muted-section/70 px-4 py-16 sm:px-6 lg:px-8 xl:px-10 2xl:px-12">
      <SectionHeader title="Clear workflow for both sides" />
      <Card>
        <CardContent className="overflow-x-auto p-0">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="border-b bg-muted/50">
              <tr>
                <th className="p-4 font-bold">Focus</th>
                <th className="p-4 font-bold">For clients</th>
                <th className="p-4 font-bold">For experts</th>
                <th className="p-4 font-bold">Platform role</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row} className="border-b last:border-b-0">
                  <td className="p-4 font-medium text-foreground">{row}</td>
                  <td className="p-4 text-muted-foreground">Easy to understand</td>
                  <td className="p-4 text-muted-foreground">Easy to evaluate</td>
                  <td className="p-4 text-muted-foreground">Structured and transparent</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </section>
  );
}

export default ComparisonTable;
