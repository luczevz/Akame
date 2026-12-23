import { useEffect, useState } from 'react';

export default function AkameApp() {
    const [personagens, setPersonagens] = useState([]);
    const [erro, setErro] = useState('');

    useEffect(() => {
        fetch('/api/personagens')
            .then((resposta) => {
                if (!resposta.ok) {
                    throw new Error('Não foi possível carregar os personagens.');
                }

                return resposta.json();
            })
            .then((dados) => setPersonagens(dados))
            .catch(() => setErro('Não foi possível carregar os personagens.'));
    }, []);

    return (
        <>
            <section className="sub1">
                <nav className="navbar">
                    <ul className="nav-list">
                        <li className="nav-item"><a href="#" className="nav-link">Personagens</a></li>
                        <li className="nav-item"><a href="#" className="nav-link">História</a></li>
                        <li className="nav-item"><a href="#" className="nav-link">Contato</a></li>
                    </ul>
                </nav>

                <h1>Akame Ga Kill</h1>

                <div className="title">
                    <img src="/akame.jpg" className="titleakame" alt="Título da Página" />
                </div>

                <h2 className="title2">Historia de Akame Ga Kill.</h2>
                <p className="text">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                    Originalmente vendida para o Império junto com sua irmã Kurome para ser treinada como assassina,
                    Akame acabou desertando para os rebeldes quando foi enviada para assassinar o General Najenda,
                    o líder do Night Raid, e se juntou a eles para derrubar a monarquia corrupta. O aniversário dela é 21 de
                    julho.<br />

                    Akame parece ser uma pessoa muito séria e fria que decorre de seu treinamento infernal que o
                    Império a forçou e sua irmã, mas eventualmente é revelado que ela é socialmente desajeitada.
                    Ela se preocupa muito com seus companheiros e está sempre preocupada que um deles não consiga sair vivo
                    devido à sua experiência de primeira mão que a guerra sempre tem uma alta taxa de mortalidade.
                    Depois que Tatsumi lutou com Ogre, ela o tirou de suas roupas para verificar se havia ferimentos.
                </p>
            </section>

            <section className="sub2">
                <h1>Personagens</h1>

                <div className="anime">
                    {erro && <p className="text">{erro}</p>}

                    {personagens.map((personagem, indice) => (
                        <article
                            key={personagem.id}
                            className="personagem-card"
                            style={{ animationDelay: `${indice * 0.08}s` }}
                        >
                            <div className="personagem-foto">
                                <img src={personagem.imagem} alt={personagem.nome} />
                            </div>
                            <h3>{personagem.nome}</h3>
                        </article>
                    ))}
                </div>
            </section>
        </>
    );
}
