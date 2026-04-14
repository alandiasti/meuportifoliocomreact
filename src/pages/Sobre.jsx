import foto from "../assets/perfil.png";
import { Link } from "react-router-dom";
function Sobre() {
    return (
        <div>
            <div className="topo">
                <Link to="/" className="btn">← Página Inicial</Link>
            </div>

            <section className="container">
                <img src={foto} className="foto" />

                <div className="texto">
                    <h1>Alan Dias da Silva</h1>

                    <h2>Biografia</h2>
                    <p>
                        Nasci em 1994, no povoado Lages, zona rural do município de Luzilândia-PI, filho de dona Maria e do
                        senhor Sebastião. Sempre estudei em escolas públicas.

                        Em 2014, concluí o ensino médio e, no mesmo ano, ingressei no curso de Licenciatura em História pela
                        Universidade Estadual do Piauí (UESPI), finalizando a graduação em 2018. Durante esse período, em 2017, também fui aprovado no curso de
                        Sistemas de Informação pela Universidade Federal do Piauí (UFPI), no campus de Esperantina-PI, ampliando minha formação na área de tecnologia.

                        Ainda em 2017, fui aprovado no processo seletivo da rede estadual de ensino para atuar como
                        professor de História. Concluí a graduação em Sistemas de Informação em 2021,
                        consolidando minha formação tanto na área de educação quanto na área tecnológica.

                        Atuei entre 2018 e 2023 como professor no CETI José Amável e Augusto César Maia, lecionando a
                        disciplina de História.
                        A partir de 2024, passei a atuar também no curso de Marketing Digital e com a disciplina de
                        Inteligência Artificial.
                        Atualmente, em 2024 e 2025, atuo como professor no curso técnico em Desenvolvimento de Sistemas.
                        <h2>Formação</h2>
                        <li>Bacharel em Sistemas de Informação (UFPI)</li>
                        <li>Tecnólogo em Sistema para Internet (UESPI)- Incompleto</li>
                        <li>Pos-Graduação em História da Cultura Afro-Brasileira (FAVENI) </li>
                        <li>Pos-Graduação em Ciências Humanas e Sociais Aplicadas ao Mundo do Trabalho (UFPI) </li>
                        <li>Pos-Graduação em Desenvolvimento Full Stack e Cloud Computing (Gran Faculdade) </li>
                        <li>Pos-Graduação em Pós-graduando em Empreendedorismo e Inovação (IFPI) </li>

                    </p>

                    <h2>Atuação Profissional</h2>
                    <p>
                        <li>Professor de Desenvolvimento de Sistemas  - Seduc-PI</li>
                        <li>Professor de Inteligência Artificial - Seduc-PI</li>
                        <li> Professor de Pedagogia - Faculdade Malta</li>
                    </p>

                    <h2>Currículo</h2>
                    <p>
                        Acesse meu currículo completo no CNPQ para obter detalhes sobre minha formação acadêmica, experiência profissional e projetos desenvolvidos.:
                        <a href="http://lattes.cnpq.br/2035119657400153" target="_blank"> Clique aqui para visualizar</a>
                    </p>
                </div>
            </section>
        </div>
    );
}

export default Sobre;