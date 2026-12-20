import About from "@/components/about";
import BlogSection from "@/components/blog-section";
import Contact from "@/components/contact";
import Experience from "@/components/experience";
import Intro from "@/components/intro";
import Projects from "@/components/projects";
import SectionDivider from "@/components/section-divider";
import Skills from "@/components/skills";
import { getMediumPosts } from "@/lib/medium";
import { getAllProjects } from "@/lib/projects";
import type { Metadata } from "next";

export const revalidate = 3600;

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default async function Home() {
  const projects = getAllProjects();
  const { posts, isFallback } = await getMediumPosts();

  return (
    <main id="main" tabIndex={-1} className="flex flex-col items-center px-4">
      <Intro />
      <SectionDivider />
      <About />
      <Projects projects={projects} />
      <Skills />
      <Experience />
      <BlogSection posts={posts.slice(0, 3)} isFallback={isFallback} />
      <Contact />
    </main>
  );
}
