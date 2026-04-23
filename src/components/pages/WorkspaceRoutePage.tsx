import { Navbar } from "@/components/navbar/Navbar";
import { FooterSection } from "@/components/sections/FooterSection";
import { getWorkspaceListings } from "@/lib/get-workspace-listings";
import { getWorkspacePageConfig } from "@/lib/workspace-pages";
import { notFound } from "next/navigation";

import { WorkspaceContentPage } from "./WorkspaceContentPage";

export async function WorkspaceRoutePage({ slug }: { slug: string }) {
  const config = getWorkspacePageConfig(slug);

  if (!config) {
    notFound();
  }

  const items = await getWorkspaceListings(config);

  return (
    <div className="min-h-dvh bg-white">
      <Navbar />
      <main>
        <WorkspaceContentPage config={config} items={items} />
        <FooterSection />
      </main>
    </div>
  );
}
