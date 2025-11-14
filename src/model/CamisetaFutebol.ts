import { Camisa } from "./Camisa";

export class CamisetaFutebol extends Camisa {
    
    private _time: string;
    private _tamanho: string;

    constructor(id: number, nome: string, preco: number, quantidade: number, time: string, tamanho: string) {
        super(id, nome, 5, preco, quantidade);
        this._time = time;
        this._tamanho = tamanho;
    }

    public get time() {
        return this._time;
    }

    public set time(time: string) {
        this._time = time;
    }

    public get tamanho() {
        return this._tamanho;
    }

    public set tamanho(tamanho: string) {
        this._tamanho = tamanho;
    }

    public visualizar(): void {
        super.visualizar();
        console.log("Time: " + this._time);
        console.log("Tamanho: " + this._tamanho);
    }

}