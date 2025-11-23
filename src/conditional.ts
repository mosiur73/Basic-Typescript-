// conditional type

type A= null
type B= undefined
type C=A extends null ? true : B extends undefined ? true : false


type richpeople={
    bike :string;
    car :string;
    ship :string;
}

type check<T> =T extends keyof richpeople ? true : false;
type hasbike=check<"bike">