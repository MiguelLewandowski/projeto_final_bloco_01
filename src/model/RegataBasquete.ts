import { Camisa } from "./Camisa";

export class RegataBasquete extends Camisa {
    
    private _jogador: string;
    private _tamanho: string;

    constructor(id: number, nome: string, preco: number, quantidade: number, jogador: string, tamanho: string) {
        super(id, nome, 4, preco, quantidade);
        this._jogador = jogador;
        this._tamanho = tamanho;
    }

    public get jogador() {
        return this._jogador;
    }

    public set jogador(jogador: string) {
        this._jogador = jogador;
    }

    public get tamanho() {
        return this._tamanho;
    }

    public set tamanho(tamanho: string) {
        this._tamanho = tamanho;
    }

    public visualizar(): void {
        super.visualizar();
        console.log("Jogador: " + this._jogador);
        console.log("Tamanho: " + this._tamanho);
    }

}