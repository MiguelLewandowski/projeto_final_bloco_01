import { Camisa } from "../model/Camisa";
import { CamisaRepository } from "../repository/CamisaRepository";

export class CamisaController implements CamisaRepository {

    private listaCamisas: Array<Camisa> = new Array<Camisa>();
    id: number = 0;

    procurarPorId(id: number): void {
        try {
            let buscaCamisa = this.buscarNoArray(id);

            if (buscaCamisa != null) {
                buscaCamisa.visualizar();
            } else
                console.log("\nA Camisa com ID: " + id + " não foi encontrada!");
        } catch (error) {
            console.log("\nErro ao procurar camisa: " + error);
        }
    }

    listarTodos(): void {
        try {
            for (let camisa of this.listaCamisas) {
                camisa.visualizar();
            };
        } catch (error) {
            console.log("\nErro ao listar camisas: " + error);
        }
    }

    cadastrar(camisa: Camisa): void {
        try {
            if (camisa.id <= 0) {
                throw new Error("ID da camisa deve ser maior que zero");
            }
            
            this.listaCamisas.push(camisa);
            console.log("\nA Camisa com ID: " + camisa.id + " foi criada com sucesso!");
        } catch (error) {
            console.log("\nErro ao cadastrar camisa: " + error);
        }
    }

    atualizar(camisa: Camisa): void {
        try {
            let buscaCamisa = this.buscarNoArray(camisa.id);

            if (buscaCamisa != null) {
                this.listaCamisas[this.listaCamisas.indexOf(buscaCamisa)] = camisa;
                console.log("\nA Camisa com ID: " + camisa.id + " foi atualizada com sucesso!");
            } else
                console.log("\nA Camisa com ID: " + camisa.id + " não foi encontrada!");
        } catch (error) {
            console.log("\nErro ao atualizar camisa: " + error);
        }
    }

    deletar(id: number): void {
        try {
            let buscaCamisa = this.buscarNoArray(id);

            if (buscaCamisa != null) {
                this.listaCamisas.splice(this.listaCamisas.indexOf(buscaCamisa), 1);
                console.log("\nA Camisa com ID: " + id + " foi apagada com sucesso!");
            } else
                console.log("\nA Camisa com ID: " + id + " não foi encontrada!");
        } catch (error) {
            console.log("\nErro ao deletar camisa: " + error);
        }
    }

    public vender(id: number, quantidade: number): void {
        try {
            if (quantidade <= 0) {
                throw new Error("Quantidade deve ser maior que zero");
            }
            
            let camisa = this.buscarNoArray(id);
            
            if (camisa != null) {
                if(camisa.vender(quantidade) == true)
                    console.log("\nA venda da Camisa com ID: " + id + " foi efetuada com sucesso!");
            } else
                console.log("\nA Camisa com ID: " + id + " não foi encontrada!");
        } catch (error) {
            console.log("\nErro ao vender camisa: " + error);
        }
    }

    public comprar(id: number, quantidade: number): void {
        try {
            if (quantidade <= 0) {
                throw new Error("Quantidade deve ser maior que zero");
            }
            
            let camisa = this.buscarNoArray(id);
            
            if (camisa != null) {
                camisa.comprar(quantidade);
                console.log("\nA compra da Camisa com ID: " + id + " foi efetuada com sucesso!");
            } else
                console.log("\nA Camisa com ID: " + id + " não foi encontrada!");
        } catch (error) {
            console.log("\nErro ao comprar camisa: " + error);
        }
    }

    public listarPorCategoria(categoria: number): void {
        try {
            let camisasFiltradas = this.listaCamisas.filter(camisa => camisa.categoria === categoria);
            
            if (camisasFiltradas.length > 0) {
                console.log("\nCamisas da categoria " + categoria + ":");
                for (let camisa of camisasFiltradas) {
                    camisa.visualizar();
                }
            } else {
                console.log("\nNenhuma camisa encontrada para a categoria " + categoria);
            }
        } catch (error) {
            console.log("\nErro ao listar por categoria: " + error);
        }
    }

    public gerarId(): number {
        return ++this.id;
    }

    public buscarNoArray(id: number): Camisa | null {
        try {
            for (let camisa of this.listaCamisas) {
                if (camisa.id === id)
                    return camisa;
            }
            return null;
        } catch (error) {
            console.log("\nErro ao buscar camisa: " + error);
            return null;
        }
    }
}