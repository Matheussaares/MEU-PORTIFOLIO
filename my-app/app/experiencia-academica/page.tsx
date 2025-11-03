"use client";

import { motion, Variants } from 'framer-motion';
import Link from 'next/link';

const formacoes = [
  {
    titulo: "Sistemas para Internet (Cursando)",
    instituicao: "Faculdade Católica de Pernambuco (UNICAP)",
    descricao: "Foco em desenvolvimento web, arquitetura de software, redes e tecnologias modernas de front-end e back-end."
  },
  {
    titulo: "Bacharelado em Administração",
    instituicao: "UNIBRA (Centro Universitário Brasileiro)",
    descricao: "Formação sólida em gestão estratégica, finanças e resolução de problemas."
  },
  {
    titulo: "Técnico em Administração",
    instituicao: "ETE Professor Lucilo Ávila Pessoa",
    descricao: "Conhecimentos práticos em rotinas administrativas e gestão de processos."
  },
  {
    titulo: "Ensino Médio",
    instituicao: "Escola Professor Leal de Barros",
    descricao: null
  }
];

const tecnologias = [
  { name: "React", className: "text-blue-700 bg-blue-100 dark:bg-blue-900 dark:text-blue-200" },
  { name: "Next.js", className: "text-gray-700 bg-gray-100 dark:bg-gray-800 dark:text-gray-200" },
  { name: "Java", className: "text-orange-700 bg-orange-100 dark:bg-orange-900 dark:text-orange-200" },
  { name: "TypeScript", className: "text-sky-700 bg-sky-100 dark:bg-sky-900 dark:text-sky-200" },
  { name: "Tailwind CSS", className: "text-cyan-700 bg-cyan-100 dark:bg-cyan-900 dark:text-cyan-200" },
  { name: "Redes e Sub-redes", className: "text-green-700 bg-green-100 dark:bg-green-900 dark:text-green-200" }
];

const pageVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export default function AcademicaPage() {
  return (
    <motion.div
      className="max-w-3xl mx-auto text-left"
      variants={pageVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.h2 
        className="text-3xl font-bold text-gray-900 dark:text-gray-100" 
        variants={itemVariants}
      >
        Formação Acadêmica e Técnica
      </motion.h2>
      
      <motion.p 
        className="mt-4 leading-relaxed text-gray-700 dark:text-gray-300"
        variants={itemVariants}
      >
        Minha trajetória educacional é o alicerce da minha transição de carreira, 
        combinando uma base sólida em gestão com um foco prático em tecnologia.
      </motion.p>

      <motion.section className="mt-10" variants={itemVariants}>
        <div className="flex flex-col space-y-6">
          {formacoes.map((formacao) => (
            <div 
              key={formacao.titulo}
              className="p-6 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700"
            >
              <h4 className="text-xl font-semibold text-blue-600 dark:text-blue-400">
                {formacao.titulo}
              </h4>
              <p className="mt-1 font-medium text-gray-700 dark:text-gray-300">
                {formacao.instituicao}
              </p>
              {formacao.descricao && (
                <p className="mt-3 text-gray-600 dark:text-gray-300">
                  {formacao.descricao}
                </p>
              )}
            </div>
          ))}
        </div>
      </motion.section>

      <motion.section className="mt-12" variants={itemVariants}>
        <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200">
          Estudos e Ferramentas de Tecnologia
        </h3>
        <div className="p-6 mt-4 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
          <p className="mb-4 text-gray-600 dark:text-gray-300">
            Além da faculdade, mantenho estudos contínuos com foco 
            nas seguintes ferramentas e conceitos:
          </p>
          <div className="flex flex-wrap items-center gap-3">
            {tecnologias.map((tech) => (
              <span 
                key={tech.name} 
                className={`px-3 py-1 text-sm font-medium rounded-full ${tech.className}`}
              >
                {tech.name}
              </span>
            ))}
          </div>
          
          <p className="mt-5 text-gray-600 dark:text-gray-300">
            Você pode ver a aplicação prática desses estudos na minha 
            <Link 
              href="/projetos" 
              className="ml-1 font-medium text-blue-600 underline hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-500"
            >
              página de projetos
            </Link>.
          </p>
        </div>
      </motion.section>
    </motion.div>
  );
}