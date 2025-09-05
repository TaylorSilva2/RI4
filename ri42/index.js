class Cliente{
    #cpf
    constructor(nome,cpf,endereco){
        this.nome = nome
        this.#cpf = cpf
        this.endereco = endereco
        this.telefone = new Set()
    }
    get getcpf(){
        return this.#cpf
    }
    get uppernome(){
        return this.nome.toUpperCase()
    }
}
class telefone{
    constructor(ddd,telefone){
        this.ddd = ddd
        this.telefone = telefone
    }
}
class endereco{
    constructor(estado,cidade,rua,numero){
        this.estado = estado
        this.cidade = cidade
        this.rua = rua
        this.numero = numero
    }
    get upperestado(){
        return this.estado.toUpperCase()
    }
    get uppercidade(){
        return this.cidade.toUpperCase()
    }
    get upperrua(){
        return this.rua.toUpperCase()
    }
}
class empresa{
    #cnpj
    constructor(nome,nomeimag,cnpj,endereco){
        this.nome = nome
        this.nomeimag = nomeimag
        this.#cnpj = cnpj
        this.endereco = endereco
        this.cliente = new Set()
        this.telefone = new Set()
    }
    get getcnpj(){
        return this.#cnpj
    }
    get uppernome(){
        return this.nome.toUpperCase()
    }
    get uppernomeimag(){
        return this.nomeimag.toUpperCase()
    }
    detalhe(){
        let texto = `Razão Social: ${this.nome}
Nome fantasia: ${this.nomeimag}
----------------------
`       
        for(let x of this.cliente){
            texto += `
Nome: ${x.nome}
Estado: ${x.endereco.estado} cidade: ${x.endereco.cidade} rua: ${x.endereco.rua} numero: ${x.endereco.numero}
`
            for(let y of x.telefone){
                texto += `ddd: ${y.ddd} numero: ${y.telefone}
`
            }
        }

        return texto

    }
}
export{Cliente, telefone, empresa, endereco}