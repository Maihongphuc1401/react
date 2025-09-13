import ProductItem from './../../../components/admin/products/ProductItem';
import Pagination from './../../../components/site/layout/Pagination';
import ProductTable from './../../../components/admin/products/ProductTable';

export default function ProductList() {
  return (
    <div className="p-4 z-50">
      <h2 className="text-2xl font-bold mb-4">Danh sách sản phẩm</h2>
      <ProductTable/>
    </div>
  );
};
