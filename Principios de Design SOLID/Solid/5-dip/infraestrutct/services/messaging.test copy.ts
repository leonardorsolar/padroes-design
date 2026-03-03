import { Messaging } from './messaging'

const createSuv = () => {
    return new Messaging()
}

describe('Persistency ', () => {
   //afterEach(() => jest.clearAllMocks())

    it('should return undefined', () => {
       // padrao de teste - System under test
       const sut = createSuv()
        expect(sut.sendMessage('teste')).toBeUndefined()
    })

    it('should call console.log once', () => {
        const sut = createSuv()
        const consolespy = jest.spyOn(console, 'log')
        sut.sendMessage('teste')
         expect(consolespy).toHaveBeenCalledTimes(1)
     })

     it('should call console.log with "Mensagem enviada:" and "msg"', () => {
        const sut = createSuv()
        const consolespy = jest.spyOn(console, 'log')
        sut.sendMessage('teste')
         expect(consolespy).toHaveBeenCalledWith('Mensagem enviada:', 'teste')
     })
})
