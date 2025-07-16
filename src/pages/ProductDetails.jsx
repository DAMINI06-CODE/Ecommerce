import { useParams } from 'react-router-dom';

const ProductDetails = () => {
  const { id } = useParams();
  return (
    <div className="p-6 text-center text-2xl font-bold">
      🔍 Product Details for Product ID: {id}
    </div>
  );
};
export default ProductDetails;
