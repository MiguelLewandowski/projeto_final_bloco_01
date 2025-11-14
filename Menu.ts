import readlinesync = require("readline-sync");
import { Camisa } from "./src/model/Camisa";
import { CamisetaFutebol } from "./src/model/CamisetaFutebol";
import { RegataBasquete } from "./src/model/RegataBasquete";

export function main() {

    let opcao: number;
    let camisas: Camisa[] = [];

    while (true) {

        console.log("*****************************************************");
        console.log("                                                     ");
        console.log("                Loja de Camisetas                    ");
        console.log("                                                     ");
        console.log("*****************************************************");
        console.log("                                                     ");
        console.log("            1 - Criar Camiseta                      ");
        console.log("            2 - Listar Camisetas                     ");
        console.log("            3 - Excluir Camiseta                     ");
        console.log("            4 - Atualizar Camiseta                   ");
        console.log("            5 - Procurar Camiseta                     ");
        console.log("            6 - Sair                                 ");
        console.log("                                                     ");
        console.log("*****************************************************");
        console.log("                                                     ");

        console.log("Entre com a opção desejada: ");
        opcao = readlinesync.questionInt("");

        if (opcao == 6) {
            console.log("\nLoja boa");
            sobre();
            process.exit(0);
        }

        switch (opcao) {
            case 1:
                console.log("\n\nCriar Camiseta\n\n");

                console.log("Escolha o tipo de camiseta:");
                console.log("1 - Camiseta de Futebol");
                console.log("2 - Regata de Basquete");
                let tipoCamiseta = readlinesync.questionInt("");

                console.log("\nDigite o ID da camiseta: ");
                let id = readlinesync.questionInt("");

                console.log("\nDigite o nome da camiseta: ");
                let nome = readlinesync.question("");

                console.log("\nDigite o preço: ");
                let preco = readlinesync.questionFloat("");

                console.log("\nDigite a quantidade: ");
                let quantidade = readlinesync.questionInt("");

                console.log("\nDigite o tamanho (P, M, G, GG): ");
                let tamanho = readlinesync.question("");

                if (tipoCamiseta == 1) {
                    console.log("\nDigite o time: ");
                    let time = readlinesync.question("");

                    let camiseta = new CamisetaFutebol(id, nome, preco, quantidade, time, tamanho);
                    camisas.push(camiseta);
                    console.log("\nCamiseta de Futebol criada!");
                } else {
                    console.log("\nDigite o jogador: ");
                    let jogador = readlinesync.question("");

                    let regata = new RegataBasquete(id, nome, preco, quantidade, jogador, tamanho);
                    camisas.push(regata);
                    console.log("\nRegata de Basquete criada!");
                }

                break;
            case 2:
                console.log("\n\nListar Camisetas\n\n");

                if (camisas.length === 0) {
                    console.log("Não há camisetas!");
                } else {
                    camisas.forEach(camisa => {
                        camisa.visualizar();
                    });
                }

                break;
            case 3:
                console.log("\n\nExcluir Camiseta\n\n");

                console.log("Digite o ID da camiseta: ");
                let idExcluir = readlinesync.questionInt("");

                let index = camisas.findIndex(c => c.id === idExcluir);

                if (index !== -1) {
                    camisas.splice(index, 1);
                    console.log("\nCamiseta excluída!");
                } else {
                    console.log("\nCamiseta não encontrada!");
                }

                break;
            case 4:
                console.log("\n\nAtualizar Camiseta\n\n");

                console.log("Digite o ID da camiseta: ");
                let idAtualizar = readlinesync.questionInt("");

                let camisaAtualizar = camisas.find(c => c.id === idAtualizar);

                if (camisaAtualizar) {
                    console.log("\nDigite o novo nome: ");
                    camisaAtualizar.nome = readlinesync.question("");

                    console.log("\nDigite o novo preço: ");
                    camisaAtualizar.preco = readlinesync.questionFloat("");

                    console.log("\nDigite a nova quantidade: ");
                    camisaAtualizar.quantidade = readlinesync.questionInt("");

                    console.log("\nCamiseta atualizada!");
                } else {
                    console.log("\nCamiseta não encontrada!");
                }

                break;
            case 5:
                console.log("\n\nProcurar Camiseta\n\n");

                console.log("Digite o ID da camiseta: ");
                let idProcurar = readlinesync.questionInt("");

                let camisaEncontrada = camisas.find(c => c.id === idProcurar);

                if (camisaEncontrada) {
                    camisaEncontrada.visualizar();
                } else {
                    console.log("\nCamiseta não encontrada!");
                }

                break;
            default:
                console.log("\nOpção Inválida!\n");

                break;
        }
    }

}

export function sobre(): void {
    console.log("\n*****************************************************");
    console.log("Projeto Desenvolvido por: ");
    console.log("Miguel Lewandowski");
    console.log("github.com/MiguelLewandowski");
    console.log("*****************************************************");
}
main();
