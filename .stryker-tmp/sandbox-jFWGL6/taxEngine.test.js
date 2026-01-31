// @ts-nocheck
const { calculateTax } = require('./taxEngine');

describe('Pruebas de Unidad - Motor de Impuestos', () => {

    test('TC1: Límite Exacto Superior', () => {
        const result = calculateTax(200000, 'COMPANY');
        expect(result).toBe(45000);
    });

    test('TC2: Precisión Decimal', () => {
        const result = calculateTax(333333.34, 'INDIVIDUAL');
        expect(result).toBe(45000);
    });

    test('TC3: Inyección de String', () => {
        const result = calculateTax('1000', 'INDIVIDUAL');
        expect(result).toBe(150);
    });

    test('TC4: Tipo de Entidad Inválido', () => {
        expect(() => calculateTax(100, 'ALIEN')).toThrow();
    });

    test('TC5: Consistencia de Estado', () => {
        for (let i = 0; i < 100; i++) {
            expect(calculateTax(100, 'INDIVIDUAL')).toBe(15);
        }
    });

});
