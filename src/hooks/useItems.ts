import {getItems, type ItemData, sendBillItem} from "../utils/api.ts";
import {useEffect, useState} from "react";

export interface PricedItem{
    itemName: string;
    billItemName?: string;
    itemNumber: string;
    unitPrice: number;
}

interface CategoryItemsMap{
    [category: string] : PricedItem[];
}

interface BillItem extends PricedItem{
    quantity : number;
}

export interface BillRequest{
    items: {
        itemNumber: string;
        quantity: number;
        unitPrice: number;
    }[];
    discounts : number;

}

const useItems = () => {
    const [itemsData, setItemsData] = useState<ItemData>();
    const [loading, setLoading] = useState(true);
    const [categoriesToDisplay, setCategoriesToDisplay] = useState<string[]>([]);
    const [categoriesList, setCategoriesList] = useState<string[]>([]);
    const [pricedItemsListOnCategory, setPricedItemsListOnCategory] = useState<CategoryItemsMap>({});
    const [categoryItems, setCategoryItems] = useState<PricedItem[]>([]);
    const [bill, setBill] = useState<BillItem[]>([]);

    console.log(itemsData)

    useEffect(() => {
        const loadItems = async () => {
            try {
                const data = await getItems();
                setItemsData(data);

                const allCategories = data.itemsArray.flatMap(item => item.categories);
                setCategoriesList(Array.from(new Set(allCategories)));

                const uniqueCategories = createCategoriesListToDisplay(
                    allCategories ?? [],
                    data.categoriesOrder
                );
                setCategoriesToDisplay(uniqueCategories);

                const categoryMap: CategoryItemsMap = {};

                uniqueCategories.forEach(category => {
                    categoryMap[category] = data.itemsArray
                        .filter(item => item.categories.includes(category))
                        // eslint-disable-next-line @typescript-eslint/no-unused-vars
                        .map(({ categories, ...pricedItem }) => pricedItem); // ✅ FIX
                });

                setPricedItemsListOnCategory(categoryMap);

            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        loadItems();
    }, []);


    useEffect(() => {
        if (
            pricedItemsListOnCategory["Quick Items"] &&
            pricedItemsListOnCategory["Quick Items"].length > 0
        ) {
            setCategoryItems(pricedItemsListOnCategory["Quick Items"]);
        }
    }, [pricedItemsListOnCategory]);


    const createCategoriesListToDisplay = (allCategories: string[],orderedCategory:string[]): string[] => {

        const uniqueCategoriesSet = new Set<string>();

        for (const cat of orderedCategory) {
            if (uniqueCategoriesSet.size >= 9) break;
            uniqueCategoriesSet.add(cat);
        }

        for (const cat of allCategories) {
            if (uniqueCategoriesSet.size >= 9) break;
            uniqueCategoriesSet.add(cat);
        }

        return Array.from(uniqueCategoriesSet);
    }


    const selectedCategory = (category: string) => {
        setCategoryItems(pricedItemsListOnCategory[category]);
    }

    const getSelectedItem = (pricedItem: PricedItem) => {
        setBill(prevBill => {
            const existingItem = prevBill.find(
                billItem => billItem.itemNumber === pricedItem.itemNumber
            );


            if (existingItem) {
                return prevBill.map(billItem =>
                    billItem.itemNumber === pricedItem.itemNumber
                        ? { ...billItem, quantity: billItem.quantity + 1 }
                        : billItem
                );
            }

            return [
                ...prevBill,
                {
                    ...pricedItem,
                    quantity: 1
                }
            ];
        });
    };


    const totalBill = bill.reduce(
        (sum, item) => sum + item.unitPrice * item.quantity,
        0
    );

    const makeBillRequest = (): BillRequest => {
        return {
            items: bill.map(item=>({
                itemNumber: item.itemNumber,
                quantity: item.quantity,
                unitPrice: item.unitPrice,
            })),
            discounts: 0
        };
    };

    const saveBill = async () => {
        try {
            const billRequest = makeBillRequest();
            const saved = await sendBillItem(billRequest);
            console.log("Bill saved successfully");

            alert("Saved successfully: " + saved);
        } catch (error) {
            console.error("Failed to save bill", error);
        }
    };



    return {loading, categoriesList, categoriesToDisplay, selectedCategory,categoryItems, getSelectedItem,bill,totalBill,saveBill};
}

export default useItems;