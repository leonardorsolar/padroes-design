import { CardItem } from './interface/card-item';
// este produto já pode fazer inversao de dependência
export class Product implements CardItem {

    constructor(public name: string, public price: number) {}

}