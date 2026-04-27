import axios from "axios";
import type {BillRequest} from "../hooks/useItems.ts";

export interface Item{
    categories: string[];
    itemName: string;
    billItemName?: string;
    itemNumber: string;
    unitPrice: number;
}

export interface ItemData{
    categoriesOrder: string[];
    itemsArray: Item[];
}

export interface ItemsResponse {
    items: ItemData;
}

const api = axios.create({
    baseURL: "http://localhost:3000",
    headers: {
        "Content-Type": "application/json"
    }
})

export const getItems = async (): Promise<ItemData> => {
    const res = await api.get<ItemsResponse>("/items");
    return res.data.items;
}

export const sendBillItem = async (item: BillRequest) => {
    const res=await api.post("/sales", item)
    return res.data.message;
}