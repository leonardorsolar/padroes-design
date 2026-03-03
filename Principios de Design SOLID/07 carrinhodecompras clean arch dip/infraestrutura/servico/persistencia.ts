import { ProtocoloPersistencia } from "../../dominio/interface/protocolo-persistencia";

export class Persistencia implements ProtocoloPersistencia {

    salvarPedido(): void {
        console.log('Pedido salvo com sucesso')
    }
}