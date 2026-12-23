export const API_BASE_URL='https://ecommerce.api.pierre-jehan.com';
type ResourceType='Category'|'MediaObject'|'Product';
interface Resource{'@id':string;'@type':ResourceType;id:number}
interface CollectionBase{'@context':string;'@id':string;'@type':'hydra:Collection';'hydra:totalItems'?:number;'hydra:view'?:{'@id'?:string;'hydra:next'?:string}}
interface CollectionV1<T> extends CollectionBase{'hydra:member':T[];member?:never}
interface CollectionV2<T> extends CollectionBase{member:T[];'hydra:member'?:never}
type Collection<T>=CollectionV1<T>|CollectionV2<T>;
export interface Category extends Resource{'@type':'Category';name:string;shortcuts:string[]}
export interface MediaObject extends Resource{'@type':'MediaObject';contentUrl:string}
export interface Product extends Resource{'@type':'Product';name:string;description:string;price:string;quantity:string;category:Category;image:MediaObject}
export interface ProductPage{products:Product[];totalItems:number;nextPage:string|null}
export async function getCollection<T>(url:string):Promise<T[]>{const r=await fetch(url.startsWith('http')?url:API_BASE_URL+url);if(!r.ok)throw new Error('Unable to load data');const d=await r.json() as Collection<T>;return d.member??d['hydra:member']}
export async function getProductPage(url:string):Promise<ProductPage>{const r=await fetch(url.startsWith('http')?url:API_BASE_URL+url);if(!r.ok)throw new Error('Unable to load products');const d=await r.json() as Collection<Product>;return{products:d.member??d['hydra:member'],totalItems:d['hydra:totalItems']??0,nextPage:d['hydra:view']?.['hydra:next']??null}}