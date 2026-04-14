import TextoDinamico from "./TextoDinamico";
import foto from "../assets/perfil.png";

function Home() {
  return (
    <section id="home">
      <img src={foto} alt="Foto de Alan" className="foto" />

      <h1>Alan Dias da Silva</h1>

      <TextoDinamico />

      <p>
        Sou professor e atuo na área de tecnologia, com experiência no ensino e no desenvolvimento de sistemas.
        Trabalho principalmente com educação e inteligência artificial, buscando integrar essas áreas de forma
        prática e acessível.

        Tenho experiência na criação de atividades, projetos e soluções digitais voltadas para o ambiente
        educacional, sempre com foco na simplicidade, organização e eficiência. Além disso, atuo no ensino de
        disciplinas ligadas à tecnologia, como desenvolvimento de sistemas e fundamentos de inteligência artificial.

        Meu objetivo é utilizar a tecnologia como ferramenta para melhorar o aprendizado, tornando-o mais dinâmico,
        interativo e significativo para os alunos.
      </p>
    </section>
  );
}

export default Home;