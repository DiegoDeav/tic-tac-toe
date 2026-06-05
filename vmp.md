Ver un tablero 3x3
Dos jugadores juegan por turnos
Alternar turnos X|O
Mostrar de quien es el turno
Detectar ganador
Detectar empate
Bloquear el tablero cuando finalice la partida
Reiniciar la partida

2.0 

scoreboard para la proxima version o segunda iteracion

Done Definition
Todas las funcionalidades del MVP funcionan
No existen erorres visibles
es responsive
puede jugarse con mouse
puede jugarse con keyboard accesibilidad basica
contiene readme
esta publicado
tiene historial limpio de commits

Casos limite

Caso 1
Un jugador intenta jugar una celda ocupada
Que deberia pasar?

Caso 2
Ya existe un ganador.
Un jugador intenta seguir haciendo clic.
Que deberia pasar?

Caso 4
Se reinicia la partida.
Que debe reiniciarse exactamente?

tablero
turno
ganador
marcador

¿Todos?

¿Dónde almacenar el estado?
¿Qué información necesita el juego para existir?

Yo identifico al menos:

tablero
turno actual
ganador
juego terminado

Si mañana desaparece el DOM pero conservas esos datos...

¿Podrías reconstruir la partida?

¿Cuáles son realmente las combinaciones ganadoras?

filas
columnas
diagonales

¿Cuántas existen?

Intenta responder sin código.

¿Quién actualiza el DOM?

Game State

Responsable de:

tablero
turno
ganador
Render

Responsable de:

pintar interfaz
Event Handlers

Responsables de:

escuchar clics