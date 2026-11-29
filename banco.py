import sqlite3
from pathlib import Path

# Local onde o banco será armazenado
CAMINHO_BANCO = Path(__file__).parent / "ranking.db"

# Função para criar o banco de dados
def criar_banco():

    # Conectar ao banco de dados
    conexao = sqlite3.connect(CAMINHO_BANCO)

    # Criar o cursor para executar comandos SQL
    cursor = conexao.cursor()

    # Criar a tabela de partidas
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS partidas (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nome_jogador TEXT NOT NULL,
            pontuacao INTEGER NOT NULL,
            musica TEXT NOT NULL,
            dificuldade TEXT NOT NULL,
            remix TEXT NOT NULL,
            acertos INTEGER NOT NULL,
            erros INTEGER NOT NULL,
            maior_combo INTEGER NOT NULL,
            precisao REAL NOT NULL,
            data_partida DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    """)

    # Salvar as alterações
    conexao.commit()

    # Encerrar a conexão
    conexao.close()

    print("Banco de dados criado com sucesso!")

# Função para salvar uma partida
def salvar_partida(nome_jogador, pontuacao, musica,
                   dificuldade, remix, acertos,
                   erros, maior_combo, precisao):

    conexao = sqlite3.connect(CAMINHO_BANCO)

    cursor = conexao.cursor()

    cursor.execute("""
        INSERT INTO partidas (
            nome_jogador,
            pontuacao,
            musica,
            dificuldade,
            remix,
            acertos,
            erros,
            maior_combo,
            precisao
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, (
        nome_jogador,
        pontuacao,
        musica,
        dificuldade,
        remix,
        acertos,
        erros,
        maior_combo,
        precisao
    ))

    conexao.commit()
    conexao.close()

# Função para consultar o ranking
def consultar_ranking():

    conexao = sqlite3.connect(CAMINHO_BANCO)
    conexao.row_factory = sqlite3.Row

    cursor = conexao.cursor()
    cursor.execute("""
    WITH melhores_partidas AS (
        SELECT *,
            ROW_NUMBER() OVER (
                PARTITION BY LOWER(TRIM(nome_jogador))
                ORDER BY pontuacao DESC, id ASC
            ) AS classificacao
        FROM partidas
    )

    SELECT *
    FROM melhores_partidas
    WHERE classificacao = 1
    ORDER BY pontuacao DESC, id ASC
    LIMIT 10
    """)

    ranking = cursor.fetchall()
    conexao.close()
    return [dict(partida) for partida in ranking]

# Função para consultar os três primeiros lugares
def consultar_podio():
    ranking = consultar_ranking()
    return ranking[:3]

if __name__ == "__main__":
    criar_banco()