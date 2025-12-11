function Log(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
    const original = descriptor.value;

    descriptor.value = function (...args: any[]) {
        console.log(`Вызван метод: ${propertyKey}`);
        return original.apply(this, args);
    };

    return descriptor;
}

class Calculator {
    @Log
    sum(a: number, b: number): number {
        return a + b;
    }
}

export function runTask1_Level1() {
    const calc = new Calculator();
    console.log("Результат:", calc.sum(5, 3));
}
