"use client";
import { useEffect, useState } from "react";
import carouselService from "@/services/carouselService"; // dùng đúng hàm getAll
import API_CONFIG from "@/config/api";
import Loading from "@/components/ui/loading";

export default function Carousel() {
  const [carousels, setCarousels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchCarousels = async () => {
      try {
        setLoading(true);
        const data = await carouselService.getAll(); // dùng đúng API carousel
        console.log("Fetched Carousels:", data);
        setCarousels(data.data || []); // dùng đúng biến setCarousels
      } catch (error) {
        console.error("Lỗi khi fetch carousel:", error);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchCarousels();
  }, []);

  if (loading) return <Loading />;
  if (error) return <p className="text-red-500">Có lỗi khi tải Carousel!</p>;

  return (
    <div className="carousel w-full">
      {carousels.map((c, i) => (
        <div
          key={c.id}
          id={`slide${i}`}
          className="carousel-item relative w-full"
        >
          <img
            src={API_CONFIG.IMAGE_URL + c.attributes.image.data.attributes.url}
            alt={c.attributes.title}
            className="w-full h-80 object-cover"
          />
          <div className="absolute flex justify-between transform -translate-y-1/2 left-5 right-5 top-1/2">
            <a
              href={`#slide${i === 0 ? carousels.length - 1 : i - 1}`}
              className="btn btn-circle"
            >
              ❮
            </a>
            <a
              href={`#slide${(i + 1) % carousels.length}`}
              className="btn btn-circle"
            >
              ❯
            </a>
          </div>
        </div>
      ))}
    </div>
  );
}
