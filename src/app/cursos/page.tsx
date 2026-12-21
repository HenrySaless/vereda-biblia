import type { Metadata } from "next";
import { CoursesDirectory } from "../../components/CoursesDirectory.tsx";
import { PageHeader } from "../../components/ui.tsx";
import { courses } from "../../data/courses.ts";

export const metadata: Metadata = {
  title: "Cursos de teologia grátis",
  description: "Cursos gratuitos de teologia, Bíblia, história da igreja e línguas originais — de universidades e seminários respeitados, filtráveis por área, idioma, nível e certificado.",
};

export default function CursosPage() {
  return (
    <>
      <PageHeader
        title="Cursos de teologia grátis"
        lede="Inspirado na curadoria do facul.dev: cursos gratuitos de seminários e universidades — de panorama bíblico a grego, hebraico e história da igreja — para estudar no seu ritmo."
      />
      <CoursesDirectory items={courses} />
    </>
  );
}
