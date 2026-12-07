import DisclosureLayout from "@/components/DisclosureLayout";
import { getManifestSafe } from "@/lib/appwrite";

export const dynamic = "force-dynamic";

export default async function QuarterlyFinancialStatementsPage() {
  const files = await getManifestSafe("quarterly-financial-statements");

  return (
    <DisclosureLayout
      category="quarterly-financial-statements"
      title="Quarterly Financial Statements"
      subtitle="Unaudited quarterly financial statements published each fiscal quarter."
      files={files}
    />
  );
}
