function retornaValorJaComDesconto(valorCompra, valorDesconto){
   const totalCompraJaComDesconto =  valorCompra - valorDesconto;
   return totalCompraJaComDesconto
}

module.exports = {
    retornaValorJaComDesconto
}