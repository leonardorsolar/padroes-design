export abstract class Discount {
    //constructor(public discount: number) {}
    protected discount = 0
    calculate(price: number): number {
        return price - price * this.discount
    }
}

export class FifthyWithDiscount extends Discount {
    protected readonly discount = 0.5
    

}

export class tennhyWithDiscount extends Discount {
    protected readonly discount = 0.1
    
}

export class NoDiscount extends Discount {
}

// tenha coerencia numa relação é um = comportamentos devem ser esperados da classe mae
// 1 metodo: violar a tipagem --- retorno diferente da base line
// 2 método: mudança do comportamento da subclasse mesmo funcionando
// não tem relação é um
// não está aplicando um comportamento da base class
// export class NoDiscount extends Discount {
//     calculate(price: number): number {
//         return price 
//     }
// }



