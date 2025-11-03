"use client";

import { motion, Variants } from 'framer-motion';

interface Repo {
  id: number;
  name: string;
  html_url: string;
  description: string;
  stargazers_count: number;
  watchers_count: number;
}

interface Props {
  repos: Repo[];
}

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 }
};

export default function ListaProjetosAnimada({ repos }: Props) {
  return (
    <motion.div 
      className="grid grid-cols-1 gap-6 md:grid-cols-2"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {repos.map((repo) => (
        <motion.a
          key={repo.id}
          href={repo.html_url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col justify-between p-6 transition-all bg-white border rounded-lg shadow-sm border-gray-200 dark:bg-gray-800 dark:border-gray-700 hover:shadow-md hover:border-blue-500 dark:hover:border-blue-500"
          variants={itemVariants}
        >
          <div>
            <h3 className="text-xl font-semibold text-blue-600 dark:text-blue-400">
              {repo.name}
            </h3>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
              {repo.description || 'Repositório sem descrição.'}
            </p>
          </div>
          <div className="flex items-center gap-4 mt-4 text-xs text-gray-500 dark:text-gray-400">
            <span>⭐ {repo.stargazers_count} Estrelas</span>
            <span>👀 {repo.watchers_count} Observando</span>
          </div>
        </motion.a>
      ))}
    </motion.div>
  );
}