
export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section>
      <header className="border-b p-4">
        <h2 className="text-xl font-semibold">
          Vince Amigo | Project Showcase
        </h2>
      </header>

      {children}
    </section>
  );
}
