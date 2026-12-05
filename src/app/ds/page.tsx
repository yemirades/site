/*
 * Sample page assembled ONLY from design-system blocks, as an agent would do it
 * from a prompt. Copy this file as the starting point for a new page.
 */
import {
  CallToAction,
  Section,
  FeatureGrid,
  FilterTabs,
  Hero,
  ResourceGrid,
  SiteFooter,
  SiteHeader,
} from "@/design-system/blocks";
import { ControlsDemo } from "./controls-demo";

export default function DsPage() {
  return (
    <>
      <SiteHeader
        brand="Studio"
        links={[
          { label: "Work", href: "#work" },
          { label: "Principles", href: "#principles" },
          { label: "Contact", href: "#contact" },
        ]}
        cta={{ label: "Get in touch", href: "#contact" }}
      />

      <main>
        <Hero
          eyebrow="Design system"
          title="One system. Every site, assembled from blocks."
          lead="Ink on neutral surfaces, hairline strokes, no accent colour and a layered shadow ladder. Describe a page to an agent and it fills in blocks instead of inventing markup."
          actions={[
            { label: "Read DESIGN.md", href: "#principles" },
            { label: "See the blocks", href: "#work" },
          ]}
        />

        <FeatureGrid
          eyebrow="Principles"
          title="Few rules, strictly kept"
          items={[
            { title: "Tokens only", text: "No hex values, pixel sizes or shadows in components. Every value is a variable in tokens.css." },
            { title: "Depth by surface", text: "Eight surface steps and a matching shadow ladder. The higher the step, the nearer the reader: whiter in light, lighter grey in dark." },
            { title: "No accent colour", text: "Ink on neutral surfaces. Roles first: three backgrounds, one ink at three opacities, two strokes. Dark mode swaps the same names." },
          ]}
          tone="raised"
        />

        <ResourceGrid
          eyebrow="Work"
          title="Directory cards"
          lead="Preview, title and one line. The card pattern from DesignBookmark."
          items={[
            { title: "Brand identity", description: "Wordmark, palette and type for a fintech product.", href: "#", tag: "Identity" },
            { title: "Marketing site", description: "Landing page with pricing and a calculator.", href: "#", tag: "Web" },
            { title: "Type specimen", description: "A Kazakh Cyrillic typeface catalogue with live preview.", href: "#" },
            { title: "Mobile app", description: "Onboarding and a checkout flow in four screens.", href: "#", tag: "App" },
            { title: "Pitch deck", description: "Twelve slides, one idea per slide.", href: "#" },
            { title: "Motion reel", description: "Launch video built in code from the same tokens.", href: "#", tag: "Motion" },
          ]}
        >
          <FilterTabs
            activeHref="#all"
            items={[
              { label: "All", href: "#all" },
              { label: "Identity", href: "#identity" },
              { label: "Web", href: "#web" },
              { label: "App", href: "#app" },
              { label: "Motion", href: "#motion" },
            ]}
          />
        </ResourceGrid>

        <Section tone="raised">
          <p className="ds-eyebrow mb-3">Controls</p>
          <h2 className="ds-h2 mb-8">Inspector-style controls</h2>
          <ControlsDemo />
        </Section>

        <CallToAction
          title="Tell the agent what the page is for"
          lead="It picks blocks from the manifest, fills their props and ships."
          actions={[
            { label: "Start a project", href: "#contact" },
            { label: "View on GitHub", href: "#" },
          ]}
        />
      </main>

      <SiteFooter
        brand="Studio"
        note="Built from tokens and blocks."
        columns={[
          { title: "Pages", links: [{ label: "Work", href: "#work" }, { label: "About", href: "#" }] },
          { title: "Elsewhere", links: [{ label: "Instagram", href: "#" }, { label: "Telegram", href: "#" }] },
        ]}
      />
    </>
  );
}
