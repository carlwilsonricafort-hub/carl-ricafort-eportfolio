import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getBlogPosts, getJSONData } from "@/lib/serverUtils";
import Link from "next/link";
import {
  FileTextIcon,
  GitHubLogoIcon,
  LinkedInLogoIcon,
  GlobeIcon,
} from "@radix-ui/react-icons";
import ServicesSection from "@/components/ui/services";
import Image from "next/image";
import { GoogleDriveIcon } from "@/components/ui/google-drive-icon";
import { RoleTypewriter } from "@/components/ui/roleTypewriter";
import { ScrollReveal } from "@/components/ui/scrollReveal";
import { SkillCategoryIcon, SkillIcon } from "@/components/ui/skill-icons";
import { EmailHoverAction } from "@/components/ui/copy-email-button";
import { isDriveLink } from "@/lib/utils";

function DriveWatchButton({ href }: { href: string }) {
  return (
    <Button
      asChild
      size="sm"
      className="bg-[#1a73e8] text-white transition-colors duration-200 hover:bg-[#1765cc] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a73e8] focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <Link
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        prefetch={false}
        aria-label="Watch video on Google Drive"
      >
        <span className="mr-2 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] bg-white">
          <GoogleDriveIcon className="h-3 w-3" />
        </span>
        Watch Video
      </Link>
    </Button>
  );
}

