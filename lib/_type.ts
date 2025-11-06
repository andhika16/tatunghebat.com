export interface ArticlesType {
        id:number
        text:string
        slug:string
        content:string
        image:string
        createdAt:TimeRanges
        updatedAt:TimeRanges
        published:boolean

}

export interface UserTypes {
        id : number
        email:string
        name:string
}