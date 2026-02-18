export const products =[
    {id:"1", name:"Shoes",price:30, category:"Fashion", description:"This is For wearing."},
    {id:"2", name:"Dress",price:34,  category:"Fashion", description:"This is For wearing."},
    {id:"3", name:"Phone",price:36,  category:"Electronics", description:"Electronic device."},
    {id:"4", name:"Headphone",price:37,  category:"Electronics", description:"Audio device."},
    {id:"5", name:"Sofa",price:38,  category:"Furniture", description:"Home furniture."},
    {id:"6", name:"Mirror",price:40,  category:"Home Decor", description:"Home decoration item."},
];

export function getProduct(id){
    return products.find((p) => p.id === id);
}
