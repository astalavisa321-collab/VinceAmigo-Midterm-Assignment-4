
import Link from "next/link";
import { projects } from "@/lib/projects";

export default function Projects() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">
        My Projects
      </h1>

      <div className="mt-6 space-y-4">
        {projects.map((project) => (
          <div key={project.slug}>
            <Link
              href={`/projects/${project.slug}`}
              className="text-lg font-semibold underline"
            >
              {project.name}
            </Link>

            <p className="mt-1">
              {project.description}
            </p>
          </div>
        ))}
      </div>
    </main>
  );
}
