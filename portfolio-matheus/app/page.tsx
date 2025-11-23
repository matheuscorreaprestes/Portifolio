import Link from "next/link";
import { projects } from "../data/projects";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-800 font-sans">
      
      {/* --- HERO SECTION --- */}
      <section className="bg-blue-900 text-white py-20 px-6">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-8">
          <div className="w-32 h-32 md:w-48 md:h-48 rounded-full bg-gray-300 border-4 border-white overflow-hidden shrink-0">
            {/* Sua foto de perfil */}
            <img src="/perfil.jpeg" alt="Matheus Correa" className="w-full h-full object-cover" />
          </div>
          
          <div className="text-center md:text-left">
            <h1 className="text-4xl font-bold mb-2">Matheus Correa Prestes</h1>
            <p className="text-xl text-blue-200">Estudante de Ciência da Computação (4º Ano)</p>
            <p className="text-md mt-1 text-gray-300">Estagiário na Fancore</p>
            <div className="mt-4 flex justify-center md:justify-start items-center gap-2">
               <img src="/logo-unifil.png" alt="Logo UniFil" className="h-10 w-auto bg-white p-1 rounded" />
            </div>
          </div>
        </div>
      </section>

      {/* --- SOBRE MIM --- */}
      <section className="max-w-4xl mx-auto py-12 px-6">
        <h2 className="text-2xl font-bold text-blue-900 mb-4 border-b-2 border-blue-200 pb-2">Sobre Mim</h2>
        <p className="text-lg leading-relaxed text-gray-600">
          Olá! Sou apaixonado por tecnologia e desenvolvimento de software. 
          Atualmente estou no 4º ano da graduação e atuo como estagiário, onde aplico meus conhecimentos 
          em projetos reais. Busco sempre criar soluções que facilitem a vida das pessoas e otimizem processos corporativos.
        </p>
      </section>

      {/* --- PROJETOS --- */}
      <section className="bg-white py-12 px-6 shadow-inner">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-blue-900 mb-8 border-b-2 border-blue-200 pb-2">Meus Projetos</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {projects.map((project) => (
              <Link key={project.id} href={`/projetos/${project.id}`} className="group">
                <div className="bg-gray-50 border border-gray-200 rounded-lg overflow-hidden hover:shadow-xl transition-all transform hover:-translate-y-1 h-full flex flex-col cursor-pointer">
                  
                  {/* AQUI MUDOU: Mostra a Imagem 1 do projeto */}
                  <div className="h-48 bg-gray-200 relative overflow-hidden">
                     <img 
                        src={`/projetos/${project.imagePrefix}-1.jpeg`} 
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                     />
                  </div>

                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors">
                        {project.title}
                    </h3>
                    <p className="text-sm text-gray-500 mt-2 mb-4 flex-grow">
                        {project.shortDescription}
                    </p>
                    <span className="text-blue-600 font-medium text-sm flex items-center gap-1">
                        Ver detalhes &rarr;
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-gray-800 text-gray-400 py-8 text-center">
        <p>Desenvolvido em Next.js por Matheus Correa Prestes</p>
      </footer>
    </main>
  );
}