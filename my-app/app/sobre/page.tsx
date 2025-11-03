"use client";

import { motion, Variants } from 'framer-motion';

const technologies = [
  { name: "React 18", 
    className: "text-blue-700 bg-blue-100 dark:bg-blue-900 dark:text-blue-200" 
  },
  { name: "Next.js 14 (App Router)", 
    className: "text-gray-700 bg-gray-100 dark:bg-gray-800 dark:text-gray-200" 
  },
  { name: "TypeScript", 
    className: "text-sky-700 bg-sky-100 dark:bg-sky-900 dark:text-sky-200" 
  },
  { name: "Tailwind CSS", 
    className: "text-cyan-700 bg-cyan-100 dark:bg-cyan-900 dark:text-cyan-200" 
  },
  { name: "Framer Motion", 
    className: "text-indigo-700 bg-indigo-100 dark:bg-indigo-900 dark:text-indigo-200" 
  },
  { name: "GitHub API", 
    className: "text-purple-700 bg-purple-100 dark:bg-purple-900 dark:text-purple-200" 
  }
];

const pageVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1, y: 0,
    transition: {
      duration: 0.5,
      staggerChildren: 0.1
    }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export default function SobrePage() {
  return (
    <motion.div
      className="max-w-2xl mx-auto text-left"
      variants={pageVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.h2 
        className="text-3xl font-bold text-gray-900 dark:text-gray-100" 
        variants={itemVariants}
      >
        Sobre este Projeto
      </motion.h2>

      <motion.p 
        className="mt-6 leading-relaxed text-gray-700 dark:text-gray-300" 
        variants={itemVariants}
      >
        Este portfólio é, em si, um dos meus projetos. Ele foi desenvolvido com o objetivo de 
        aplicar e demonstrar minhas habilidades no ecossistema de desenvolvimento web moderno.
      </motion.p>
      
      <motion.h3 
        className="mt-8 text-2xl font-semibold text-gray-800 dark:text-gray-200" 
        variants={itemVariants}
      >
        O Desafio Técnico
      </motion.h3>
      
      <motion.p 
        className="mt-4 leading-relaxed text-gray-700 dark:text-gray-300" 
        variants={itemVariants}
      >
        O requisito principal era construir uma aplicação em <strong>React/Next.js</strong> que fosse 
        não apenas bonita e responsiva (usando <strong>Tailwind CSS</strong>), mas também funcional.
      </motion.p>
      
      <motion.p 
        className="mt-4 leading-relaxed text-gray-700 dark:text-gray-300" 
        variants={itemVariants}
      >
        O maior desafio foi integrar uma API externa em tempo real. A página 'Projetos' faz 
        exatamente isso, buscando meus repositórios e estatísticas diretamente da 
        <strong> API do GitHub</strong>.
      </motion.p>

      <motion.h3 
        className="mt-8 text-2xl font-semibold text-gray-800 dark:text-gray-200" 
        variants={itemVariants}
      >
        Tecnologias Utilizadas
      </motion.h3>
      
      <motion.div 
        className="flex flex-wrap items-center gap-3 mt-6"
        variants={itemVariants}
      >
        {technologies.map((tech) => (
          <span 
            key={tech.name} 
            className={`px-4 py-2 text-sm font-medium rounded-full ${tech.className}`}
          >
            {tech.name}
          </span>
        ))}
      </motion.div>
    </motion.div>
  );
}