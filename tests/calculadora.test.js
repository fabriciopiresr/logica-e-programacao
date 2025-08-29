const { somarDoisNumeros } = require('../src/calculadora');

test('Deve retornar 5 ao somar 2 + 3', () => {
    const resultado = somarDoisNumeros(2, 3);
    expect(resultado).toBe(5);
});