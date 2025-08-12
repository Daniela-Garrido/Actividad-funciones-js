// Función 1: Sumatoria desde 1 hasta n
function sumatoriaHastaN(n) {
    if (n >= 100 || !Number.isInteger(n)) {
        return "El número debe ser un entero menor que 100";
    }
    let suma = 0;
    for (let i = 1; i <= n; i++) {
        suma += i;
    }
    return suma;
}

// Función 2: Verificar si un número es primo
function esPrimo(num) {
    if (num <= 1) return false;
    if (num === 2) return true;
    if (num % 2 === 0) return false;

    for (let i = 3; i <= Math.sqrt(num); i += 2) {
        if (num % i === 0) return false;
    }
    return true;
}

// Función 3: Cuenta regresiva desde n
function cuentaRegresiva(n) {
    if (n >= 100 || !Number.isInteger(n)) {
        return "El número debe ser un entero menor que 100";
    }
    let resultado = [];
    for (let i = n; i >= 1; i--) {
        resultado.push(i);
    }
    return resultado.join(', ');
}

// Función 4: Sumatoria de números pares en un rango
function sumatoriaPares(n) {
    if (n <= 10 || n >= 1000 || !Number.isInteger(n)) {
        return "El número debe ser un entero mayor que 10 y menor que 1000";
    }
    let suma = 0;
    for (let i = 2; i <= n; i += 2) {
        suma += i;
    }
    return suma;
}

// Función 5: Tabla de multiplicar hasta el 12
function tablaMultiplicar(n) {
    let resultado = '';
    for (let i = 1; i <= 12; i++) {
        resultado += `${n} x ${i} = ${n * i}<br>`;
    }
    return resultado;
}

// Función 6: Ordenar un arreglo de números
function ordenarArreglo(arreglo) {
    return arreglo.sort((a, b) => a - b);
}

// Funciones para ejecutar desde la interfaz
function ejecutarSumatoria() {
    const input = document.getElementById('sumatoria-input');
    const resultDiv = document.getElementById('sumatoria-result');
    const n = parseInt(input.value);

    if (isNaN(n)) {
        resultDiv.innerHTML = "Por favor ingrese un número válido";
        return;
    }

    resultDiv.innerHTML = `La sumatoria desde 1 hasta ${n} es: ${sumatoriaHastaN(n)}`;
}

function ejecutarPrimo() {
    const input = document.getElementById('primo-input');
    const resultDiv = document.getElementById('primo-result');
    const num = parseInt(input.value);

    if (isNaN(num)) {
        resultDiv.innerHTML = "Por favor ingrese un número válido";
        return;
    }

    resultDiv.innerHTML = esPrimo(num) ? `${num} es un número primo` : `${num} no es un número primo`;
}

function ejecutarRegresiva() {
    const input = document.getElementById('regresiva-input');
    const resultDiv = document.getElementById('regresiva-result');
    const n = parseInt(input.value);

    if (isNaN(n)) {
        resultDiv.innerHTML = "Por favor ingrese un número válido";
        return;
    }

    resultDiv.innerHTML = cuentaRegresiva(n);
}

function ejecutarPares() {
    const input = document.getElementById('pares-input');
    const resultDiv = document.getElementById('pares-result');
    const n = parseInt(input.value);

    if (isNaN(n)) {
        resultDiv.innerHTML = "Por favor ingrese un número válido";
        return;
    }

    resultDiv.innerHTML = `La sumatoria de números pares hasta ${n} es: ${sumatoriaPares(n)}`;
}

function ejecutarTabla() {
    const input = document.getElementById('tabla-input');
    const resultDiv = document.getElementById('tabla-result');
    const n = parseInt(input.value);

    if (isNaN(n)) {
        resultDiv.innerHTML = "Por favor ingrese un número válido";
        return;
    }

    resultDiv.innerHTML = tablaMultiplicar(n);
}

function ejecutarOrdenar() {
    const input = document.getElementById('arreglo-input');
    const resultDiv = document.getElementById('arreglo-result');
    const entrada = input.value;

    if (!entrada.trim()) {
        resultDiv.innerHTML = "Por favor ingrese números separados por comas";
        return;
    }

    try {
        const arreglo = entrada.split(',').map(item => parseInt(item.trim()));
        if (arreglo.some(isNaN)) {
            throw new Error("Algunos valores no son números");
        }

        const arregloOrdenado = ordenarArreglo(arreglo);
        resultDiv.innerHTML = `Arreglo ordenado: [${arregloOrdenado.join(', ')}]`;
    } catch (error) {
        resultDiv.innerHTML = "Error: " + error.message;
    }
}