import React from 'react';
import API_CONFIG from '@/config/api';

export default function ProductImage({ images }) {
  console.log('kkkkk',images);
  if (!images || images.length === 0) {
    return <p>Không có hình ảnh sản phẩm.</p>;
  }

  return (
    <div className='w-96 shadow-2xl shadow-amber-300'>
      <div className="flex justify-center my-1">
        {/* Render hình ảnh đầu tiên */}
        <img
          src={API_CONFIG.IMAGE_URL + images[0]?.attributes?.url}
          alt="Main Product"
          className="w-[320px]"
        />
      </div>
      <div className="carousel carousel-end rounded-box">
      {images.length > 0 ? images.map((image, index) => (
  <div key={index} className="carousel-item">
    <img
      src={API_CONFIG.IMAGE_URL + image.attributes.url}
      alt={`Product Image ${index + 1}`}
      className="w-[100px] h-[100px]"
    />
  </div>
)):""
}

      </div>
    </div>
  );
}
