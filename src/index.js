import * as cartService from "./services/cart.js";
import createItem from "./services/item.js";   

const myCart = [];
const myWhishList = [];

console.log("Bem-vindo ao carrinho de compras da Shopee!");
 
const item1 = await createItem("Vestido", 90.00, 1);
const item2 = await createItem("blusa", 40.00, 2);

//adicionar itens ao carrinho
await cartService.addItem(myCart, item1);
await cartService.addItem(myCart, item2);

//remover um item do carrinho
await cartService.removeItem(myCart, item2);

await cartService.displayCart(myCart);


//await cartService.deleteItem(myCart, "Vestido");


await cartService.calculateTotal(myCart);