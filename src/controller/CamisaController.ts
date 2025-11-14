import { Camisa } from "../model/Camisa";
import { CamisaRepository } from "../repository/CamisaRepository";

export class CamisaController implements CamisaRepository {

    private listaCamisas: Array<Camisa> = new Array<Camisa>();
    id: number = 0;

    procurarPorId(id: number): void {
        let buscaCamisa = this.buscarNoArray(id);

        if (buscaCamisa != null) {
            buscaCamisa.visualizar();
        } else
            console.log("\nA Camisa com ID: " + id + " não foi encontrada!");
    }

    listarTodos(): void {
        for (let camisa of this.listaCamisas) {
            camisa.visualizar();
        };
    }

    cadastrar(camisa: Camisa): void {
        this.listaCamisas.push(camisa);
        console.log("\nA Camisa com ID: " + camisa.id + " foi criada com sucesso!");
    }

    atualizar(camisa: Camisa): void {
        let buscaCamisa = this.buscarNoArray(camisa.id);

        if (buscaCamisa != null) {
            this.listaCamisas[this.listaCamisas.indexOf(buscaCamisa)] = camisa;
            console.log("\nA Camisa com ID: " + camisa.id + " foi atualizada com sucesso!");
        } else
            console.log("\nA Camisa com ID: " + camisa.id + " não foi encontrada!");
    }

    deletar(id: number): void {
        let buscaCamisa = this.buscarNoArray(id);

        if (buscaCamisa != null) {
            this.listaCamisas.splice(this.listaCamisas.indexOf(buscaCamisa), 1);
            console.log("\nA Camisa com ID: " + id + " foi apagada com sucesso!");
        } else
            console.log("\nA Camisa com ID: " + id + " não foi encontrada!");
    }

    public vender(id: number, quantidade: number): void {
        let camisa = this.buscarNoArray(id);
        
        if (camisa != null) {
            if(camisa.vender(quantidade) == true)
                console.log("\nA venda da Camisa com ID: " + id + " foi efetuada com sucesso!");
        } else
            console.log("\nA Camisa com ID: " + id + " não foi encontrada!");
    }

    public comprar(id: number, quantidade: number): void {
        let camisa = this.buscarNoArray(id);
        
        if (camisa != null) {
            camisa.comprar(quantidade);
            console.log("\nA compra da Camisa com ID: " + id + " foi efetuada com sucesso!");
        } else
            console.log("\nA Camisa com ID: " + id + " não foi encontrada!");
    }

    public listarPorCategoria(categoria: number): void {
        let camisasFiltradas = this.listaCamisas.filter(camisa => camisa.categoria === categoria);
        
        if (camisasFiltradas.length > 0) {
            console.log("\nCamisas da categoria " + categoria + ":");
            for (let camisa of camisasFiltradas) {
                camisa.visualizar();
            }
        } else {
            console.log("\nNenhuma camisa encontrada para a categoria " + categoria);
        }
    }

    public gerarId(): number {
        return ++this.id;
    }

    public buscarNoArray(id: number): Camisa | null {
        for (let camisa of this.listaCamisas) {
            if (camisa.id === id)
                return camisa;
        }
        return null;
    }
}