export default async function Home() {
  const data = await getJSONData();
  const posts = await getBlogPosts();
  const heroLinks = [
    {
      href: "/resume.pdf",
      label: "Resume",
      icon: FileTextIcon,
      prefetch: false,
      external: true,
    },
    {
      href: data.contactInfo.github,
      label: "GitHub",
      icon: GitHubLogoIcon,
      prefetch: false,
      external: true,
    },
    {
      href: data.contactInfo.linkedin,
      label: "LinkedIn",
      icon: LinkedInLogoIcon,
      prefetch: false,
      external: true,
    },
  ];
  const skillGroups = [
    { name: "Frontend", items: data.skills.frontend },
    { name: "Backend", items: data.skills.backend },
    { name: "Databases", items: data.skills.databases },
    { name: "Tools", items: data.skills.tools },
    { name: "IT Support", items: data.skills.itSupport ?? [] },
  ].filter((group) => group.items.length > 0);

  return (
    <main>
      {/* Banner Section */}
      <section
        id="home"
        className="container max-w-5xl mx-auto scroll-mt-20 py-12 md:py-16 lg:py-20"
      >
        <div className="flex flex-col lg:flex-row items-center justify-center gap-12">
          <div className="hero-avatar-enter w-1/2 mx-auto lg:w-1/3">
            <div className="hero-portrait mx-auto w-fit max-w-full rounded-full transition-transform duration-300 ease-out motion-reduce:transition-none motion-reduce:transform-none [mask-image:linear-gradient(to_bottom,black_85%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_85%,transparent_100%)]">
              <Image
                src="/assets/profile.png"
                width={280}
                height={280}
                sizes="(max-width: 1024px) 50vw, 280px"
                priority
                alt="Carl Wilson U. Ricafort"
                className="mx-auto aspect-square overflow-hidden object-cover object-center rounded-full"
              />
            </div>
            <RoleTypewriter />
          </div>
          <div className="w-full lg:w-2/3 space-y-4">
            <div className="hero-enter hero-delay-100 space-y-2">
              <h1 className="text-4xl font-bold tracking-tighter md:whitespace-nowrap md:text-5xl">
                Carl Wilson U. Ricafort
              </h1>
            </div>
            <div className="hero-enter hero-delay-200 max-w-[600px] space-y-4 lg:text-lg text-gray-500 dark:text-gray-400">
              <p>
                Code gets a feature running, but structured testing is what
                makes people trust it.
              </p>
              <p>
                Building clean web apps takes speed; catching edge cases takes
                discipline. I bring both to the table.
              </p>
            </div>
            <div className="hero-enter hero-delay-300 flex flex-wrap items-center gap-6">
              {heroLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    prefetch={item.prefetch}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    className="group inline-flex items-center gap-2 rounded-sm text-base font-medium text-muted-foreground transition-colors duration-200 hover-brighten focus-visible:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 focus-visible:ring-offset-4 focus-visible:ring-offset-background dark:focus-visible:ring-zinc-500"
                  >
                    <Icon className="link-icon-lift h-5 w-5" />
                    <span className="link-underline">{item.label}</span>
                  </Link>
                );
              })}
              {data.contactInfo.email && (
                <EmailHoverAction email={data.contactInfo.email} variant="hero" />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      {data.about && (
        <section
          id="about"
          className="container max-w-5xl mx-auto scroll-mt-20 py-12 md:py-16 lg:py-20"
        >
          <ScrollReveal>
            <div className="rounded-xl border border-zinc-200 bg-zinc-50/70 p-6 sm:p-8 md:p-10 dark:border-zinc-800 dark:bg-zinc-900/60">
              <div className="space-y-3">
                {data.about.label && (
                  <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
                    {data.about.label}
                  </p>
                )}
                {data.about.heading && (
                  <h2 className="font-bold text-3xl md:text-5xl tracking-tight text-foreground">
                    {data.about.heading}
                  </h2>
                )}
              </div>
              {data.about.paragraphs?.length > 0 && (
                <div className="mt-6 space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300 md:text-lg">
                  {data.about.paragraphs.map((paragraph, index) => (
                    <p key={`${index}-${paragraph}`}>{paragraph}</p>
                  ))}
                </div>
              )}
            </div>
          </ScrollReveal>
        </section>
      )}

      {/* Projects Section */}
      <section
        id="projects"
        className="container max-w-5xl mx-auto scroll-mt-20 py-12 md:py-16 lg:py-20"
      >
        <ScrollReveal>
          <h2 className="font-bold text-3xl md:text-5xl mb-12">Projects</h2>
        <div className="grid grid-cols-1 gap-4 lg:gap-6">
          {data.projects.map((project) => (
            <Card key={project.title} className="flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-400 hover:bg-zinc-50 dark:hover:border-zinc-600 dark:hover:bg-zinc-900 lg:flex-row motion-reduce:transform-none">
              {project.video ? (
                <div className="w-full lg:w-1/3 p-2 flex items-center">
                  <video
                    src={project.video}
                    poster={project.video_poster ?? project.cover}
                    controls
                    playsInline
                    preload="metadata"
                    className="w-full rounded-md bg-black object-cover"
                  >
                    Your browser does not support the video tag.
                  </video>
                </div>
              ) : project.cover && (
                <div className="w-full lg:w-1/3 p-2 flex items-center">
                  <Image
                    src={project.cover}
                    alt={`${project.title} cover`}
                    height={200}
                    width={300}
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="rounded-md object-cover"
                  />
                </div>
              )}

              <div className="w-full lg:w-2/3">
                <CardHeader>
                  <CardTitle>{project.title}</CardTitle>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} variant="secondary">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription>{project.description}</CardDescription>
                </CardContent>
                <CardFooter>
                  <div className="flex flex-wrap gap-3">
                    {project.live_url && isDriveLink(project.live_url) && (
                      <DriveWatchButton href={project.live_url} />
                    )}
                    {project.live_url && !isDriveLink(project.live_url) && (
                      <Button asChild size="sm" className="transition-colors duration-200">
                        <Link
                          href={project.live_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          prefetch={false}
                        >
                          <GlobeIcon className="h-3 w-3 mr-2" />
                          Live Demo
                        </Link>
                      </Button>
                    )}
                    {project.code_repo_url && (
                      <Button
                        asChild
                        size="sm"
                        variant="outline"
                        className="transition-colors duration-200 hover:border-zinc-400 dark:hover:border-zinc-600"
                      >
                        <Link
                          href={project.code_repo_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          prefetch={false}
                        >
                          <GitHubLogoIcon className="h-3 w-3 mr-2" />
                          Open Repository
                        </Link>
                      </Button>
                    )}
                    {project.video_link && (
                      <DriveWatchButton href={project.video_link} />
                    )}
                  </div>
                </CardFooter>
              </div>
            </Card>
          ))}
        </div>
        </ScrollReveal>
      </section>

      {/* Services Section */}
      {data.services && data.services.length > 0 && (
        <ServicesSection
          services={data.services}
          email={data.contactInfo.email}
        />
      )}

      {/* Skills Section */}
      {skillGroups.length > 0 && (
        <section
          id="skills"
          className="container max-w-5xl mx-auto scroll-mt-20 py-12 md:py-16 lg:py-20"
        >
          <ScrollReveal>
            <h2 className="font-bold text-3xl md:text-5xl mb-12">Skills</h2>
            <div className="grid gap-6 md:grid-cols-2">
              {skillGroups.map((group, index) => {
                const isLastOdd =
                  skillGroups.length % 2 === 1 &&
                  index === skillGroups.length - 1;
                return (
                  <div
                    key={group.name}
                    className={`space-y-4 rounded-xl border border-zinc-200 bg-white p-6 transition-all duration-200 hover:border-zinc-400 hover:bg-zinc-50 hover:-translate-y-0.5 dark:border-zinc-800 dark:bg-zinc-900/60 dark:hover:border-zinc-600 dark:hover:bg-zinc-900 motion-reduce:transform-none ${
                      isLastOdd ? "md:col-span-2" : ""
                    }`}
                  >
                    <h3 className="flex items-center gap-2.5 text-xl font-medium">
                      <SkillCategoryIcon name={group.name} />
                      <span>{group.name}</span>
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {group.items.map((skill) => (
                        <Badge
                          key={skill}
                          variant="secondary"
                          className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium"
                        >
                          <SkillIcon name={skill} />
                          <span>{skill}</span>
                        </Badge>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </ScrollReveal>
        </section>
      )}

      {/* Experience Section */}
      <section
        id="experience"
        className="container max-w-5xl mx-auto scroll-mt-20 py-12 md:py-16 lg:py-20"
      >
        <ScrollReveal>
          <h2 className="font-bold text-3xl md:text-5xl mb-12">
            Certifications
          </h2>
        <div className="relative pl-6 after:absolute after:inset-y-0 after:left-0 after:w-px after:bg-gray-500/20 dark:after:bg-gray-400/20 grid gap-10">
          {data.workExperience.map((exp) => (
            <div key={exp.id} className="relative grid gap-1 rounded-xl border border-zinc-200 bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-400 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900/60 dark:hover:border-zinc-600 dark:hover:bg-zinc-900 motion-reduce:transform-none">
              <div className="aspect-square w-3 bg-gray-900 rounded-full absolute left-0 translate-x-[-29.5px] z-10 top-2 dark:bg-gray-50" />

              <h3 className="text-xl font-medium">
                {exp.role} @
                {exp.companyWebsite ? (
                  <Link
                    href={exp.companyWebsite}
                    target="_blank"
                    rel="noopener noreferrer"
                    prefetch={false}
                    className="ml-2 text-primary"
                  >
                    {exp.company}
                  </Link>
                ) : (
                  <span className="ml-2">{exp.company}</span>
                )}
              </h3>
              <div className="text-gray-500 dark:text-gray-400">
                {exp.startDate}
                {exp.endDate && ` - ${exp.endDate}`}
              </div>
              <div className="mt-2">
                <p className="font-medium">Details:</p>
                <ul className="text-gray-500 text-sm list-disc pl-4">
                  {exp.keyResponsibilities.map((resp) => (
                    <li key={resp}>{resp}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
        </ScrollReveal>
      </section>

      {/* Education Section */}
      <section
        id="education"
        className="container max-w-5xl mx-auto scroll-mt-20 py-12 md:py-16 lg:py-20"
      >
        <ScrollReveal>
          <h2 className="font-bold text-3xl md:text-5xl mb-12">Education</h2>
        <div className="relative pl-6 after:absolute after:inset-y-0 after:left-0 after:w-px after:bg-gray-500/20 dark:after:bg-gray-400/20 grid gap-10">
          {data.education.map((ed) => (
            <div key={ed.id} className="relative grid gap-1 rounded-xl border border-zinc-200 bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-400 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900/60 dark:hover:border-zinc-600 dark:hover:bg-zinc-900 motion-reduce:transform-none">
              <div className="aspect-square w-3 bg-gray-900 rounded-full absolute left-0 translate-x-[-29.5px] z-10 top-2 dark:bg-gray-50" />

              <h3 className="text-xl font-medium">{ed.degree}</h3>
              <p className="font-medium">{ed.institution}</p>
              <div className="text-gray-500 dark:text-gray-400">
                {ed.startDate} - {ed.endDate}
              </div>
              {ed.description && (
                <p className="mt-2 text-sm text-gray-500">{ed.description}</p>
              )}
              {ed.highlights && ed.highlights.length > 0 && (
                <ul className="text-gray-500 text-sm list-disc pl-4">
                  {ed.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
        </ScrollReveal>
      </section>

      {/* Testimonials Section */}
      {data.testimonials.length > 0 && (
        <section
          id="testimonials"
          className="container max-w-5xl mx-auto scroll-mt-20 py-12 md:py-16 lg:py-20"
        >
          <ScrollReveal>
            <h2 className="font-bold text-3xl md:text-5xl mb-12">Testimonials</h2>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {data.testimonials.map((t) => (
                <Card className="p-6 text-left" key={t.id}>
                  <blockquote className="font-medium lg:text-lg">
                    &ldquo;{t.feedback}.&rdquo;
                  </blockquote>
                  <div className="mt-4 flex items-center gap-3">
                    <div className="relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full">
                      <Image
                        height={50}
                        width={50}
                        sizes="40px"
                        alt={`${t.name} avatar`}
                        src={t.avatar}
                      />
                    </div>
                    <div>
                      <div className="font-semibold">{t.name}</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">
                        {t.title} @ {t.company}
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </ScrollReveal>
        </section>
      )}

      {/* Blogs Section */}
      {posts.length > 0 && (
        <section
          id="blogs"
          className="container max-w-5xl mx-auto scroll-mt-20 py-12 md:py-16 lg:py-20"
        >
          <ScrollReveal>
            <h2 className="font-bold text-3xl md:text-5xl mb-12">Blogs</h2>

            <div className="flex flex-col space-y-8">
              {posts.map((post) => (
                <Link key={post.slug} href={`/blogs/${post.slug}`}>
                  <h3 className="text-xl md:text-3xl font-semibold">
                    {post.title}
                  </h3>
                  <p className="md:text-lg font-light">{post.description}</p>
                  <p className="text-sm font-medium text-gray-500 mt-2">
                    Published at: {post.publishDate}
                  </p>
                </Link>
              ))}
            </div>
          </ScrollReveal>
        </section>
      )}
    </main>
  );
}
