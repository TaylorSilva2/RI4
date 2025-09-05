import{Cliente, empresa, endereco, telefone}from "ri4"
let empresa1 = new empresa(
    "Padaria Doce Sabor",
    "Doce Sabor",
    11111111111,
    new endereco("São Paulo","São José dos Campos","Rua das Palmeiras","258")
)

empresa1.telefone.add(new telefone(12,988888888))
empresa1.telefone.add(new telefone(12,999999999))

let cliente1 = new Cliente("Mariana Silva",22222222222,new endereco("São Paulo","Guarulhos","Avenida Brasil","5531"))
let cliente2 = new Cliente("Pedro Oliveira",11987654321,new endereco("Rio de Janeiro","Niterói","Rua das Flores","120"))
let cliente3 = new Cliente("Juliana Costa",21912345678,new endereco("Minas Gerais","Uberlândia","Avenida Goiás","450"))
let cliente4 = new Cliente("Ricardo Souza",31955556666,new endereco("Paraná","Londrina","Rua Tiradentes","789"))
let cliente5 = new Cliente("Fernanda Lima",41922223333,new endereco("Bahia","Salvador","Avenida Oceânica","1010"))


cliente1.telefone.add(new telefone(12,111111111))
cliente1.telefone.add(new telefone(12,222222222))
cliente2.telefone.add(new telefone(13,333333333))
cliente2.telefone.add(new telefone(13,444444444))
cliente3.telefone.add(new telefone(14,555555555))
cliente3.telefone.add(new telefone(14,666666666))
cliente4.telefone.add(new telefone(15,777777777))
cliente4.telefone.add(new telefone(15,888888888))
cliente5.telefone.add(new telefone(16,999999999))
cliente5.telefone.add(new telefone(16,101010101))

empresa1.cliente.add(cliente1)
empresa1.cliente.add(cliente2)
empresa1.cliente.add(cliente3)
empresa1.cliente.add(cliente4)
empresa1.cliente.add(cliente5)

console.log(empresa1.detalhe())
