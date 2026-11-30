
type ItemID = number | string
type ItemCategory = "electronics" | "books" | "personal"
enum ItemStatus{
    Lost,
    Found,
    Returned
}
interface LostItem {
    id : ItemID,
    name : string,
    category : ItemCategory,
    status : ItemStatus,
    description ?: string 
    readonly reportedAt : string
}

let item1:LostItem = {
    id : 0,
    name : "jana",
    category : "books",
    status : ItemStatus.Lost,
    description : "yellow book",
    reportedAt : "2026-11-29T23:43:19.530Z"

}

let item2:LostItem = {
    id : 2,
    name : "rana",
    category : "electronics",
    status : ItemStatus.Found,
    description : "chip",
    reportedAt : "2026-12-1T21:30:45.550Z"

}


function reportItem(name:string, category:ItemCategory, id:ItemID ,status:ItemStatus = ItemStatus.Lost):LostItem {
    const time = new Date().toISOString();
    return{
        id,
        name,
        category,
        status,
        reportedAt:time
    }   
    
}

function findItem(items:LostItem[],id:ItemID):LostItem | undefined{
    for (let i:number = 0;i<items.length;i++){
        if(items[i].id === id){
            return items[i]
        }
    }
    return undefined 
}

let items:LostItem[] = []
items.push(item1)
items.push(item2)

let llocation : [string,number] = ["Genedy building" , 4]
console.log(`Location of the item building ${llocation[0]}, Room ${llocation[1]}`)


function diffrenet(id:ItemID):void{
    if(id && typeof id ==="number"){
        console.log("ID format is number")
    }
    else{
        console.log("ID format is string")
    }
}


function wrapInResponse<T>(value : T) : {success:boolean;data:T}{
    return{
        success:true,
        data:value
    }

}


let partial_User: Partial<LostItem> = {
    status : ItemStatus.Found
}


function update(old_item:LostItem, updated:Partial<LostItem>){
    if(updated.id!==undefined){
        old_item.id = updated.id
    }
    if(updated.name!==undefined){
        old_item.name = updated.name
    }
    if(updated.category!==undefined){
        old_item.category = updated.category
    }
    if(updated.description!==undefined){
        old_item.description = updated.description
    }
    if(updated.status!==undefined){
        old_item.status = updated.status
    }
    return old_item
}


class RescueTeam{
    readonly teamName:string 
    private items:LostItem[] = []

    constructor(name:string){
        this.teamName = name
    }

    addItem(name:string, category:ItemCategory, id:ItemID ,status:ItemStatus = ItemStatus.Lost) {
        this.items.push(reportItem(name, category, id, status))

    }

    display(){
        for(let i:number=0;i<this.items.length;i++){
            console.log(this.items[i])
        }
    }

}



let item3:LostItem = {
    id : 0,
    name : "maria",
    category : "electronics",
    status : ItemStatus.Lost,
    description : "555 timer",
    reportedAt : "2026-11-16T03:23:00.530Z"

}

if(item3 && typeof item3 === "object" && "id" in item3){
    if(typeof item3.id === "number"){
        console.log(item3.id+1)

    }
}