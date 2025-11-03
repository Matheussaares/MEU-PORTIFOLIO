import ListaProjetosAnimada from './ListaProjetosAnimada';

interface Repo {
  id: number;
  name: string;
  html_url: string;
  description: string;
  stargazers_count: number;
  watchers_count: number;
}

async function getRepos(): Promise<Repo[]> {
  const res = await fetch('https://api.github.com/users/Matheussaares/repos?sort=updated', {
    cache: 'no-store' 
  });

  if (!res.ok) {
    throw new Error('Falha ao buscar dados do GitHub');
  }
  return res.json();
}

export default async function ProjetosPage() {
  
  try {
    const repos = await getRepos();

    return (
      <div className="max-w-4xl mx-auto text-left">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
          Meus Projetos do GitHub
        </h2>
        <p className="mt-6 leading-relaxed text-gray-700 dark:text-gray-300">
           Projetos GitHub.
        </p>
        
        <div className="mt-10">
          <ListaProjetosAnimada repos={repos} />
        </div>
      </div>
    );

  } catch (error) {
    return (
      <div className="max-w-4xl mx-auto text-left">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
          Meus Projetos do GitHub
        </h2>
        <p className="mt-6 text-lg text-red-600 dark:text-red-400">
          Ocorreu um erro ao buscar os repositórios. 
          Tente atualizar a página.
        </p>
      </div>
    );
  }
}