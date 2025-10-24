import java.util.Scanner;

public class ConvertidorTemperatura {
    
    public static void main(String[] args) {
        Scanner input = new Scanner(System.in);
        
        System.out.println("=== CONVERTIDOR DE TEMPERATURA ===");
        System.out.print("Ingrese el valor: ");
        double valor = input.nextDouble();
        
        System.out.println("Opciones:");
        System.out.println("1. Celsius a Fahrenheit");
        System.out.println("2. Fahrenheit a Celsius");
        System.out.println("3. Celsius a Kelvin");
        System.out.println("4. Kelvin a Celsius");
        System.out.println("5. Fahrenheit a Kelvin");
        System.out.println("6. Kelvin a Fahrenheit");
        
        System.out.print("Seleccione opción (1-6): ");
        int opcion = input.nextInt();
        
        convertir(valor, opcion);
        
        input.close();
    }
    
    public static void convertir(double valor, int opcion) {
        double resultado = 0;
        
        if (opcion == 1) {
            // Celsius a Fahrenheit
            resultado = (valor * 9.0/5.0) + 32;
            System.out.println(valor + "°C = " + resultado + "°F");
            
        } else if (opcion == 2) {
            // Fahrenheit a Celsius
            resultado = (valor - 32) * 5.0/9.0;
            System.out.println(valor + "°F = " + resultado + "°C");
            
        } else if (opcion == 3) {
            // Celsius a Kelvin
            resultado = valor + 273.15;
            System.out.println(valor + "°C = " + resultado + " K");
            
        } else if (opcion == 4) {
            // Kelvin a Celsius
            resultado = valor - 273.15;
            System.out.println(valor + " K = " + resultado + "°C");
            
        } else if (opcion == 5) {
            // Fahrenheit a Kelvin
            resultado = ((valor - 32) * 5.0/9.0) + 273.15;
            System.out.println(valor + "°F = " + resultado + " K");
            
        } else if (opcion == 6) {
            // Kelvin a Fahrenheit
            resultado = ((valor - 273.15) * 9.0/5.0) + 32;
            System.out.println(valor + " K = " + resultado + "°F");
            
        } else {
            System.out.println("Opción no válida");
        }
    }
}