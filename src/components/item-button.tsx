import type {PricedItem} from "../hooks/useItems.ts";

interface ItemButtonProps {
    priced: PricedItem;
    onSelected: (item: PricedItem) => void;
}

const ItemButton = ({priced,onSelected}:ItemButtonProps) => {
    return (
        <>
            <button className="w-full h-full bg-blue-300" onClick={()=>onSelected(priced)}>
                <p>{priced.billItemName}</p>
                <p>{priced.unitPrice.toFixed(2)}</p>
            </button>
        </>
    );
}

export default ItemButton;