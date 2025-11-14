import readlinesync = require("readline-sync");

export function main() {

    let opcao: number;

    while (true) {

        console.log("*****************************************************");
        console.log("                                                     ");
        console.log("                Loja                                 ");
        console.log("                                                     ");
        console.log("*****************************************************");
        console.log("                                                     ");
        console.log("            1 - Criar Produto                        ");
        console.log("            2 - Listar Produtos                      ");
        console.log("            3 - Excluir Produto                      ");
        console.log("            4 - Atualizar Produto                    ");
        console.log("            5 - Procurar Produto                     ");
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
                console.log("\n\nCriar Produto\n\n");

                break;
            case 2:
                console.log("\n\nListar Produtos\n\n");

                break;
            case 3:
                console.log("\n\nExcluir Produto\n\n");

                break;
            case 4:
                console.log("\n\nAtualizar Produto\n\n");

                break;
            case 5:
                console.log("\n\nProcurar Produto\n\n");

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