"use client";

import { motion, Variants } from 'framer-motion';
import Link from 'next/link';

const adminSkills = [
  "Análise de dados e relatórios",
  "Gestão de processos e otimização de rotinas",
  "Atenção rigorosa aos detalhes",
  "Visão estratégica e alinhamento com metas"
];

const techInterests = [
  { name: "Desenvolvimento Front-End", className: "text-blue-700 bg-blue-100 dark:bg-blue-900 dark:text-blue-200" },
  { name: "Desenvolvimento Back-End (Java)", className: "text-green-700 bg-green-100 dark:bg-green-900 dark:text-green-200" },
  { name: "Desenvolvimento Full-Stack", className: "text-gray-700 bg-gray-100 dark:bg-gray-800 dark:text-gray-200" }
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

export default function ProfissionalPage() {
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
        Experiência Profissional
      </motion.h2>
      
      <motion.p 
        className="mt-4 leading-relaxed text-gray-700 dark:text-gray-300" 
        variants={itemVariants}
      >
        Trago uma bagagem sólida em gestão e finanças, e agora estou 
        direcionando essa experiência para a área de tecnologia.
      </motion.p>

      {/* --- 1º SEÇÃO: OBJETIVO EM TECNOLOGIA --- */}
      <motion.section className="mt-10" variants={itemVariants}>
        <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200">
          Objetivo Atual: Transição para Tecnologia
        </h3>
        <div className="p-6 mt-4 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
          <h4 className="text-xl font-semibold text-blue-600 dark:text-blue-400">
            Em busca da primeira oportunidade na área de TI
          </h4>
          <p className="mt-3 text-gray-600 dark:text-gray-300">
            Atualmente, estou focado em minha transição de carreira, buscando ativamente 
            uma vaga na área de tecnologia.
          </p>
          <p className="mt-3 text-gray-600 dark:text-gray-300">
            Meu objetivo é combinar minha capacidade analítica e minha experiência 
            em gestão de processos com minhas novas habilidades técnicas para criar 
            soluções eficientes e de alto valor.
          </p>
          <p className="mt-4 font-medium text-gray-700 dark:text-gray-300">
            Principais áreas de interesse:
          </p>
          <div className="flex flex-wrap items-center gap-3 mt-3">
            {techInterests.map((interest) => (
              <span 
                key={interest.name} 
                className={`px-3 py-1 text-sm font-medium rounded-full ${interest.className}`}
              >
                {interest.name}
              </span>
            ))}
          </div>
          <p className="mt-5 text-gray-600 dark:text-gray-300">
            Estou animado para aplicar meu conhecimento em um ambiente 
            profissional e contribuir para projetos reais. 
            <Link 
              href="/projetos" 
              className="ml-1 font-medium text-blue-600 underline hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-500"
            >
              Veja meus projetos.
            </Link>
          </p>
        </div>
      </motion.section>

      {/* --- 2º SEÇÃO: CARREIRA ADMINISTRATIVA --- */}
      <motion.section className="mt-12" variants={itemVariants}>
        <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200">
          Carreira Administrativa e Financeira
        </h3>
        <div className="p-6 mt-4 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
          <h4 className="text-xl font-semibold text-blue-600 dark:text-blue-400">
            Analista Administrativo / Financeiro
          </h4>
          <p className="mt-1 font-medium text-gray-700 dark:text-gray-300">
            + 6 anos de experiência
          </p>
          <p className="mt-3 text-gray-600 dark:text-gray-300">
            Com mais de seis anos de atuação no ramo administrativo, 
            desenvolvi uma forte especialização no setor financeiro.
          </p>
          <p className="mt-3 text-gray-600 dark:text-gray-300">
            Essa trajetória me proporcionou habilidades críticas em:
          </p>
          <ul className="pl-5 mt-2 space-y-1 text-gray-600 list-disc list-outside dark:text-gray-300">
            {adminSkills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </div>
      </motion.section>

      {/* --- 3º SEÇÃO: CONSULTORIA CURRICULAR --- */}
      <motion.section className="mt-12" variants={itemVariants}>
        <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200">
          Atividades Complementares
        </h3>
        <div className="p-6 mt-4 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
          <h4 className="text-xl font-semibold text-blue-600 dark:text-blue-400">
            Consultoria Curricular
          </h4>
          <p className="mt-3 text-gray-600 dark:text-gray-300">
            Paralelamente à minha transição de carreira, também utilizo minha 
            experiência em gestão para realizar consultorias curriculares. 
          </p>
          <p className="mt-3 text-gray-600 dark:text-gray-300">
            Meu objetivo é ajudar novos profissionais a se estruturarem e 
            se inserirem de forma mais eficaz no mercado de trabalho.
          </p>
        </div>
      </motion.section>

    </motion.div>
  );
}