import { ProcolocoMensagem } from "../../dominio/interface/protocolo-mensagem";

export class Mensagem implements ProcolocoMensagem {

    enviarMessagem(msg: string): void {
        console.log('Mensagem enviada:', msg)
    }
}