"use client"; 

import Image from 'next/image';
import { motion, Variants } from 'framer-motion'; 

const photos = [
  { src: "/minha-foto.jpeg", alt: "Foto de perfil de Matheus" },
  { src: "/minha.foto2.jpeg", alt: "Matheus na praia" },
  { src: "/minha.foto1.jpeg", alt: "Matheus no espelho" }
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

const photoContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const photoItemVariants: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1 }
};

export default function HomePage() {
  return (
    <motion.div 
      className="flex flex-col items-center text-center"
      variants={pageVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div
        className="flex flex-wrap justify-center gap-4 mt-8"
        variants={photoContainerVariants}
      >
        {photos.map((photo, index) => (
          <motion.div
            key={photo.src}
            className="relative w-48 h-48 rounded-full overflow-hidden border-4 shadow-lg border-gray-300 dark:border-gray-700"
            variants={photoItemVariants}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              layout="fill"
              objectFit="cover"
              priority={index === 0} 
            />
          </motion.div>
        ))}
      </motion.div>

      <motion.h1 
        className="mt-6 text-4xl font-bold text-gray-900 dark:text-gray-100"
        variants={itemVariants}
      >
        Olá, eu sou Matheus!
      </motion.h1> 
      
      <motion.p 
        className="mt-2 text-lg text-gray-600 dark:text-gray-400"
        variants={itemVariants}
      >
        Administrador em transição de carreira para tecnologia.
      </motion.p>

      <motion.section 
        className="max-w-2xl mt-12 text-left"
        variants={itemVariants}
      >
        <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-200">
          Minha Jornada 
        </h2>
        
        <p className="mt-4 leading-relaxed text-gray-700 dark:text-gray-300">
          Sou um profissional com formação em Administração e, movido pela paixão por aprender, estou direcionando minha carreira para a área de tecnologia. Minha experiência administrativa me proporcionou uma sólida visão estratégica e uma capacidade analítica para resolver problemas, habilidades que agora aplico diretamente no desenvolvimento de soluções de forma inteligente tanto de forma profissional como pessoal.
        </p>
        <p className="mt-4 leading-relaxed text-gray-700 dark:text-gray-300">
          Este portfólio é um reflexo desse novo capítulo, construído com React, Next.js e TypeScript 
          para demonstrar minhas habilidades e meu comprometimento. Navegue pelas seções para 
          conhecer meus projetos, minha formação e minha trajetória.
        </p>
        <p className="mt-4 leading-relaxed text-gray-700 dark:text-gray-300">
          Ah, e quando não estou estudando, provavelmente estou assistindo filmes, 
          colocando minhas séries em dia ou maratonando um novo anime!
        </p>
      </motion.section>
    </motion.div>
  );
}