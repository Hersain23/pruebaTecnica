export interface Address {
    street: string,
    suite: string,
    city: string,
    zipcode: string,
    geo: {
        lat: string,
        lng: string,
    };
}
export interface Company{
    name: string,
    catchPhrase: string,
    bs: string,
}
export interface Status{
    code: number,
    message: string,
    status: string,
}
export interface User {
    id: number | null;
    name: string | null;
    username: string | null;
    email: string | null;
    address: Address | null;
    phone: string | null;
    website: string | null;
    company: Company | null;
    initials: string | null;
}
export interface UserResponse{
    status: Status;
    data: User[] | null;
}
