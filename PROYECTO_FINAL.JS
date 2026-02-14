//Variables utiles 
//Precio base de la cotización, en quetzales, lo puede cambiar
var precio_base = 2000

//Valores de los recargos 
var edad_18 = 0.1 // 10%
var edad_25 = 0.2 // 20%
var edad_50 = 0.3 // 30%
var hijos_recargo = 0.2 // 20%


//Recargo
var recargo = 0
var recargo_total = 0

//Precio final 
var precio_final = 0

//Mensajes de alerta para ingresar datos 
var nombre = prompt("Ingrese su nombre, por favor")
var edad = prompt("¿Cuantos años tiene? Ingrese solamente números")

// Convertimos la edad a número para la validación inicial
var edad_numero = parseInt(edad)

// La persona debe ser mayor de edad (18 años o más)
if (edad_numero < 18) {
  alert("Lo sentimos, " + nombre + ". El asegurado debe ser mayor de edad para realizar la cotización.")
} else {
  // Si es mayor de edad, procedemos con el resto de las preguntas
  var casado = prompt("¿Está casado actualmente? si/no")
  
  // Comprobamos la edad del cónyuge, solamente si se está casado/a
  var edad_conyuge
  if ("SI" == casado.toUpperCase()) {
    edad_conyuge = prompt("¿Que edad tiene su esposo/a?")
  }

  var edad_conyuge_numero = 0
  // convirtiendo la edad del cónyuge si se esta casado/a
  if ("SI" == casado.toUpperCase()) {
    edad_conyuge_numero = parseInt(edad_conyuge)
  }

  var hijos = prompt("¿Tiene hijos o hijas? si/no")
  
  // Comprobamos la cantidad de hijos solamente si los tienen
  var cantidad_hijos_numero = 0

  /**
   * 1. convierta la cantidad de hijos a numero
   * En este apartado solicitamos la cantidad exacta de hijos y la convertimos de texto a un valor numérico.
   */
  if ("SI" == hijos.toUpperCase()) {
    var cantidad_hijos = prompt("¿Cuántos hijos tiene?")
    cantidad_hijos_numero = parseInt(cantidad_hijos)
  }

  // Aquí es donde debe de calcular los recargos y el valor final
  
  if (edad_numero >= 18 && edad_numero <= 24) {
    recargo = precio_base * edad_18
    recargo_total = recargo_total + recargo
  } else if (edad_numero >= 25 && edad_numero <= 49) {
    recargo = precio_base * edad_25
    recargo_total = recargo_total + recargo
  } else if (edad_numero >= 50) {
    recargo = precio_base * edad_50
    recargo_total = recargo_total + recargo
  }

  // 2. Recargo por la edad del conyuge
  if ("SI" == casado.toUpperCase()) {
    if (edad_conyuge_numero >= 18 && edad_conyuge_numero <= 24) {
      recargo = precio_base * edad_18
      recargo_total = recargo_total + recargo
    } else if (edad_conyuge_numero >= 25 && edad_conyuge_numero <= 49) {
      recargo = precio_base * edad_25
      recargo_total = recargo_total + recargo
    } else if (edad_conyuge_numero >= 50) {
      recargo = precio_base * edad_50
      recargo_total = recargo_total + recargo
    }
  }

   // 3. Recargo por la cantidad de hijos 
  if (cantidad_hijos_numero > 0) {
    // Calculamos el recargo multiplicando el 20% del precio base por la cantidad total de hijos
    recargo = (precio_base * hijos_recargo) * cantidad_hijos_numero
    recargo_total = recargo_total + recargo
  }

  // Cálculo del precio final sumando el base más los recargos acumulados
  precio_final = precio_base + recargo_total

  // Resultado Final
  alert("Resumen de cotización para: " + nombre)
  alert("El recargo total aplicado es de: Q." + recargo_total)
  alert("El precio final de su seguro es de: Q." + precio_final)
}