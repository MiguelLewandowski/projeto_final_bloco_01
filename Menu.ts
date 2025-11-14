import readlinesync = require("readline-sync");
import { Camisa } from "./src/model/Camisa";
import { CamisetaFutebol } from "./src/model/CamisetaFutebol";
import { RegataBasquete } from "./src/model/RegataBasquete";
import { CamisaController } from "./src/controller/CamisaController";

export function main() {

    let opcao: number;
    let camisaController = new CamisaController();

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
                    camisaController.cadastrar(camiseta);
                } else {
                    console.log("\nDigite o jogador: ");
                    let jogador = readlinesync.question("");

                    let regata = new RegataBasquete(id, nome, preco, quantidade, jogador, tamanho);
                    camisaController.cadastrar(regata);
                }

                break;
            case 2:
                console.log("\n\nListar Camisetas\n\n");
                camisaController.listarTodos();
                break;
            case 3:
                console.log("\n\nExcluir Camiseta\n\n");

                console.log("Digite o ID da camiseta: ");
                let idExcluir = readlinesync.questionInt("");

                camisaController.deletar(idExcluir);
                break;
            case 4:
                console.log("\n\nAtualizar Camiseta\n\n");

                console.log("Digite o ID da camiseta: ");
                let idAtualizar = readlinesync.questionInt("");

                let camisaEncontrada = camisaController.buscarNoArray(idAtualizar);

                if (camisaEncontrada) {
                    console.log("\nDigite o novo nome: ");
                    camisaEncontrada.nome = readlinesync.question("");

                    console.log("\nDigite o novo preço: ");
                    camisaEncontrada.preco = readlinesync.questionFloat("");

                    console.log("\nDigite a nova quantidade: ");
                    camisaEncontrada.quantidade = readlinesync.questionInt("");

                    camisaController.atualizar(camisaEncontrada);
                } else {
                    console.log("\nCamiseta não encontrada!");
                }

                break;
            case 5:
                console.log("\n\nProcurar Camiseta\n\n");

                console.log("Digite o ID da camiseta: ");
                let idProcurar = readlinesync.questionInt("");

                camisaController.procurarPorId(idProcurar);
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
