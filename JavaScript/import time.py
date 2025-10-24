import time

# Generar los primeros 34 números de Fibonacci
fibonacci = [0, 1]
for i in range(2, 34):
    siguiente = fibonacci[i-1] + fibonacci[i-2]
    fibonacci.append(siguiente)

print("¡Cuenta regresiva con Fibonacci!")
print("Empezando desde el número 34 de la secuencia...")

# Cuenta regresiva desde el índice 33 (número 34) hasta 0
for i in range(33, -1, -1):
    print(f"Posición {i+1}: {fibonacci[i]}")
    time.sleep(1)  # Pausa de 1 segundo entre números

print("¡Cuenta regresiva terminada!")