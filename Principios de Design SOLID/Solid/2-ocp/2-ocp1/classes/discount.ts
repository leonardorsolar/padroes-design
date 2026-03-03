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



