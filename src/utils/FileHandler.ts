import { error } from "console";
import { expenseModel } from "../models/Expense";
import * as fs from 'fs'

export async function readData() : Promise<Array<expenseModel>> {
    try{
        const data : string = await fs.promises.readFile("../data/expenseData.json", "utf-8");
        const expenses = JSON.parse(data) as Array<expenseModel>;

        if(expenses.length === 0){
            console.error("Not found list in file.", error);
        }
        return expenses;
    }catch(error){
        console.error("Error reading File")
        return [];
    }
}

export async function writeData(expenseData : Array<expenseModel>) : Promise<void> {
    await fs.promises.writeFile("../data/expenseData.json", JSON.stringify(expenseData, null, 2));
    return;
};