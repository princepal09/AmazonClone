
import box1 from './assets/box1_image.jpg'
import box2 from './assets/box3_image.jpg'
import box3 from './assets/box4_image.jpg'
import box4 from './assets/box5_image.jpg'
import box5 from './assets/box6_image.jpg'
import box6 from './assets/box7_image.jpg'
import box7 from './assets/box8_image.jpg'


const promos = [
  {
    title: "Revamp your home in style",
    items: [
      { title: "Cushion covers, bedsheets", img:box1 },
      { title: "Home storage", img:box2 },
      { title: "Lighting solutions", img:box3 },
      { title: "Lighting solutions", img:box4 }
    ]
  },
  {
    title: "Bulk order discounts + Up to 18% GST savings",
    items: [
      { title: "Up to 45% off | Laptops", img:box7 },
      { title: "Office furniture", img:box6},
      { title: "Business Purchases", img:box5 },
      { title: "Business Purchases", img:box3 }
    ]
  },
  {
    title: "Appliances for your home | Up to 55% off",
    items: [
      { title: "Air conditioners", img:box4 },
        { title: "Refrigerators", img:box7},

      { title: "Microwaves", img:box2 },
      { title: "Washing machines", img:box1 }
    ]
  },
  {
    title: "Sign in for your best experience",
    items: [
      { title: "Sign in securely", img:box2 }
    ],
    isSigninBox: true
  }
];

export default promos;
