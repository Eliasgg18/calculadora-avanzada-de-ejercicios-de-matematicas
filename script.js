// ===== Calculadora de ejercicios de matemáticas =====
// Cada ejercicio es un objeto con sus campos y una función "calcular"
// que devuelve las líneas del procedimiento y el resultado.

// ---------- Funciones de ayuda ----------

// Redondea a 4 decimales y quita ceros sobrantes (0.1+0.2 -> 0.3)
function fmt(numero) {
  return String(Number(numero.toFixed(4)));
}

function positivo(valor, nombre) {
  if (!(valor > 0)) throw new Error(nombre + " debe ser mayor que 0.");
}

function entero(valor, nombre) {
  if (!Number.isInteger(valor)) throw new Error(nombre + " debe ser un número entero.");
}

// Menor divisor de n (si n es primo, devuelve n)
function menorDivisor(n) {
  for (let i = 2; i * i <= n; i++) {
    if (n % i === 0) return i;
  }
  return n;
}

// ---------- Lista de ejercicios ----------

const ejercicios = [
  // ----- Área y perímetro -----
  {
    id: "cuadrado",
    grupo: "Área y perímetro",
    nombre: "Cuadrado",
    descripcion: "Área = lado² · Perímetro = 4 × lado",
    campos: [{ id: "lado", etiqueta: "Lado" }],
    calcular({ lado }) {
      positivo(lado, "El lado");
      return [
        "Área = " + lado + "² = " + fmt(lado ** 2),
        "Perímetro = 4 × " + lado + " = " + fmt(4 * lado),
      ];
    },
  },
  {
    id: "rectangulo",
    grupo: "Área y perímetro",
    nombre: "Rectángulo",
    descripcion: "Área = base × altura · Perímetro = 2 × (base + altura)",
    campos: [
      { id: "base", etiqueta: "Base" },
      { id: "altura", etiqueta: "Altura" },
    ],
    calcular({ base, altura }) {
      positivo(base, "La base");
      positivo(altura, "La altura");
      return [
        "Área = " + base + " × " + altura + " = " + fmt(base * altura),
        "Perímetro = 2 × (" + base + " + " + altura + ") = " + fmt(2 * (base + altura)),
      ];
    },
  },
  {
    id: "triangulo",
    grupo: "Área y perímetro",
    nombre: "Triángulo",
    descripcion: "Área = (base × altura) ÷ 2 · Perímetro = suma de los 3 lados",
    campos: [
      { id: "base", etiqueta: "Base" },
      { id: "altura", etiqueta: "Altura" },
      { id: "lado2", etiqueta: "Segundo lado" },
      { id: "lado3", etiqueta: "Tercer lado" },
    ],
    calcular({ base, altura, lado2, lado3 }) {
      positivo(base, "La base");
      positivo(altura, "La altura");
      positivo(lado2, "El segundo lado");
      positivo(lado3, "El tercer lado");
      return [
        "Área = (" + base + " × " + altura + ") ÷ 2 = " + fmt((base * altura) / 2),
        "Perímetro = " + base + " + " + lado2 + " + " + lado3 + " = " + fmt(base + lado2 + lado3),
      ];
    },
  },
  {
    id: "circulo",
    grupo: "Área y perímetro",
    nombre: "Círculo",
    descripcion: "Área = π × radio² · Circunferencia = 2 × π × radio",
    campos: [{ id: "radio", etiqueta: "Radio" }],
    calcular({ radio }) {
      positivo(radio, "El radio");
      return [
        "Área = π × " + radio + "² = " + fmt(Math.PI * radio ** 2),
        "Circunferencia = 2 × π × " + radio + " = " + fmt(2 * Math.PI * radio),
      ];
    },
  },

  // ----- Ecuación cuadrática -----
  {
    id: "cuadratica",
    grupo: "Álgebra",
    nombre: "Ecuación cuadrática (ax² + bx + c = 0)",
    descripcion: "x = (−b ± √(b² − 4ac)) ÷ 2a",
    campos: [
      { id: "a", etiqueta: "a" },
      { id: "b", etiqueta: "b" },
      { id: "c", etiqueta: "c" },
    ],
    calcular({ a, b, c }) {
      if (a === 0) throw new Error("El valor de a no puede ser 0 (no sería una ecuación cuadrática).");
      const d = b * b - 4 * a * c;
      const lineas = ["Discriminante = b² − 4ac = " + fmt(d)];
      if (d > 0) {
        const x1 = (-b + Math.sqrt(d)) / (2 * a);
        const x2 = (-b - Math.sqrt(d)) / (2 * a);
        lineas.push("Dos soluciones reales distintas:");
        lineas.push("x₁ = " + fmt(x1) + " · x₂ = " + fmt(x2));
      } else if (d === 0) {
        lineas.push("Una solución real (doble):");
        lineas.push("x = " + fmt(-b / (2 * a)));
      } else {
        const parteReal = -b / (2 * a);
        const parteImaginaria = Math.sqrt(-d) / (2 * Math.abs(a));
        lineas.push("No hay soluciones reales. Soluciones complejas:");
        lineas.push("x = " + fmt(parteReal) + " ± " + fmt(parteImaginaria) + "i");
      }
      return lineas;
    },
  },

  // ----- Porcentajes -----
  {
    id: "porcentaje",
    grupo: "Porcentajes y descuentos",
    nombre: "Porcentaje de un número",
    descripcion: "Resultado = (porcentaje ÷ 100) × número",
    campos: [
      { id: "porcentaje", etiqueta: "Porcentaje (%)" },
      { id: "numero", etiqueta: "Número" },
    ],
    calcular({ porcentaje, numero }) {
      return [
        "(" + porcentaje + " ÷ 100) × " + numero + " = " + fmt((porcentaje / 100) * numero),
      ];
    },
  },
  {
    id: "descuento",
    grupo: "Porcentajes y descuentos",
    nombre: "Descuento",
    descripcion: "Ahorro = precio × % ÷ 100 · Precio final = precio − ahorro",
    campos: [
      { id: "precio", etiqueta: "Precio original" },
      { id: "porcentaje", etiqueta: "Descuento (%)" },
    ],
    calcular({ precio, porcentaje }) {
      positivo(precio, "El precio");
      if (porcentaje < 0 || porcentaje > 100) throw new Error("El descuento debe estar entre 0 y 100.");
      const ahorro = (precio * porcentaje) / 100;
      return [
        "Ahorro = " + precio + " × " + porcentaje + " ÷ 100 = " + fmt(ahorro),
        "Precio final = " + precio + " − " + fmt(ahorro) + " = " + fmt(precio - ahorro),
      ];
    },
  },
  {
    id: "aumento",
    grupo: "Porcentajes y descuentos",
    nombre: "Aumento porcentual (ej. IVA)",
    descripcion: "Aumento = precio × % ÷ 100 · Precio final = precio + aumento",
    campos: [
      { id: "precio", etiqueta: "Precio original" },
      { id: "porcentaje", etiqueta: "Aumento (%)" },
    ],
    calcular({ precio, porcentaje }) {
      positivo(precio, "El precio");
      if (porcentaje < 0) throw new Error("El aumento no puede ser negativo.");
      const aumento = (precio * porcentaje) / 100;
      return [
        "Aumento = " + precio + " × " + porcentaje + " ÷ 100 = " + fmt(aumento),
        "Precio final = " + precio + " + " + fmt(aumento) + " = " + fmt(precio + aumento),
      ];
    },
  },

  // ----- Números -----
  {
    id: "promedio",
    grupo: "Números",
    nombre: "Promedio",
    descripcion: "Promedio = suma de los números ÷ cantidad de números",
    campos: [
      {
        id: "lista",
        etiqueta: "Números (separados por coma o espacio; usa punto para decimales)",
        tipo: "texto",
        placeholder: "Ej: 3.5, 4, 2.8, 5",
      },
    ],
    calcular({ lista }) {
      const numeros = lista.split(/[\s,;]+/).filter(Boolean).map(Number);
      if (numeros.length === 0 || numeros.some(Number.isNaN)) {
        throw new Error("Escribe solo números separados por coma o espacio.");
      }
      const suma = numeros.reduce((total, n) => total + n, 0);
      return [
        "Suma = " + fmt(suma),
        "Cantidad = " + numeros.length,
        "Promedio = " + fmt(suma) + " ÷ " + numeros.length + " = " + fmt(suma / numeros.length),
      ];
    },
  },
  {
    id: "parimpar",
    grupo: "Números",
    nombre: "Par o impar",
    descripcion: "Un número es par si al dividirlo entre 2 el residuo es 0",
    campos: [{ id: "n", etiqueta: "Número entero" }],
    calcular({ n }) {
      entero(n, "El número");
      const residuo = Math.abs(n % 2);
      return [
        n + " ÷ 2 deja residuo " + residuo,
        "El " + n + " es " + (residuo === 0 ? "PAR" : "IMPAR"),
      ];
    },
  },
  {
    id: "factorial",
    grupo: "Números",
    nombre: "Factorial",
    descripcion: "n! = n × (n−1) × (n−2) × … × 1  (y 0! = 1)",
    campos: [{ id: "n", etiqueta: "Número entero (0 a 100)" }],
    calcular({ n }) {
      entero(n, "El número");
      if (n < 0 || n > 100) throw new Error("Escribe un número entre 0 y 100.");
      let resultado = 1n; // BigInt para que no se pierdan dígitos
      for (let i = 2n; i <= BigInt(n); i++) resultado *= i;
      return [n + "! = " + resultado.toString()];
    },
  },
  {
    id: "primo",
    grupo: "Números",
    nombre: "Número primo",
    descripcion: "Un número primo solo se puede dividir entre 1 y entre sí mismo",
    campos: [{ id: "n", etiqueta: "Número entero (mínimo 2)" }],
    calcular({ n }) {
      entero(n, "El número");
      if (n < 2 || n > 1e12) throw new Error("Escribe un número entre 2 y 1.000.000.000.000.");
      const divisor = menorDivisor(n);
      if (divisor === n) return ["El " + n + " es PRIMO"];
      return [
        "El " + n + " NO es primo",
        "Es divisible entre " + divisor + " (" + n + " ÷ " + divisor + " = " + n / divisor + ")",
      ];
    },
  },
];

