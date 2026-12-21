import type { Metadata } from "next";
import { CoursesDirectory } from "../../components/CoursesDirectory.tsx";
import { CurriculumRoadmap } from "../../components/CurriculumRoadmap.tsx";
import { PageHeader } from "../../components/ui.tsx";
import { courses } from "../../data/courses.ts";
import { curriculumStages } from "../../data/curriculum.ts";

export const metadata: Metadata = {
  title: "Cursos de teologia grátis",
  description:
    "Trilha sequencial de teologia inspirada no facul.dev/pt/cs-curriculum e cursos gratuitos de Bíblia, história da igreja, línguas originais e JesusCopy.",
};

export default function CursosPage() {
  return (
    <>
      <PageHeader
        title="Cursos de teologia grátis"
        lede="Inspirado na curadoria e na lógica sequencial do facul.dev: uma trilha do início ao fim com pré-requisitos claros, formações do JesusCopy e cursos gratuitos de seminários respeitados."
      />
      <CurriculumRoadmap stages={curriculumStages} courses={courses} />
      <section id="catalogo-cursos" aria-label="Catálogo filtrável de cursos" className="scroll-mt-20">
        <CoursesDirectory items={courses} />
      </section>
    </>
  );
}
