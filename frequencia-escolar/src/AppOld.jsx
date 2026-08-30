import { useState } from 'react';
import './App.css';

function App() {
    const [nomeAluno, setNomeAluno] = useState('');
    const [alunos, setAlunos] = useState([]);
    const [erro, setErro] = useState('');

    // Adiciona o aluno a lista de chamada
    const cadastrarAluno = () => {
        if (!nomeAluno.trim()) {
            setErro('O nome do aluno é obrigatório!');
            return;
        }

        const novoAluno = {
            id: Date.now(),
            nome: nomeAluno.trim(),
            status: null // null indica que a chamada nao foi feita para ele
        };

        setAlunos([...alunos, novoAluno]);
        setNomeAluno('');
        setErro('');
    };

    // Define o estado de presença do estudante (presente ou ausente)
    const marcarPresenca = (id, situacao) => {
        setAlunos(alunos.map((a) => a.id === id ? { ...a, status: situacao } : a));
    };

    const excluirAluno = (id) => {
        setAlunos(alunos.filter((a) => a.id !== id));
    };

    const presentes = alunos.filter((a) => a.status === 'presente').length;
    const ausentes = alunos.filter((a) => a.status === 'ausente').length;
    const totalChamados = presentes + ausentes;

    const percentualPresenca = totalChamados > 0 
        ? ((presentes / totalChamados) * 100).toFixed(1) 
        : 0;

    return (
        <div className="card-formulario">
            <h2>FREQUÊNCIA ESCOLAR</h2>

            <input 
                type="text" 
                placeholder="Nome do aluno" 
                value={nomeAluno} 
                onChange={(e) => setNomeAluno(e.target.value)} 
            />

            <button onClick={cadastrarAluno}>Cadastrar Aluno</button>

            {erro && <p style={{ color: '#dc2626', margin: 0, fontSize: '0.9rem', textAlign: 'center' }}>{erro}</p>}

            {totalChamados === 0 && alunos.length > 0 && (
                <p style={{ textAlign: 'center', color: '#6b7280', fontSize: '0.9rem' }}>
                    A chamada ainda não foi realizada.
                </p>
            )}

            <div className="Resultado">
                <p>Presentes: {presentes} | Ausentes: {ausentes}</p>
                <p>Frequência: {percentualPresenca}%</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {alunos.map((item) => (
                    <div 
                        key={item.id} 
                        style={{
                            padding: '12px',
                            borderRadius: '6px',
                            border: '1px solid #e9d5ff',
                            backgroundColor: item.status === 'presente' ? '#dcfce7' : item.status === 'ausente' ? '#fee2e2' : '#ffffff'
                        }}
                    >
                        <strong>{item.nome}</strong><br />
                        <small>Status: {item.status ? item.status.toUpperCase() : 'NÃO REGISTRADO'}</small>
                        <div style={{ display: 'flex', gap: '5px', marginTop: '8px' }}>
                            <button onClick={() => marcarPresenca(item.id, 'presente')} style={{ backgroundColor: '#16a34a', padding: '6px' }}>Presente</button>
                            <button onClick={() => marcarPresenca(item.id, 'ausente')} style={{ backgroundColor: '#dc2626', padding: '6px' }}>Ausente</button>
                            <button onClick={() => excluirAluno(item.id)} style={{ backgroundColor: '#6b7280', padding: '6px' }}>Excluir</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default App;