/*
 * Layout A reference: app shell + panel + card grid, as on DesignBookmark.
 * Copy this file to start a directory / catalogue page.
 */
import { CardGrid, FilterTabs, Panel, Shell, SidebarNav, type Resource } from "@/design-system/blocks";
import { DirectoryToolbar } from "./toolbar";

const items: Resource[] = Array.from({ length: 12 }, (_, i) => ({
  title: ["Brand identity", "Marketing site", "Type specimen", "Mobile app", "Pitch deck", "Motion reel"][i % 6] + ` ${Math.floor(i / 6) + 1}`,
  description: "One line that says what it is and why it matters.",
  href: "#",
  tag: i % 3 === 0 ? "New" : undefined,
}));

export default function DirectoryPage() {
  return (
    <Shell
      sidebar={
        <SidebarNav
          brand="Studio"
          groups={[
            { title: "Browse", links: [{ label: "All", href: "#", active: true }, { label: "Bookmarks", href: "#" }] },
            { title: "Categories", links: [{ label: "Design", href: "#" }, { label: "Motion", href: "#" }, { label: "Development", href: "#" }] },
          ]}
        />
      }
    >
      <Panel>
        <h1 className="ds-h3 mb-1">Design inspiration</h1>
        <p className="ds-small mb-5">Sidebar 220, panel padding 20, grid gap 12 / 24, columns follow the panel width.</p>
        <DirectoryToolbar />
        <FilterTabs
          activeHref="#all"
          items={[
            { label: "All", href: "#all" },
            { label: "Tools", href: "#tools" },
            { label: "Icons", href: "#icons" },
            { label: "Typography", href: "#type" },
          ]}
        />
        <CardGrid items={items} />
      </Panel>
    </Shell>
  );
}
