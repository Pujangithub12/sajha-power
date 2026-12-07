import DisclosureLayout from "@/components/DisclosureLayout";
import { getManifestSafe } from "@/lib/appwrite";

export const dynamic = "force-dynamic";

export default async function NewsAndNoticePage() {
  const files = await getManifestSafe("news-and-notice");

  return (
    <DisclosureLayout
      category="news-and-notice"
      title="News & Notice"
      subtitle="Official announcements, regulatory notices, and company updates for shareholders and the public."
      files={files}
    />
  );
}
