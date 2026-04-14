import { useEffect, useState } from "react";

function TextoDinamico() {
  const textos = [
    "Professor",
    "Desenvolvedor",
    "Tecnologia na Educação",
    "Inteligência Artificial"
  ];

  const [index, setIndex] = useState(0);
  const [letra, setLetra] = useState(0);
  const [escrevendo, setEscrevendo] = useState(true);

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (escrevendo) {
        setLetra((l) => l + 1);

        if (letra === textos[index].length) {
          setEscrevendo(false);
          setTimeout(() => {}, 1500);
        }
      } else {
        setLetra((l) => l - 1);

        if (letra === 0) {
          setEscrevendo(true);
          setIndex((i) => (i + 1) % textos.length);
        }
      }
    }, 100);

    return () => clearTimeout(timeout);
  }, [letra, escrevendo, index]);

  return <h2 id="texto-dinamico">{textos[index].substring(0, letra)}</h2>;
}

export default TextoDinamico;