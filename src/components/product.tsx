import axios from "axios";
import { memo, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

interface ProductItem {
  id: number;
  title: string;
  thumbnail: string;
  price:number
}
const Product = () => {
  const { t } = useTranslation();
  const [data, setData] = useState<ProductItem[] | null>(null);
  const BASE_URL = "https://dummyjson.com/products";
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(BASE_URL, {
          params: { limit: 8 },
        });
        setData(response.data.products);
      } catch (err) {
        console.log(err);
      } finally {
        console.log(false);
      }
    };
    fetchData();
  }, []);
  console.log(data);

  return (
    <div>
      <h2 className="text-center text-4xl font-bold mb-5">{t("products")}</h2>
      <div className="grid grid-cols-4 gap-10 ">
        {data?.map((item: any) => (
          <div key={item.id} className="w-[300px] shadow-2xl p-4">
            <img src={item.thumbnail} alt="" />
            <h1>{item.title}</h1>
<h2>{item.price} {t("price")}</h2>
          </div>
        ))}
      </div>
    </div>
  );
};

export default memo(Product);
