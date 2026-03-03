import { CardItem } from "./card-item";

export interface ShoppingCartProtocol {
    items:Readonly<CardItem[]>
    //get items():Readonly<Product[]> isso aqui é um atributo

    addItem (item: CardItem): void
    removeItem (index: number): void 
    total(): number 
    totalWithDicount(): number 
    isEmpty(): boolean 
    clear(): void 

}