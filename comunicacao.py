import serial
import time
import threading
from queue import Queue, Empty

# Configuração da porta serial
PORTA = "COM3"
VELOCIDADE = 9600

# Fila de comandos recebidos
comandos = Queue()

# Estado da conexão
conectado = False

# Valor inicial do potenciômetro
valor_potenciometro = 512


def ler_arduino():

    global conectado
    global valor_potenciometro

    try:

        with serial.Serial(
            PORTA,
            VELOCIDADE,
            timeout=1
        ) as arduino:

            time.sleep(2)

            conectado = True

            print("Arduino conectado!")

            while True:

                mensagem = arduino.readline().decode(
                    "utf-8",
                    errors="ignore"
                ).strip()

                if not mensagem:
                    continue

                # Receber o valor do potenciômetro
                if mensagem.startswith("POT:"):

                    try:
                        valor = int(mensagem.split(":")[1])

                        if 0 <= valor <= 1023:
                            valor_potenciometro = valor

                    except ValueError:
                        continue

                # Receber comandos dos botões e joystick
                elif mensagem in [
                    "P1", "S1",
                    "P2", "S2",
                    "P3", "S3",
                    "P4", "S4",
                    "CIMA", "BAIXO",
                    "ESQUERDA", "DIREITA",
                    "OK"
                ]:

                    comandos.put(mensagem)

                print("Arduino:", mensagem)

    except (serial.SerialException, OSError) as erro:

        print("Erro na conexão:", erro)

    finally:

        conectado = False


def iniciar_arduino():

    thread = threading.Thread(
        target=ler_arduino,
        daemon=True
    )

    thread.start()


def obter_comandos():

    lista = []

    while True:

        try:
            lista.append(comandos.get_nowait())

        except Empty:
            break

    return lista


def obter_status():

    return {
        "conectado": conectado,
        "potenciometro": valor_potenciometro
    }