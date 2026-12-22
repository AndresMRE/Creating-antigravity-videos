Para dejar tu voz limpia y con buen cuerpo en **Audacity**, aplica los filtros en este orden exacto sobre tu pista ya grabada:

### 1. Reducción de ruido (quitar el zumbido de fondo)

1. Con el mouse, **selecciona los 3 a 5 segundos de silencio** que dejaste al principio.
2. Ve al menú superior: **Efecto → Eliminación y reparación de ruido → Reducción de ruido**.
3. Haz clic en **Obtener perfil de ruido** (la ventana se cerrará).
4. Selecciona toda la pista con **`Ctrl + A`**.
5. Vuelve a **Efecto → Eliminación y reparación de ruido → Reducción de ruido** y ahora haz clic en **Aceptar**.
* Valores recomendados: Reducción de ruido **12 dB**, Sensibilidad **6.00**, Suavizado de frecuencia **3**.



### 2. Filtro de paso alto (quitar golpes de aire y vibraciones graves)

1. Con toda la pista seleccionada (`Ctrl + A`), ve a **Efecto → EQ y filtros → Filtro de paso alto**.
2. Configura:
* Frecuencia: **`80 Hz`**
* Caída: **`12 dB`** (por octava)


3. Haz clic en **Aplicar**. Esto limpia los ruidos sordos del escritorio o de la respiración sin afectar tu voz.

### 3. Compresor (emparejar partes bajas y altas)

Para que te funcione muy bien con tu voz, pon estos valores directamente en las perillas que ves en pantalla:

1. Ataque: 10ms a 20ms (los 3ms que ves por defecto son demasiado rápidos para voz y pueden sonar un poco artificiales).

2. Liberación: 150ms a 250ms (o déjalo en 100ms si hablas muy rápido, estilo Fireship).

3. Anticipación: 3ms (déjalo tal cual está).

4. Umbral: -18dB (en lugar de -12dB, así agarra mejor las partes bajas de tu voz).

5. Proporción: 3 (equivale a 3:1; si quieres la voz aún más pareja, 4 también funciona).

6. Ancho de rodilla: 6dB (déjalo como está para que la transición sea suave).

7. Ganancia de compensación: 3dB a 6dB (este control es el que recupera el volumen general; como tu audio se grabó algo bajito, 6dB te va a venir bien, y si lo ves muy alto lo bajas a 3dB).


8. Haz clic en **Aplicar**.

### 4. Normalizar (subir el volumen final al nivel ideal)

1. Con toda la pista seleccionada (`Ctrl + A`), ve a **Efecto → Volumen y compresión → Normalizar**.
2. Deja marcado **Normalizar amplitud de pico a** **`-1.0 dB`**.
3. Haz clic en **Aplicar**.

---

*Tip rápido:* Si vas a pasar el audio después por **Adobe Podcast Enhance Speech**, te conviene **saltarte los pasos 1, 2 y 3** y solo cortar errores + exportar el `.wav` crudo, porque la IA limpia mejor cuando no tiene filtros previos encima.