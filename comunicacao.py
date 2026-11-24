import serial
import time

#Porta USB que o arduino está conectado
#serial.Serial - abre conexão com o arduino
arduino = serial.Serial("COM3", 9600, timeout=1)
#Espera o arduino reiniciar após abrir a porta
time.sleep(2)
print("Arduino conectado!")
print("Aguardando os botões...")

try:
    while True:
        #Verfica se existem dados recebidos
        if arduino.in_waiting > 0:
            #arduino.readline() - lê a mensagem enviada pelo arduino
            mensagem = arduino.readline().decode("utf-8", errors="ignore").strip()
            if mensagem == "1":
                print("Botão 1 pressionado!")
            elif mensagem == "2":
                print("Botão 2 pressionado!")
            elif mensagem == "3":
                print("Botão 3 pressionado!")
            elif mensagem == "4":
                print("Botão 4 pressionado!")
except KeyboardInterrupt:
    print("\nPrograma encerrado.")
finally:
    #Verifica a conexão serial
    arduino.close()