const products = {
  clothes: {
    men: [
      // Traditional
      { title: "Men's Kurta 1", price: 999, image: "/mk4.jpg", fit: "traditional" },
      { title: "Men's Kurta 2", price: 1099, image: "/mc2.jpg", fit: "traditional" },
      { title: "Men's Kurta 3", price: 1199, image: "/mc3.jpg", fit: "traditional" },
      { title: "Men's Kurta 4", price: 899, image: "/mc4.jpg", fit: "traditional" },
      { title: "Men's Kurta 5", price: 1049, image: "/mc5.jpg", fit: "traditional" },
      { title: "Men's Kurta 6", price: 1149, image: "/men k1.jpg", fit: "traditional" },
      { title: "Men's Kurta 7", price: 1249, image: "/mk5.jpg", fit: "traditional" },
      { title: "Men's Kurta 8", price: 1349, image: "/mk6.jpg", fit: "traditional" },

      // Casual
      { title: "Casual T-Shirt 1", price: 649, image: "/cm1.jpg", fit: "casual" },
      { title: "Casual T-Shirt 2", price: 699, image: "/cm4.jpg", fit: "casual" },
      { title: "Casual T-Shirt 3", price: 749, image: "/cm6.jpg", fit: "casual" },

      // Western
      { title: "Western Jacket 1", price: 1399, image: "/wm1.jpg", fit: "western" },
      { title: "Western Jacket 2", price: 1449, image: "/wm3.jpg", fit: "western" },
      { title: "Western Jacket 3", price: 1499, image: "/wm4.jpg", fit: "western" },
      { title: "Western Outfit", price: 1549, image: "/wm5.jpg", fit: "western" }
    ],
    women: [
      // Traditional
      { title: "Saree 1", price: 1599, image: "/sare1.jpg", fit: "traditional" },
      { title: "Saree 2", price: 1699, image: "/saree2.jpg", fit: "traditional" },
      { title: "Designer Saree", price: 1899, image: "/saree5.jpeg", fit: "traditional" },
      { title: "Elegant Saree", price: 1799, image: "/s9.avif", fit: "traditional" },
      { title: "Kurta Set", price: 1499, image: "/kurta1.jpg", fit: "traditional" },

      // Casual
      { title: "Casual Top 1", price: 799, image: "/wc1.jpg", fit: "casual" },
      { title: "Casual Top 2", price: 849, image: "/wc2.jpg", fit: "casual" },
      { title: "Casual Dress", price: 899, image: "/wc3.jpg", fit: "casual" },
      { title: "Summer Kurti", price: 949, image: "/wc4.jpg", fit: "casual" },
      { title: "Simple Frock", price: 999, image: "/wc5.jpg", fit: "casual" },

      // Western
      { title: "Western Dress 1", price: 999, image: "/ww1.jpg", fit: "western" },
      { title: "Western Gown", price: 1099, image: "/ww2.jpg", fit: "western" },
      { title: "Western Style Kurti", price: 1199, image: "/ww3.jpg", fit: "western" },
      { title: "Modern Dress", price: 1249, image: "/ww4.jpg", fit: "western" }
    ],
    children: [
      // Traditional
      { title: "Kid's Traditional 1", price: 749, image: "/c1.jpg", fit: "traditional" },
      { title: "Kid's Traditional 2", price: 799, image: "/c2.jpg", fit: "traditional" },
      { title: "Kid's Traditional 3", price: 699, image: "/c3.jpg", fit: "traditional" },
      { title: "Kid's Traditional 4", price: 849, image: "/c4.jpg", fit: "traditional" },
      { title: "Kid's Traditional 5", price: 899, image: "/c5.jpg", fit: "traditional" },
      { title: "Kid's Traditional 6", price: 999, image: "/c6.jpg", fit: "traditional" },
      { title: "Kid's Saree Style", price: 949, image: "/s9.avif", fit: "traditional" },

      // Casual
      { title: "Casual Shirt Boy", price: 499, image: "/cm7.jpg", fit: "casual" },
      { title: "Casual Tee Girl", price: 599, image: "/wc7.jpg", fit: "casual" },

      // Western
      { title: "Western Outfit Kid", price: 699, image: "/ww6.jpg", fit: "western" },
      { title: "Modern Kid Wear", price: 749, image: "/ww3.jpg", fit: "western" }
    ]
  },

  jewellery: {
    men: [
      { title: "Men's Chain", price: 499, image: "/wb.jpg", fit: "casual" },
      { title: "Beaded Bracelet", price: 549, image: "/wb2.jpg", fit: "western" },
      { title: "Ring", price: 599, image: "/wr1.jpg", fit: "western" },
      { title: "Silver Band", price: 649, image: "/wb3.jpg", fit: "casual" },
      { title: "Bracelet", price: 249, image: "/wbb1.jpg", fit: "traditional" }
    ],
    women: [
      { title: "Antique Necklace", price: 999, image: "/wan1.jpg", fit: "traditional" },
      { title: "Gold Necklace", price: 1299, image: "/wan2.jpg", fit: "traditional" },
      { title: "Diamond Pendant", price: 1399, image: "/wan3.jpg", fit: "western" },
      { title: "Modern Necklace", price: 1499, image: "/wan4.jpg", fit: "western" },
      { title: "Bangle Set", price: 799, image: "/waw1.jpg", fit: "traditional" },
      { title: "Chic Earring", price: 899, image: "/we1.jpg", fit: "western" },
      { title: "Crystal Earring", price: 999, image: "/we2.jpg", fit: "western" },
       { title: "Bracelet", price: 249, image: "/wbb1.jpg", fit: "casual" },
       { title: "Ankel", price: 149, image: "/wan1.jpg", fit: "casual" },
    ],
    children: [
      { title: "Kids Pendant", price: 349, image: "/wbw1.jpg", fit: "casual" },
      { title: "Bracelet Girl", price: 399, image: "/wbb1.jpg", fit: "casual" },
      { title: "Cute Ring", price: 299, image: "/wbb2.jpg", fit: "casual" },
      { title: "Fancy Bracelet", price: 449, image: "/wbw2.jpg", fit: "casual" },
      { title: "Gold Necklace", price: 1299, image: "/wan2.jpg", fit: "traditional" },
      { title: "Diamond Pendant", price: 399, image: "/wan3.jpg", fit: "western" },
      { title: "Modern Necklace", price: 499, image: "/wan4.jpg", fit: "western" },
      { title: "Bangle Set", price: 799, image: "/waw1.jpg", fit: "traditional" },
    ]
  },

  electronics: {

     mobiles: [
    { title: "Smartphone A", price: 19999, image: "/images/electronics/pho1.avif" },
    { title: "Smartphone B", price: 24999, image: "/images/electronics/pho2.avif" },
    { title: "Smartphone C", price: 28999, image: "/images/electronics/pho3.avif" }
  ],
   laptops: [
    { title: "Modern Laptop", price: 49999, image: "/images/electronics/lap1.avif" },
    { title: "Work Laptop", price: 55999, image: "/images/electronics/lap2.jpg" },
    { title: "Slim Laptop", price: 60999, image: "/images/electronics/lap5.jpg" }
  ],
  
  tv: [
    { title: "Smart TV 32in", price: 22999, image: "/images/electronics/tv.jpg" },
    { title: "LED TV 43in", price: 30999, image: "/images/electronics/tv2.jpg" },
    { title: "Ultra HD TV", price: 45999, image: "/images/electronics/tv3.jpg" }
  ]
},


  accessories: {
    men: [
      { title: "Stylish Sunglasses", price: 699, image: "/sun1.avif" },
      { title: "Trendy Shades", price: 749, image: "/sun3.avif" },
      { title: "Sunglasses", price: 849, image: "/sun4.avif" },
      { title: "Temptation", price: 799, image: "/am1.avif" },
      { title: "Yarle", price: 599, image: "/am2.avif" },
      { title: "splash", price: 499, image: "/am3.avif" }
    ],
    women: [
      { title: "Cute Backpack", price: 499, image: "/bag3.avif" },
      { title: "Mini Bag", price: 449, image: "/bag4.avif" },
      { title: "Elegent leather bag", price: 399, image: "/bag5.avif" },
      { title: "Pink Purse", price: 299, image: "/purse1.avif" }
    ],
      
    children: [
      { title: "Cartoon School Bag", price: 399, image: "/children_a1.avif" },
      { title: "Mini Bag", price: 449, image: "/children_a2.avif" },
      { title: "Hair Tie", price: 99,image: "/children_a3.jpg"},
      { title: "hand band", price: 199, image: "/children_a4.jpg" }
    ],
  },

  footwear: {
    men: [
      { title: "Formal Leather Shoes", price: 1399, image: "/ms1.avif" },
      { title: "Casual Sneakers", price: 1199, image: "/ms2.avif" },
      { title: "Brown Sandals", price: 899, image: "/ms3.avif" },
      { title: "Black Loafers", price: 1099, image: "/ms4.avif" },
      { title: "Running Shoes", price: 1299, image: "/ms5.avif" },
      { title: "Slip-On Casuals", price: 999, image: "/ms6.avif" },
      { title: "Daily Wear Shoes", price: 849, image: "/ms7.avif" }
    ],
    women: [
      { title: "Stylish Heels 1", price: 999, image: "/hf1.avif" },
      { title: "Elegant Heels 2", price: 1049, image: "/hf2.avif" },
      { title: "Classy Heels 3", price: 1099, image: "/hf3.avif" },
      { title: "Trendy Heels 4", price: 1149, image: "/hf4.avif" }
    ],
    children: [
      { title: "Casual Kids Shoes 1", price: 699, image: "/cs.jpg" },
      { title: "Sporty Shoes 2", price: 749, image: "/cs2.avif" },
      { title: "Printed Shoes 3", price: 799, image: "/cs3.avif" }
    ],
   
  },

  decor: null        // Will be fetched via API
};

export default products;