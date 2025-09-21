import { expenseModel } from "../models/Expense";
import * as fs from 'fs'
import path from "path";


export async function readData() : Promise<Array<expenseModel>> {
    try{
        const filetPath = path.join(__dirname, "../data/expenseData.json")
        const data : string = await fs.promises.readFile(filetPath, "utf-8");
        const expenses = JSON.parse(data) as Array<expenseModel>;

        if(expenses.length === 0){
            console.log("Not found list in file.");
        }
        return expenses;
    }catch(error){
        console.error("Error reading File", error);
        return [];
    }
}

export async function writeData(expenseData : Array<expenseModel>) : Promise<void> {
    const filetPath = path.join(__dirname, "../data/expenseData.json");
    await fs.promises.writeFile(filetPath, JSON.stringify(expenseData, null, 2));
    return;
};