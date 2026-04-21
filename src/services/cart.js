//adicionar item no carrinho


async function addItem(userCart, item) {
   userCart.push(item);
}

//calcular o valor total do carrinho
async function calculateTotal(userCart) {
    console.log("💸Total do carrinho: R$")

     const result = userCart.reduce((total, item) => total + item.subtotal(), 0);
     console.log("Total R$", result.toFixed(2));
     return result;
}


//deletar item do carrinho
async function deleteItem(userCart, name) {
 const index = userCart.findIndex(item => item.name === name);

  if (index !== -1) {
    userCart.splice(index, 1);
    console.log(`Item "${name}" removido do carrinho.`);
   } else {
    console.log(`Item "${name}" não encontrado no carrinho.`);
  }
}


//remover um item 
async function removeItem(userCart, item) {
    const indexFound = userCart.findIndex((p) => p.name === item.name);


    if (indexFound !== -1) {
        console.log('item não encontrado');
        return;
    }

    
    if (userCart[indexFound].quantity > 1) {
    userCart[indexFound].quantity -= 1;
    return;
    }

  
    if (userCart[indexFound].quantity == 1) {
    userCart.splice(indexFound, 1);
    return;
   }
}



async function displayCart(userCart) {
    console.log("Itens no carrinho:");
    userCart.forEach((item, index) => {
        console.log(`- ${index + 1}. R$ ${item.name} - R$ ${item.price.toFixed(2)} ${item.quantity}  X | Subtotal: R$ ${item.subtotal().toFixed(2)})`);
    });

}

export { addItem, calculateTotal, deleteItem, removeItem, displayCart };