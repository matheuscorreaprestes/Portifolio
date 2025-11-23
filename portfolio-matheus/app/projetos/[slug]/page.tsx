import Link from "next/link";
import { projects } from "../../../data/projects"; 
import { notFound } from "next/navigation";

interface PageProps {
    params: Promise<{
        slug: string;
    }>
}

export default async function ProjectDetails(props: PageProps) {
  const params = await props.params;
  const project = projects.find((p) => p.id === params.slug);

  if (!project) {
    return notFound();
  }

  return (
    <main className="min-h-screen bg-white text-gray-800 font-sans pb-20">
      
      {/* Header Azul */}
      <div className="bg-blue-900 text-white py-12 px-6">
        <div className="max-w-4xl mx-auto">
          <Link href="/" className="text-blue-200 hover:text-white mb-4 inline-block text-sm">
            &larr; Voltar para Portfólio
          </Link>
          <h1 className="text-4xl font-bold">{project.title}</h1>
          <div className="flex gap-2 mt-4">
            {project.tags.map(tag => (
                <span key={tag} className="bg-blue-800 px-3 py-1 rounded text-xs uppercase tracking-wider">
                    {tag}
                </span>
            ))}
          </div>
        </div>
      </div>

      {/* Conteúdo Principal */}
      <div className="max-w-4xl mx-auto px-6 mt-8">
        
        {/* IMAGEM DE DESTAQUE (Única Imagem) */}
        <div className="w-full h-64 md:h-96 bg-gray-200 rounded-xl overflow-hidden shadow-lg mb-10">
            <img 
                src={`/projetos/${project.imagePrefix}-1.jpg`} 
                alt={`Capa do projeto ${project.title}`} 
                className="w-full h-full object-cover"
            />
        </div>

        {/* Texto Descritivo */}
        <div className="prose lg:prose-xl text-gray-600">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Sobre o Projeto</h3>
            <p className="whitespace-pre-line leading-relaxed">{project.fullDescription}</p>
        </div>

      </div>
    </main>
  );
}