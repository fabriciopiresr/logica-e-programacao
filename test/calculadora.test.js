const { somarDoisNumeros } = require('../src/calculadora');
const { expect } = require('chai');

//MOCHA: DESCRIBE - IT 
//CHAI: EXPECT
describe('Teste da Função de Soma', function () { //DESCRIBE: Agrupamento de testes OU SUITE DE TESTES
    
    //IT: Caso de teste
    it('A função deve ser capaz de somar dois números positivos', function () {
        // Coleta o resultado da função
        const resultadoDaSoma = somarDoisNumeros(5,3);

        // Verifica se o resultado é o esperado
        expect(resultadoDaSoma).to.equal(8);
        
    });

    it('A função deve ser capaz de somar um número positivo e outro negativo', function () {
              // Coleta o resultado da função
        const resultadoDaSoma = somarDoisNumeros(50, -15);

        // Verifica se o resultado é o esperado
        expect(resultadoDaSoma).to.equal(35);
        
    });
});