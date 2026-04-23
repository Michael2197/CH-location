import type { Metadata } from "next";

import { WorkspaceRoutePage } from "@/components/pages/WorkspaceRoutePage";
import { getWorkspacePageConfig, workspacePageConfigs } from "@/lib/workspace-pages";
import { notFound } from "next/navigation";

type WorkspacePageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  return workspacePageConfigs.map((config) => ({
    slug: config.slug,
  }));
}

export async function generateMetadata({ params }: WorkspacePageProps): Promise<Metadata> {
  const { slug } = await params;
  const config = getWorkspacePageConfig(slug);

  if (!config) {
    return {};
  }

  return {
    title: config.seoTitle,
    description: config.description,
  };
}

export default async function WorkspacePage({ params }: WorkspacePageProps) {
  const { slug } = await params;
  const config = getWorkspacePageConfig(slug);

  if (!config) {
    notFound();
  }

  return <WorkspaceRoutePage slug={slug} />;
}
