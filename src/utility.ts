//utility types

type product = {
    id: number;
    name :string;
    price:string;
    stock:number;
    color?:string
}
 

type productSummary= Pick<product,"id" | "name" | "price">

type productwithoutstock= Omit<product, 'stock' | 'color'>

type productRequerd =Required<product>
type optionProduct =Partial<product>

type readonly=Readonly<product>