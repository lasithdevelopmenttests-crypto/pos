import useItems from "../hooks/useItems.ts";
import CategoryButton from "../components/category-button.tsx";
import ItemButton from "../components/item-button.tsx";


const PosPage = ()=>{

    const {categoriesToDisplay,selectedCategory,categoryItems,getSelectedItem, saveBill} = useItems()

    const buttonNames = [...categoriesToDisplay]
    while(buttonNames.length < 9){
        buttonNames.push("")
    }

    return (
        <>

            <div className="w-full h-dvh bg-amber-600 grid grid-rows-[32px_minmax(0,1fr)_32px]">
                <div className="w-full h-full bg-green-700"></div>
                <div className="w-full h-full bg-yellow-700 grid grid-cols-[1fr_3fr_1fr] min-h-0">
                    <div className="w-full h-full flex flex-col bg-red-200  p-2 gap-2">
                        <div className=" bg-amber-300 overflow-y-auto  scroll-auto h-96" >
                            <table className="w-full h-full bg-white  border-collapse">
                                <thead className="sticky top-0 z-10 bg-white">
                                    <tr>
                                        <th>#</th>
                                        <th colSpan={2}>item</th>
                                        <th>Qty</th>
                                        <th colSpan={2}>price</th>
                                    </tr>
                                </thead>
                                <tbody className="text-sm">
                                {Array.from({ length: 50 }).map((_, i) => (
                                    <tr key={i} className="text-center border-b h-12">
                                        <td>{i + 1}</td>
                                        <td colSpan={2}>Test item {i + 1}</td>
                                        <td>1</td>
                                        <td colSpan={2}>100.00</td>
                                    </tr>
                                ))}


                                </tbody>
                            </table>
                        </div>
                        <div className="w-full flex-1 bg-green-200"> ndvkd </div>
                    </div>
                    <div className="w-full h-full bg-purple-900 grid grid-cols-[1fr_4fr]">
                        <div className="w-full h-full bg-pink-600 grid grid-rows-[repeat(10,minmax(0,1fr))] gap-2 p-2">
                            {buttonNames.map((category) => {
                                return (
                                    <CategoryButton title={category} selectedCategory={selectedCategory} />
                                )
                            })}
                            <button className="w-full h-full bg-blue-300">All Categories</button>
                        </div>
                        <div className="w-full h-full p-2 grid grid-rows-6 grid-cols-6 gap-2">

                            {categoryItems.map((item) => {
                                return (
                                    <ItemButton priced={item} onSelected={getSelectedItem}/>
                                );
                            })}
                        </div>
                    </div>

                    <div className="w-full h-full bg-pink-400 grid grid-cols-3 grid-rows-8 p-2 gap-2">
                        <div className="w-full h-full bg-amber-300"></div>
                        <div className="w-full h-full bg-amber-300"></div>
                        <div className="w-full h-full bg-amber-300"></div>
                        <div className="w-full h-full bg-amber-300"></div>
                        <div className="w-full h-full bg-amber-300"></div>
                        <div className="w-full h-full bg-amber-300"></div>
                        <div className="w-full h-full bg-amber-300"></div>
                        <div className="w-full h-full bg-amber-300"></div>
                        <div className="w-full h-full bg-amber-300"></div>
                        <button className="w-full h-full bg-amber-300 col-span-2" onClick={saveBill}>Save bill</button>
                    </div>
                </div>
                <div className="w-full h-full bg-green-700">

                </div>

            </div>

        </>
    );
}

export default PosPage;