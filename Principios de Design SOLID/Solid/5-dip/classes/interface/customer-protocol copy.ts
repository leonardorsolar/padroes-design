// não devemos criar interfaces muito infladas
// outras classe irao implementar algo que não iria precisar
export interface CustomerProtocol {
    fistName: string,
    lastName: string,
    cpf: string,
    cnpj: string

}