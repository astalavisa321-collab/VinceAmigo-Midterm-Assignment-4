
import Link from "next/link";

export default function Home() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">
        Hello, my name is Vince Amigo
      </h1>

      <p className="mt-4">
        Welcome to my personal website. I am passionate
        about technology, programming, and web development.
        This website showcases my background and projects.
      </p>

      <Link
        href="/projects"
        className="mt-4 inline-block underline"
      >
        See my projects
      </Link>
    </main>
  );
}
