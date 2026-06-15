import PageHeader from "@/components/PageHeader";
import ActionsChecklist from "@/components/ActionsChecklist";

export default function ActionsPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Recommendations"
        title="Recommended actions"
        sub="Based on today's high-risk conditions"
      />
      <ActionsChecklist />
    </div>
  );
}