// ===== Interfaz =====

const selectEjercicio = document.getElementById("ejercicio");
const descripcion = document.getElementById("descripcion");
const contenedorCampos = document.getElementById("campos");
const formulario = document.getElementById("formulario");
const resultado = document.getElementById("resultado");
const botonLimpiar = document.getElementById("limpiar");

function llenarSelect() {
  const grupos = {};
  ejercicios.forEach(function (ej) {
    if (!grupos[ej.grupo]) {
      grupos[ej.grupo] = document.createElement("optgroup");
      grupos[ej.grupo].label = ej.grupo;
      selectEjercicio.appendChild(grupos[ej.grupo]);
    }
    const opcion = document.createElement("option");
    opcion.value = ej.id;
    opcion.textContent = ej.nombre;
    grupos[ej.grupo].appendChild(opcion);
  });
}

function ejercicioActual() {
  return ejercicios.find(function (ej) {
    return ej.id === selectEjercicio.value;
  });
}

function mostrarCampos() {
  const ej = ejercicioActual();
  descripcion.textContent = ej.descripcion;
  contenedorCampos.innerHTML = "";
  resultado.innerHTML = "";

  ej.campos.forEach(function (campo) {
    const caja = document.createElement("div");
    caja.className = "campo" + (ej.campos.length === 1 || campo.tipo === "texto" ? " ancho" : "");

    const etiqueta = document.createElement("label");
    etiqueta.htmlFor = "campo-" + campo.id;
    etiqueta.textContent = campo.etiqueta;

    const entrada = document.createElement("input");
    entrada.id = "campo-" + campo.id;
    if (campo.tipo === "texto") {
      entrada.type = "text";
      entrada.placeholder = campo.placeholder || "";
    } else {
      entrada.type = "number";
      entrada.step = "any";
    }

    caja.appendChild(etiqueta);
    caja.appendChild(entrada);
    contenedorCampos.appendChild(caja);
  });
}

function mostrarResultado(lineas, esError) {
  resultado.innerHTML = "";
  const caja = document.createElement("div");
  caja.className = esError ? "error" : "ok";
  lineas.forEach(function (linea) {
    const p = document.createElement("p");
    p.textContent = linea;
    caja.appendChild(p);
  });
  resultado.appendChild(caja);
}

formulario.addEventListener("submit", function (e) {
  e.preventDefault();
  const ej = ejercicioActual();
  const valores = {};

  for (const campo of ej.campos) {
    const texto = document.getElementById("campo-" + campo.id).value.trim();
    if (texto === "") {
      mostrarResultado(["Completa todos los campos."], true);
      return;
    }
    valores[campo.id] = campo.tipo === "texto" ? texto : Number(texto);
  }

  try {
    mostrarResultado(ej.calcular(valores), false);
  } catch (error) {
    mostrarResultado([error.message], true);
  }
});

botonLimpiar.addEventListener("click", mostrarCampos);
selectEjercicio.addEventListener("change", mostrarCampos);

llenarSelect();
mostrarCampos();
