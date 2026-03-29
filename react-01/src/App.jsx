import React from "react";
import Card from "./card";

const App = () => {
  const products = [
  {
    id: 1,
    name: "ASICS GEL-KAYANO 28",
    category: "Men's Shoes",
    price: 15999,
    oldPrice: 19999,
    image: "https://redtape.com/cdn/shop/files/2_8950fb56-6f11-4a10-9d21-dcd0c1946236.jpg?v=1774424954",
    thumbnails: [
      "https://redtape.com/cdn/shop/files/1_5f7df9ec-14bf-42a9-a061-5b6ebe1b940f.jpg?v=1774424954"
    ],
    thumbnails1: ["https://redtape.com/cdn/shop/files/2_8950fb56-6f11-4a10-9d21-dcd0c1946236.jpg?v=1774424954"]
    ,
    thumbnails2: ["https://redtape.com/cdn/shop/files/3_ec5bb8b6-89cd-4b2e-a466-d4bab90b0b8b.jpg?v=1774424954"]
    ,
    thumbnails3: ["https://redtape.com/cdn/shop/files/4_5ce6eba0-1c0f-404f-911a-7eb14bd5bf23.jpg?v=1774424954"]
    ,
    thumbnails4: ["https://redtape.com/cdn/shop/files/5_742d27b7-7636-4e24-8837-4856319fd768.jpg?v=1774424954"]
  },
  {
    id: 2,
    name: "Nike Air Zoom Pegasus",
    category: "Men's Shoes",
    price: 12999,
    oldPrice: 15999,
    image: "https://redtape.com/cdn/shop/files/2_6a9c5b83-0be5-479d-aa73-c7448839602b.jpg?v=1774424952",
    thumbnails: ["https://redtape.com/cdn/shop/files/1_c2a4aa51-af76-4dba-8e02-6a849ac8ef5c.jpg?v=1774424951"]
    ,
    thumbnails1: ["https://redtape.com/cdn/shop/files/2_6a9c5b83-0be5-479d-aa73-c7448839602b.jpg?v=1774424952"]
    ,
    thumbnails2: ["https://redtape.com/cdn/shop/files/3_f7bedc03-d1c4-4726-9952-541114740eea.jpg?v=1774424952"]
    ,
    thumbnails3: ["https://redtape.com/cdn/shop/files/4_f35b63a1-7072-4ccb-a4ed-07da21809229.jpg?v=1774424952"]
    ,
    thumbnails4: ["https://redtape.com/cdn/shop/files/5_cd3d7de1-e5dd-4ba4-9ce4-8b1a4277d446.jpg?v=1774424952"]
  },
  {
    id: 3,
    name: "Adidas Ultraboost 22",
    category: "Men's Shoes",
    price: 14999,
    oldPrice: 17999,
    image: "https://redtape.com/cdn/shop/files/2_07a0f3b6-a488-41cd-b5ae-5a3905fedd93.jpg?v=1774424950",
    thumbnails: ["https://redtape.com/cdn/shop/files/1_4cb478bb-0df9-4374-a513-d1cb885e2bef.jpg?v=1774424950"]
     ,
    thumbnails1: ["https://redtape.com/cdn/shop/files/2_07a0f3b6-a488-41cd-b5ae-5a3905fedd93.jpg?v=1774424950"]
    ,
    thumbnails2: ["https://redtape.com/cdn/shop/files/3_b41f6770-0f83-4f20-b10b-390ba11ac10e.jpg?v=1774424950"]
    ,
    thumbnails3: ["https://redtape.com/cdn/shop/files/4_346f2319-0908-45dd-8009-c94a42b9c0e7.jpg?v=1774424950"]
    ,
    thumbnails4: ["https://redtape.com/cdn/shop/files/5_81309161-6c2a-437a-82db-2b6bfd7d2e7a.jpg?v=1774424950"]
  },
  {
    id: 4,
    name: "Puma Velocity Nitro",
    category: "Men's Shoes",
    price: 10999,
    oldPrice: 13999,
    image: "https://redtape.com/cdn/shop/files/2_4d938e9b-a35b-4a5c-9637-56fbb663b4d2.jpg?v=1774424921",
    thumbnails: ["https://redtape.com/cdn/shop/files/1_98139c45-38bb-431e-99b8-9d22e5fbbf72.jpg?v=1774424920"]
     ,
    thumbnails1: ["https://redtape.com/cdn/shop/files/2_4d938e9b-a35b-4a5c-9637-56fbb663b4d2.jpg?v=1774424921"]
    ,
    thumbnails2: ["https://redtape.com/cdn/shop/files/3_6def61d9-c85c-4adc-8b25-af4d3db8d766.jpg?v=1774424921"]
    ,
    thumbnails3: ["https://redtape.com/cdn/shop/files/4_1a468d15-2945-4960-a9c8-8890b0bd5c0c.jpg?v=1774424921"]
    ,
    thumbnails4: ["https://redtape.com/cdn/shop/files/5_99c1ff3c-be00-47ab-bd71-5ceb18f67eed.jpg?v=1774424921"]
  },
  {
    id: 5,
    name: "Reebok Floatride Energy",
    category: "Men's Shoes",
    price: 8999,
    oldPrice: 11999,
    image: "https://redtape.com/cdn/shop/files/2_daf54416-eb0a-4836-b99a-352e08a18591.jpg?v=1774424919",
    thumbnails: ["https://redtape.com/cdn/shop/files/1_0ccf158c-e861-4345-89e7-85398d4a9670.jpg?v=1774424918"]
     ,
    thumbnails1: ["https://redtape.com/cdn/shop/files/2_daf54416-eb0a-4836-b99a-352e08a18591.jpg?v=1774424919"]
    ,
    thumbnails2: ["https://redtape.com/cdn/shop/files/3_778874fd-a22c-4ca0-ba75-431ae1743a14.jpg?v=1774424919"]
    ,
    thumbnails3: ["https://redtape.com/cdn/shop/files/4_7a96296a-0064-4c0d-8a91-923f3f2f216b.jpg?v=1774424919"]
    ,
    thumbnails4: ["https://redtape.com/cdn/shop/files/5_efca2db8-ef08-4261-9516-2f19f76fb429.jpg?v=1774424919"]
  },
  {
    id: 6,
    name: "New Balance 1080v12",
    category: "Men's Shoes",
    price: 13999,
    oldPrice: 16999,
    image: "https://redtape.com/cdn/shop/files/2_1cc5480b-e0ff-43e4-b19b-22c0ac62bcee.jpg?v=1774424913",
    thumbnails: ["https://redtape.com/cdn/shop/files/1_3361b6c0-978a-4ed2-aa12-484d42525c31.jpg?v=1774424913"]
     ,
    thumbnails1: ["https://redtape.com/cdn/shop/files/2_1cc5480b-e0ff-43e4-b19b-22c0ac62bcee.jpg?v=1774424913"]
    ,
    thumbnails2: ["https://redtape.com/cdn/shop/files/3_b31ae9dc-ddee-4a76-9e82-ee06d413c5dd.jpg?v=1774424913"]
    ,
    thumbnails3: ["https://redtape.com/cdn/shop/files/4_cab33d38-88e4-4ea2-9066-f35c015f1c8e.jpg?v=1774424913"]
    ,
    thumbnails4: ["https://redtape.com/cdn/shop/files/5_39985edb-6190-4fac-aede-710ed6d7c8bb.jpg?v=1774424914"]
  },
  {
    id: 7,
    name: "ASICS Novablast 3",
    category: "Men's Shoes",
    price: 11999,
    oldPrice: 14999,
    image: "https://redtape.com/cdn/shop/files/2_6b770335-f9a8-498e-b4c3-a8f9e48bfa9b.jpg?v=1774424912",
    thumbnails: ["https://redtape.com/cdn/shop/files/1_1a07e208-f9b3-423a-b373-5432604fc7f1.jpg?v=1774424911"]
     ,
    thumbnails1: ["https://redtape.com/cdn/shop/files/2_6b770335-f9a8-498e-b4c3-a8f9e48bfa9b.jpg?v=1774424912"]
    ,
    thumbnails2: ["https://redtape.com/cdn/shop/files/3_ddac407c-f59d-40d5-bf0f-e39616eab6e3.jpg?v=1774424911"]
    ,
    thumbnails3: ["https://redtape.com/cdn/shop/files/4_7fbb53e5-40f9-4a75-82e1-40e95250e188.jpg?v=1774424911"]
    ,
    thumbnails4: ["https://redtape.com/cdn/shop/files/5_9d31f74c-55d2-4776-8011-528cb4da463e.jpg?v=1774424911"]
  },
  {
    id: 8,
    name: "Nike Revolution 6",
    category: "Men's Shoes",
    price: 5999,
    oldPrice: 7999,
    image: "https://redtape.com/cdn/shop/files/2_65570cd5-5cef-4553-8cba-829f8ff7689f.jpg?v=1774424904",
    thumbnails: ["https://redtape.com/cdn/shop/files/1_706e27f4-c266-45e5-b65b-82e972e13c35.jpg?v=1774424904"]
     ,
    thumbnails1: ["https://redtape.com/cdn/shop/files/2_65570cd5-5cef-4553-8cba-829f8ff7689f.jpg?v=1774424904"]
    ,
    thumbnails2: ["https://redtape.com/cdn/shop/files/3_201eff1a-9149-4677-b6fd-82444608b78a.jpg?v=1774424904"]
    ,
    thumbnails3: ["https://redtape.com/cdn/shop/files/4_655a3014-872e-4fcb-b685-156cb89eafa1.jpg?v=1774424904"]
    ,
    thumbnails4: ["https://redtape.com/cdn/shop/files/5_320638d8-0d5e-41eb-9a81-bb225c95e5f8.jpg?v=1774424904"]
  },
  {
    id: 9,
    name: "Adidas Duramo SL",
    category: "Men's Shoes",
    price: 6999,
    oldPrice: 8999,
    image: "https://redtape.com/cdn/shop/files/2..jpg?v=1774424899",
    thumbnails: ["https://redtape.com/cdn/shop/files/1..jpg?v=1774424899"]
     ,
    thumbnails1: ["https://redtape.com/cdn/shop/files/2..jpg?v=1774424899"]
    ,
    thumbnails2: ["https://redtape.com/cdn/shop/files/3..jpg?v=1774424899"]
    ,
    thumbnails3: ["https://redtape.com/cdn/shop/files/4..jpg?v=1774424900"]
    ,
    thumbnails4: ["https://redtape.com/cdn/shop/files/5..jpg?v=1774424900"]
  },
  {
    id: 10,
    name: "Puma Flyer Runner",
    category: "Men's Shoes",
    price: 4999,
    oldPrice: 6999,
    image: "https://redtape.com/cdn/shop/files/RTE5932_2.jpg?v=1773831696",
    thumbnails: ["https://redtape.com/cdn/shop/files/RTE5932_1.jpg?v=1773831695"]
     ,
    thumbnails1: ["https://redtape.com/cdn/shop/files/RTE5932_2.jpg?v=1773831696"]
    ,
    thumbnails2: ["https://redtape.com/cdn/shop/files/RTE5932_3.jpg?v=1773831696"]
    ,
    thumbnails3: ["https://redtape.com/cdn/shop/files/RTE5932_4.jpg?v=1773831696"]
    ,
    thumbnails4: ["https://redtape.com/cdn/shop/files/RTE5932_5.jpg?v=1773831695"]
  }
];

  return (
  <>
  <div className="app">
  {products.map(function(elem,idx){
    return <div key={idx}>
    <Card productname={elem.name} productcategory={elem.category} Pimage = {elem.image} Pprice ={elem.price} tb={elem.thumbnails} olprice ={elem.oldPrice} tb1 ={elem.thumbnails1} tb2 ={elem.thumbnails2} tb3 = {elem.thumbnails3} tb4 ={elem.thumbnails4}/></div>
  })}
     </div>
    </>
  );
};

export default App;
