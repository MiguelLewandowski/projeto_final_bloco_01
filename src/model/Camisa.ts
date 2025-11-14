export abstract class Camisa {

    private _id: number;
    private _nome: string;
    private _categoria: number;
    private _preco: number;
    private _quantidade: number;

    constructor(id: number, nome: string, categoria: number, preco: number, quantidade: number) {
        this._id = id;
        this._nome = nome;
        this._categoria = categoria;
        this._preco = preco;
        this._quantidade = quantidade;
    }

    public get id() {
        return this._id;
    }

    public set id(id: number) {
        this._id = id;
    }

    public get nome() {
        return this._nome;
    }

    public set nome(nome: string) {
        this._nome = nome;
    }

    public get categoria() {
        return this._categoria;
    }

    public set categoria(categoria: number) {
        this._categoria = categoria;
    }

    public get preco() {
        return this._preco;
    }

    public set preco(preco: number) {
        this._preco = preco;
    }

    public get quantidade() {
        return this._quantidade;
    }

    public set quantidade(quantidade: number) {
        this._quantidade = quantidade;
    }

    public vender(quantidade: number): boolean {

        if (this._quantidade < quantidade) {
            console.log("\n Estoque Insuficiente!");
            return false;
        }

        this._quantidade = this._quantidade - quantidade;
        return true;
    }

    public comprar(quantidade: number): void {
        this._quantidade = this._quantidade + quantidade;
    }

    public visualizar(): void {

        let categoria: string = "";

        switch (this._categoria) {
            case 1:
                categoria = "Eletrônico";
                break;
            case 2:
                categoria = "Vestuário";
                break;
            case 3:
                categoria = "Casa";
                break;
        }

        console.log("\n\n*****************************************************");
        console.log("Dados do Produto:");
        console.log("*****************************************************");
        console.log("ID: " + this._id);
        console.log("Nome: " + this._nome);
        console.log("Categoria: " + categoria);
        console.log("Preço: R$" + this._preco.toFixed(2));
        console.log("Quantidade: " + this._quantidade);

    }

}

 