import { expenseModel } from "../models/Expense";
import { readData, writeData } from "../utils/FileHandler";

const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  
async function addExpense(description:string, amount: number) : Promise<void>{
    const loadExpense : Array<expenseModel> = await readData() as Array<expenseModel>;

    const newExpense : expenseModel = {
        id : loadExpense.length + 1,
        description : description,
        amount : amount,
        date : new Date().toISOString()
    }
    loadExpense.push(newExpense);
    await writeData(loadExpense);
    console.log(`Expense successfully added (ID: ${newExpense.id})`);
   
    return;
}

async function updateExpense(id : number, description: string, amount : number): Promise<void> {
    const list : Array<expenseModel> = await readData();

    for(const l of list){
        if(l.id === id){
            l.description = description;
            l.amount = amount;
            await writeData(list);
            console.log(`Expense successfully updated. (ID: ${l.id})`);
            return;
        }
    }
    console.log(`Not found id: ${id}`);
    return;
}

async function listExpense() : Promise<void> {
    
    const list : Array<expenseModel> = await readData();
    console.log("ID".padEnd(5), "Date".padEnd(30), "Description".padEnd(30), "Amount".padEnd(5));
    
    for(const l of list){
        console.log(
            String(l.id).padEnd(5), l.date.padEnd(30), l.description.padEnd(30), String(l.amount).padEnd(5)
        );
    }
}


async function summaryExpense() : Promise<void> {
    const list : Array<expenseModel> = await readData();
    let sumAmount : number = 0;
    if(list.length === 0){
        console.log("Not found Data");
    }
    for(const l of list){
        sumAmount += l.amount;
    }
    console.log(`Total expenses: $${ sumAmount}`);
}

async function deleteExpense(id: number) : Promise<void>{

    const list : Array<expenseModel> = await readData();
    let indexID : number = 0;

    if(list.length === 0) {
        console.log("Data not found");
        return;
    }

    for(const l of list){
        if(l.id === id){
            list.splice(indexID, 1);
            console.log("Expense deleted sucessfully");
            return;
        }
        
        ++indexID;
    }
    console.log("Not found delete item");
    return;
}

async function sumMonthExpense(month: number) : Promise<void>{
    const list : Array<expenseModel> = await readData();
    let sumAmount = 0;
    
    if(list.length === 0){
        console.log("Not found data")
        return;
    }
    
    for(const l of list){
        
        let date : string = l.date;
        const time : Date = new Date(date);
        let m : number = time.getMonth() + 1;

        if(m === month){
            sumAmount += l.amount;
        }
    }
    console.log("Total expenses for " +  months[month - 1] + ": $" + sumAmount);
    return;
}

export {addExpense, updateExpense, sumMonthExpense, summaryExpense, deleteExpense, listExpense};