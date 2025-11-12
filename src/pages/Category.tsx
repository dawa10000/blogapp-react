import { useParams } from "react-router-dom";

const Category = () => {
  const param = useParams();
  if (!param) {
    return <p>No Param Found</p>;
  }

  return <div>Category-{param.categoryName}</div>;
};

export default Category;
