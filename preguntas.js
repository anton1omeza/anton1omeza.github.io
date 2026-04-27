const preguntas = [
    {
        pregunta: "¿Qué es un sistema técnico?",
        opciones: [
            { texto: "Conjunto de elementos que trabajan juntos para lograr un objetivo", correcta: true },
            { texto: "Un grupo de personas que trabajan en una oficina", correcta: false },
            { texto: "Un aparato eléctrico moderno", correcta: false },
            { texto: "Una máquina que funciona sola", correcta: false }
        ]
    },
    {
        pregunta: "¿Qué es un proceso técnico?",
        opciones: [
            { texto: "Serie de pasos ordenados para lograr un resultado", correcta: true },
            { texto: "Un aparato que transforma energía", correcta: false },
            { texto: "Un lugar donde se fabrican objetos", correcta: false },
            { texto: "Una herramienta especial", correcta: false }
        ]
    },
    {
        pregunta: "¿Qué es la energía?",
        opciones: [
            { texto: "Capacidad para realizar un trabajo o producir cambios", correcta: true },
            { texto: "La electricidad que usamos en casa", correcta: false },
            { texto: "El movimiento de las personas", correcta: false },
            { texto: "Una fuerza de las máquinas", correcta: false }
        ]
    },
    {
        pregunta: "¿Qué energía entra a un foco?",
        opciones: [
            { texto: "Eléctrica", correcta: true },
            { texto: "Térmica", correcta: false },
            { texto: "Mecánica", correcta: false },
            { texto: "Química", correcta: false }
        ]
    },
    {
        pregunta: "¿Qué energía sale de un foco?",
        opciones: [
            { texto: "Luminosa y térmica", correcta: true },
            { texto: "Eléctrica y mecánica", correcta: false },
            { texto: "Química y sonora", correcta: false },
            { texto: "Nuclear y magnética", correcta: false }
        ]
    },
    {
        pregunta: "¿Qué es transformación de energía?",
        opciones: [
            { texto: "Cambiar energía de una forma a otra", correcta: true },
            { texto: "La energía que se pierde", correcta: false },
            { texto: "La cantidad de energía que se gasta", correcta: false },
            { texto: "Crear energía nueva", correcta: false }
        ]
    },
    {
        pregunta: "¿Qué energía usa una licuadora?",
        opciones: [
            { texto: "Eléctrica", correcta: true },
            { texto: "Solar", correcta: false },
            { texto: "Eólica", correcta: false },
            { texto: "Geotérmica", correcta: false }
        ]
    },
    {
        pregunta: "¿Qué energía produce un ventilador?",
        opciones: [
            { texto: "Mecánica (movimiento)", correcta: true },
            { texto: "Luminosa", correcta: false },
            { texto: "Química", correcta: false },
            { texto: "Nuclear", correcta: false }
        ]
    },
    {
        pregunta: "¿Qué es energía desperdiciada?",
        opciones: [
            { texto: "Energía que se pierde sin servir para lo que queremos", correcta: true },
            { texto: "Energía que guardamos para después", correcta: false },
            { texto: "Energía que regalamos", correcta: false },
            { texto: "Energía que se transforma", correcta: false }
        ]
    },
    {
        pregunta: "¿Cuál es un ejemplo de sistema técnico?",
        opciones: [
            { texto: "Una estufa que cocina alimentos", correcta: true },
            { texto: "Un árbol que crece", correcta: false },
            { texto: "El viento que sopla", correcta: false },
            { texto: "Un animal que camina", correcta: false }
        ]
    },
    {
        pregunta: "¿Qué energía se transforma en un celular?",
        opciones: [
            { texto: "Química de la batería en eléctrica", correcta: true },
            { texto: "Solar en mecánica", correcta: false },
            { texto: "Térmica en luminosa", correcta: false },
            { texto: "Eólica en química", correcta: false }
        ]
    },
    {
        pregunta: "¿Por qué es importante ahorrar energía?",
        opciones: [
            { texto: "Para cuidar el planeta y no desperdiciar recursos", correcta: true },
            { texto: "Para que las máquinas duren menos", correcta: false },
            { texto: "Para gastar más dinero", correcta: false },
            { texto: "Para usar más aparatos", correcta: false }
        ]
    },
    {
        pregunta: "¿Qué es una fuente de energía renovable?",
        opciones: [
            { texto: "Energía solar", correcta: true },
            { texto: "Gasolina", correcta: false },
            { texto: "Carbón", correcta: false },
            { texto: "Petróleo", correcta: false }
        ]
    },
    {
        pregunta: "¿Qué es una fuente de energía no renovable?",
        opciones: [
            { texto: "Petróleo", correcta: true },
            { texto: "Viento", correcta: false },
            { texto: "Agua", correcta: false },
            { texto: "Sol", correcta: false }
        ]
    },
    {
        pregunta: "¿Qué energía usa un automóvil de gasolina?",
        opciones: [
            { texto: "Química", correcta: true },
            { texto: "Eléctrica", correcta: false },
            { texto: "Solar", correcta: false },
            { texto: "Eólica", correcta: false }
        ]
    },
    {
        pregunta: "¿Qué energía usa un coche eléctrico?",
        opciones: [
            { texto: "Eléctrica", correcta: true },
            { texto: "Gasolina", correcta: false },
            { texto: "Diesel", correcta: false },
            { texto: "Gas natural", correcta: false }
        ]
    },
    {
        pregunta: "¿Qué es un recurso natural?",
        opciones: [
            { texto: "Cosas que provee la naturaleza como agua y minerales", correcta: true },
            { texto: "Los materiales que se compran", correcta: false },
            { texto: "Los materiales que se fabrican", correcta: false },
            { texto: "Los productos importados", correcta: false }
        ]
    },
    {
        pregunta: "¿Qué pasa si la energía no se transforma correctamente?",
        opciones: [
            { texto: "El sistema puede fallar", correcta: true },
            { texto: "Funciona mejor", correcta: false },
            { texto: "No pasa nada", correcta: false },
            { texto: "Se vuelve más eficiente", correcta: false }
        ]
    },
    {
        pregunta: "¿Qué energía entra a una computadora?",
        opciones: [
            { texto: "Eléctrica", correcta: true },
            { texto: "Mecánica", correcta: false },
            { texto: "Térmica", correcta: false },
            { texto: "Química", correcta: false }
        ]
    },
    {
        pregunta: "¿Qué es eficiencia energética?",
        opciones: [
            { texto: "Usar menos energía para el mismo resultado", correcta: true },
            { texto: "Usar más energía siempre", correcta: false },
            { texto: "No usar energía nunca", correcta: false },
            { texto: "Gastar energía sin control", correcta: false }
        ]
    },
    {
        pregunta: "¿En qué parte del proceso se usa energía?",
        opciones: [
            { texto: "En todas las etapas", correcta: true },
            { texto: "Solo al inicio", correcta: false },
            { texto: "Solo en ventas", correcta: false },
            { texto: "Solo al final", correcta: false }
        ]
    },
    {
        pregunta: "¿Qué provoca el uso excesivo de energía?",
        opciones: [
            { texto: "Aumento de gastos", correcta: true },
            { texto: "Menor costo", correcta: false },
            { texto: "Mayor organización", correcta: false },
            { texto: "Mejor calidad", correcta: false }
        ]
    },
    {
        pregunta: "¿Qué acción ayuda a ahorrar energía?",
        opciones: [
            { texto: "Apagar equipos que no se usan", correcta: true },
            { texto: "Dejar todo encendido", correcta: false },
            { texto: "Usar máquinas sin control", correcta: false },
            { texto: "Trabajar más tiempo", correcta: false }
        ]
    },
    {
        pregunta: "¿Por qué es importante controlar el uso de energía?",
        opciones: [
            { texto: "Para evitar desperdicios", correcta: true },
            { texto: "Para gastar más", correcta: false },
            { texto: "Para trabajar menos", correcta: false },
            { texto: "Para usar más máquinas", correcta: false }
        ]
    },
    {
        pregunta: "¿Qué ocurre si no se planea el uso de energía?",
        opciones: [
            { texto: "Hay desorden y desperdicio", correcta: true },
            { texto: "Mejora el proceso", correcta: false },
            { texto: "Aumenta la calidad", correcta: false },
            { texto: "No pasa nada", correcta: false }
        ]
    },
    {
        pregunta: "¿Cuál es un ejemplo de mal uso de energía?",
        opciones: [
            { texto: "Dejar equipos encendidos sin uso", correcta: true },
            { texto: "Apagar luces", correcta: false },
            { texto: "Organizar horarios", correcta: false },
            { texto: "Revisar máquinas", correcta: false }
        ]
    },
    {
        pregunta: "¿Qué permite la energía en los procesos?",
        opciones: [
            { texto: "Transformar materiales", correcta: true },
            { texto: "Decorar productos", correcta: false },
            { texto: "Guardar información", correcta: false },
            { texto: "Vender más", correcta: false }
        ]
    },
    {
        pregunta: "¿Qué afecta el mal uso de energía?",
        opciones: [
            { texto: "El costo y la eficiencia", correcta: true },
            { texto: "Solo el producto", correcta: false },
            { texto: "Solo el tiempo", correcta: false },
            { texto: "Nada", correcta: false }
        ]
    },
    {
        pregunta: "¿Qué significa desperdiciar energía?",
        opciones: [
            { texto: "Usarla sin necesidad", correcta: true },
            { texto: "Usarla correctamente", correcta: false },
            { texto: "Ahorrarla", correcta: false },
            { texto: "Medirla", correcta: false }
        ]
    },
    {
        pregunta: "¿Qué acción muestra responsabilidad en el uso de energía?",
        opciones: [
            { texto: "Apagar lo que no se usa", correcta: true },
            { texto: "Dejar todo encendido", correcta: false },
            { texto: "No revisar consumo", correcta: false },
            { texto: "Usar energía sin control", correcta: false }
        ]
    }
];