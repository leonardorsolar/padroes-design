// para enviar mensagem no Order precio delegar para classe Messaging
// para delegar: precisa injetar uma dependência no construtor de Order
export class Messaging {

    sendMessage(msg: string): void {
        console.log('Mensagem enviada:', msg)
    }

}