
interface CategoryButtonProps {
    title?: string;
    selectedCategory?: (title:string)=>void;
}

const CategoryButton = ({title,selectedCategory}:CategoryButtonProps) => {

    if (!title) {
        return (
            <button className="w-full h-full bg-gray-300 " disabled={true}>category</button>
        );
    }else{
        return (
          <button className="w-full h-full bg-amber-300" onClick={()=> selectedCategory?.(title)}>{title}</button>
        );
    }

}

export default CategoryButton;