def registrar_visitantes():
    """
    Solicita y registra los nombres de los visitantes para cada sala.
    Luego, muestra una lista única de todos los visitantes y un resumen
    detallado de las salas visitadas por cada uno.
    """
    # Se usan conjuntos para registrar los visitantes de cada sala,
    # lo que garantiza que no haya nombres duplicados en cada lista.
    visitantes_sala1 = set()
    visitantes_sala2 = set()
    visitantes_sala3 = set()

    print("--- REGISTRO DE VISITANTES ---")

    # Solicita nombres para la sala 1
    print("\nIngrese los nombres de los visitantes de la Sala 1 (escriba 'fin' para terminar):")
    while True:
        nombre = input("Nombre: ").strip().capitalize()
        if nombre.lower() == 'fin':
            break
        visitantes_sala1.add(nombre)

    # Solicita nombres para la sala 2
    print("\nIngrese los nombres de los visitantes de la Sala 2 (escriba 'fin' para terminar):")
    while True:
        nombre = input("Nombre: ").strip().capitalize()
        if nombre.lower() == 'fin':
            break
        visitantes_sala2.add(nombre)

    # Solicita nombres para la sala 3
    print("\nIngrese los nombres de los visitantes de la Sala 3 (escriba 'fin' para terminar):")
    while True:
        nombre = input("Nombre: ").strip().capitalize()
        if nombre.lower() == 'fin':
            break
        visitantes_sala3.add(nombre)

    # Combina todos los conjuntos para obtener una lista única de todos los visitantes.
    # El operador '|' realiza la operación de unión, eliminando duplicados.
    visitantes_unicos = visitantes_sala1 | visitantes_sala2 | visitantes_sala3

    print("\n--- RESUMEN DE VISITAS ---")
    if not visitantes_unicos:
        print("No se registró ningún visitante.")
        return

    # Se usa un diccionario para almacenar los visitantes y las salas que han visitado.
    # Se recorre la lista única para verificar la presencia de cada visitante en cada sala.
    resumen_visitas = {}
    for nombre in visitantes_unicos:
        salas_visitadas = []
        if nombre in visitantes_sala1:
            salas_visitadas.append("Sala 1")
        if nombre in visitantes_sala2:
            salas_visitadas.append("Sala 2")
        if nombre in visitantes_sala3:
            salas_visitadas.append("Sala 3")
        resumen_visitas[nombre] = salas_visitadas

    # Imprime el resumen detallado
    for nombre, salas in sorted(resumen_visitas.items()):
        print(f"• {nombre}: ha visitado las salas {', '.join(salas)}")

    # Opcional: Imprime la lista única de visitantes, ordenada.
    lista_final_visitantes = sorted(list(visitantes_unicos))
    print("\n--- LISTA ÚNICA DE VISITANTES ---")
    for nombre in lista_final_visitantes:
        print(f"• {nombre}")

# Llama a la función principal para ejecutar el programa
registrar_visitantes()

