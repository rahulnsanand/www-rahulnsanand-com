import "./projects-showcase.module.css"
import Link from "next/link"
import { GithubLogo, GlobeHemisphereWest } from "@phosphor-icons/react/dist/ssr"
import { FooterAccentText } from "@/components/layout/site-footer-accent"
import { HighlightedProjectsCarousel } from "@/components/projects/highlighted-projects-carousel"
import { projectsPageCopy, type GithubProject, type HighlightProject } from "@/lib/projects"

type ProjectsShowcaseProps = {
  highlightedProjects: HighlightProject[]
  otherProjects: GithubProject[]
}

export function ProjectsShowcase({
  highlightedProjects,
  otherProjects,
}: ProjectsShowcaseProps) {
  return (
    <section className="projects-page" aria-label="Projects">
      <FooterAccentText text={projectsPageCopy.footerAccent} />
      <h1 className="projects-section-sr-title">{projectsPageCopy.meta.title}</h1>

      <section className="projects-section" aria-labelledby="projects-highlight-heading">
        <div className="projects-section-head">
          <h2 id="projects-highlight-heading" className="projects-section-sr-title">
            {projectsPageCopy.highlightedHeading}
          </h2>
          <p className="projects-section-copy projects-section-copy--kicker u-font-heading">
            {projectsPageCopy.highlightedKicker}
          </p>
        </div>

        <HighlightedProjectsCarousel projects={highlightedProjects} />
      </section>

      <section className="projects-section" aria-labelledby="projects-other-heading">
        <div className="projects-section-head">
          <h2 id="projects-other-heading" className="projects-section-sr-title">
            {projectsPageCopy.otherHeading}
          </h2>
          <p className="projects-section-copy projects-section-copy--kicker u-font-heading">
            {projectsPageCopy.otherKicker}
          </p>
        </div>

        {otherProjects.length === 0 ? (
          <p className="projects-empty-state">{projectsPageCopy.emptyState}</p>
        ) : (
          <ol className="projects-grid" aria-label="Other GitHub repositories">
            {otherProjects.map((project) => (
              <li key={project.id} className="projects-grid-item">
                <article className="project-card u-theme-fade-target u-frosted-surface u-frosted-surface--hoverable">
                  <Link
                    href={project.cardClickUrl}
                    className="project-card-overlay-link u-focus-ring-target"
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={`Open ${project.displayTitle} on ${project.cardClickTarget === "website" ? "website" : "GitHub"}`}
                  />

                  <div className="project-card-main">
                    <h3 className="project-card-title">{project.displayTitle}</h3>
                    <p className="project-card-description">
                      {project.description ?? projectsPageCopy.fallbackDescription}
                    </p>
                  </div>

                  <div className="project-card-links">
                    <Link
                      href={project.htmlUrl}
                      className={`project-card-link project-card-link--icon project-card-link--github u-theme-fade-target u-focus-ring-target${
                        project.cardClickTarget === "github"
                          ? " project-card-link--active-target"
                          : ""
                      }`}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={`Open ${project.displayTitle} on GitHub`}
                      title="GitHub"
                    >
                      <GithubLogo size={15} weight="duotone" aria-hidden="true" />
                    </Link>
                    {project.homepage ? (
                      <Link
                        href={project.homepage}
                        className={`project-card-link project-card-link--icon project-card-link--website u-theme-fade-target u-focus-ring-target${
                          project.cardClickTarget === "website"
                            ? " project-card-link--active-target"
                            : ""
                        }`}
                        target="_blank"
                        rel="noreferrer noopener"
                        aria-label={`Open ${project.displayTitle} website`}
                        title="Website"
                      >
                        <GlobeHemisphereWest
                          size={15}
                          weight="duotone"
                          aria-hidden="true"
                        />
                      </Link>
                    ) : null}
                  </div>
                </article>
              </li>
            ))}
          </ol>
        )}
      </section>
    </section>
  )
}
