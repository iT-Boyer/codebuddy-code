import { DynamicPageRenderer } from "@/components/dynamic-page-renderer"

interface PageProps {
  params: {
    page: string
  }
}

export default function DynamicPage({ params }: PageProps) {
  return <DynamicPageRenderer pageName={params.page} />
}

export function generateStaticParams() {
  // Return common page names for static generation
  return [{ page: "whatsnew" }, { page: "features" }, { page: "docs" }, { page: "blog" }]
}
