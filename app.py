from flask import Flask, jsonify, request, send_from_directory
from banco import criar_banco
from banco import salvar_partida
from banco import consultar_ranking
from banco import consultar_podio
from comunicacao import iniciar_arduino
from comunicacao import obter_comandos
from comunicacao import obter_status
import os

# Criar o servidor Flask
app = Flask(__name__, static_folder=".", static_url_path="/arquivos")

print("PASTA DO APP:", app.root_path)
print("PASTA MUSICAS:", os.path.join(app.root_path, "musicas"))
print("PASTA EXISTE:", os.path.isdir(os.path.join(app.root_path, "musicas")))
print("ARQUIVOS:", os.listdir(os.path.join(app.root_path, "musicas")) if os.path.isdir(os.path.join(app.root_path, "musicas")) else "Pasta não encontrada")


# Abrir a página principal do jogo
@app.route("/")
def pagina_principal():
    return app.send_static_file("index.html")


# Consultar o ranking
@app.route("/ranking", methods=["GET"])
def ranking():

    return jsonify(consultar_ranking())


# Consultar o pódio
@app.route("/podio", methods=["GET"])
def podio():

    return jsonify(consultar_podio())


# Receber e salvar uma partida
@app.route("/partidas", methods=["POST"])
def registrar_partida():

    dados = request.get_json(silent=True)

    if not isinstance(dados, dict):
        return jsonify({"erro": "Dados invalidos"}), 400

    try:
        salvar_partida(
            dados["nome_jogador"],
            dados["pontuacao"],
            dados["musica"],
            dados["dificuldade"],
            dados["remix"],
            dados["acertos"],
            dados["erros"],
            dados["maior_combo"],
            dados["precisao"]
        )

    except (KeyError, TypeError, ValueError):
        return jsonify({"erro": "Dados invalidos"}), 400

    return jsonify({
        "mensagem": "Partida salva com sucesso!"
    }), 201


# Disponibilizar os arquivos do jogo
@app.route("/style.css")
def css():
    return app.send_static_file("style.css")


@app.route("/script.js")
def javascript():
    return app.send_static_file("script.js")

# Rota de comunicação com o Arduino
@app.route("/arduino", methods=["GET"])
def dados_arduino():

    status = obter_status()

    return jsonify({
        "conectado": status["conectado"],
        "potenciometro": status["potenciometro"],
        "comandos": obter_comandos()
    })

@app.route("/musicas/<path:nome_arquivo>")
def disponibilizar_musica(nome_arquivo):

    pasta_musicas = os.path.join(app.root_path, "musicas")

    caminho_arquivo = os.path.join(pasta_musicas, nome_arquivo)

    print("Caminho procurado:", caminho_arquivo)
    print("Arquivo existe?", os.path.isfile(caminho_arquivo))

    return send_from_directory(
        pasta_musicas,
        nome_arquivo,
        mimetype="audio/mpeg",
        conditional=False
    )


# Iniciar o servidor
if __name__ == "__main__":

    criar_banco()

    iniciar_arduino()

    app.run(
        host="127.0.0.1",
        port=5000,
        debug=False
    )