import { Camisa } from "../model/Camisa";

export interface CamisaRepository {
	 procurarPorId(id: number): void;
	 listarTodos(): void;
	 cadastrar(camisa: Camisa): void;
	 atualizar(camisa: Camisa): void;
	 deletar(id: number): void;
	 
	 vender(id: number, quantidade: number): void;
	 comprar(id: number, quantidade: number): void;
	 listarPorCategoria(categoria: number): void;
	 
}