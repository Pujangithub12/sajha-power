import DisclosureLayout from "@/components/DisclosureLayout";
import { getManifestSafe } from "@/lib/appwrite";

export const dynamic = "force-dynamic";

export default async function AnnualFinancialStatementsPage() {
  const files = await getManifestSafe("annual-financial-statements");

  return (
    <DisclosureLayout
      category="annual-financial-statements"
      title="Annual Financial Statements"
      subtitle="Audited annual financial statements and reports published in line with regulatory disclosure requirements."
      files={files}
    />
  );
}
