// para enviar mensagem no Order precio delegar para classe Messaging
// para delegar: precisa injetar uma dependência no construtor de Order

import { MessagingProtocol } from "../../classes/interface/messaging-protocol";

export class Messaging implements MessagingProtocol {

    sendMessage(msg: string): void {
        console.log('Mensagem enviada:', msg)
    }

}