const products = {
  clothes: {
    men: [
      // Traditional
      { title: "Men's Kurta 1", price: 999, image: "/mk4.jpg", fit: "traditional", description: "Elegant kurta for festive occasions with rich embroidery and comfortable fit." },
      { title: "Men's Kurta 2", price: 1099, image: "/mc2.jpg", fit: "traditional", description: "Comfortable festive kurta made from premium cotton with traditional patterns." },
      { title: "Men's Kurta 3", price: 1199, image: "/mc3.jpg", fit: "traditional", description: "Rich fabric traditional wear perfect for weddings and special celebrations." },
      { title: "Men's Kurta 4", price: 899, image: "/mc4.jpg", fit: "traditional", description: "Simple and classic kurta for daily traditional wear with elegant design." },
      { title: "Men's Kurta 5", price: 1049, image: "/mc5.jpg", fit: "traditional", description: "Everyday festive kurta with modern styling and comfortable fit." },
      { title: "Men's Kurta 6", price: 1149, image: "/men k1.jpg", fit: "traditional", description: "Bright shade kurta with contemporary design for modern men." },
      { title: "Men's Kurta 7", price: 1249, image: "/mk5.jpg", fit: "traditional", description: "Designer kurta for special occasions with intricate detailing." },
      { title: "Men's Kurta 8", price: 1349, image: "/mk6.jpg", fit: "traditional", description: "Premium cotton kurta with superior comfort and elegant styling." },
      { title: "Men's Kurta 9", price: 949, image: "/men k2.jpg", fit: "traditional", description: "Casual traditional kurta with comfortable fit and elegant design." },
      { title: "Men's Kurta 10", price: 1299, image: "/men kurt3.jpg", fit: "traditional", description: "Designer festive kurta with premium fabric and modern styling." },
      { title: "Men's Sherwani", price: 2499, image: "/mk4.jpg", fit: "traditional", description: "Elegant sherwani for special occasions and weddings." },
      { title: "Men's Pathani", price: 1599, image: "/mc2.jpg", fit: "traditional", description: "Traditional pathani suit with comfortable fit and elegant design." },

      // Casual
      { title: "Casual T-Shirt 1", price: 649, image: "/cm1.jpg", fit: "casual", description: "Soft cotton tee perfect for everyday comfort and style." },
      { title: "Casual T-Shirt 2", price: 699, image: "/cm4.jpg", fit: "casual", description: "Everyday essential tee with breathable fabric and trendy design." },
      { title: "Casual T-Shirt 3", price: 749, image: "/cm6.jpg", fit: "casual", description: "Comfortable casual wear with modern fit and stylish graphics." },
      { title: "Casual T-Shirt 4", price: 679, image: "/cm3.jpg", fit: "casual", description: "Trendy casual tee with modern design and comfortable fit." },
      { title: "Casual Shirt 1", price: 899, image: "/we1.jpg", fit: "casual", description: "Comfortable casual shirt with elegant design and breathable fabric." },
      { title: "Casual Shirt 2", price: 949, image: "/we2.jpg", fit: "casual", description: "Stylish casual shirt perfect for daily wear and office use." },
      { title: "Casual Jeans", price: 1299, image: "/cm1.jpg", fit: "casual", description: "Comfortable jeans with modern fit and durable fabric." },
      { title: "Casual Jacket", price: 1499, image: "/cm4.jpg", fit: "casual", description: "Stylish casual jacket perfect for outdoor activities." },

      // Western
      { title: "Western Jacket 1", price: 1399, image: "/wm1.jpg", fit: "western", description: "Trendy jacket for outings with modern design and comfortable fit." },
      { title: "Western Jacket 2", price: 1449, image: "/wm3.jpg", fit: "western", description: "Durable and stylish jacket perfect for outdoor activities." },
      { title: "Western Jacket 3", price: 1499, image: "/wm4.jpg", fit: "western", description: "Warm and comfy jacket with premium material and elegant design." },
      { title: "Western Outfit", price: 1549, image: "/wm5.jpg", fit: "western", description: "Complete western ensemble with modern styling and premium quality." },
      { title: "Western Shirt 1", price: 1099, image: "/wm2.jpg", fit: "western", description: "Stylish western shirt with modern design and comfortable fit." },
      { title: "Western Shirt 2", price: 1199, image: "/wm1.jpg", fit: "western", description: "Elegant western shirt perfect for formal occasions." },
      { title: "Western Blazer", price: 1999, image: "/wm3.jpg", fit: "western", description: "Premium blazer for professional and formal events." },
      { title: "Western Suit", price: 2999, image: "/wm4.jpg", fit: "western", description: "Complete western suit with modern styling and premium fabric." }
    ],
    women: [
      // Traditional
      { title: "Saree 1", price: 1599, image: "/sare1.jpg", fit: "traditional", description: "Elegant saree with rich pallu and traditional motifs for special occasions." },
      { title: "Saree 2", price: 1699, image: "/saree2.jpg", fit: "traditional", description: "Classic printed saree with beautiful border and comfortable drape." },
      { title: "Designer Saree", price: 1899, image: "/saree5.jpeg", fit: "traditional", description: "Designer saree for events with intricate work and premium fabric." },
      { title: "Elegant Saree", price: 1799, image: "/s9.avif", fit: "traditional", description: "Graceful festive saree with elegant design and comfortable wear." },
      { title: "Kurta Set", price: 1499, image: "/kurta1.jpg", fit: "traditional", description: "Graceful kurta set with matching bottom for traditional occasions." },
      { title: "Designer Saree 2", price: 1999, image: "/saree6.avif", fit: "traditional", description: "Premium designer saree with intricate embroidery and elegant design." },
      { title: "Lehenga Set", price: 2499, image: "/sare1.jpg", fit: "traditional", description: "Beautiful lehenga set perfect for weddings and special occasions." },
      { title: "Anarkali Suit", price: 1899, image: "/saree2.jpg", fit: "traditional", description: "Elegant anarkali suit with modern design and comfortable fit." },
             { title: "Salwar Kameez", price: 1299, image: "/saree5.jpeg", fit: "traditional", description: "Comfortable salwar kameez with traditional design and modern styling." },

       // Casual
      { title: "Casual Top 1", price: 799, image: "/wc1.jpg", fit: "casual", description: "Comfortable top for daily wear with soft fabric and trendy design." },
      { title: "Casual Top 2", price: 849, image: "/wc2.jpg", fit: "casual", description: "Trendy and light top perfect for summer days and casual outings." },
      { title: "Casual Dress", price: 899, image: "/wc3.jpg", fit: "casual", description: "Breathable casual dress with comfortable fit and stylish design." },
      { title: "Summer Kurti", price: 949, image: "/wc4.jpg", fit: "casual", description: "Light summer kurti with beautiful prints and comfortable fabric." },
      { title: "Simple Frock", price: 999, image: "/wc5.jpg", fit: "casual", description: "Simple and elegant frock perfect for casual occasions and daily wear." },
      { title: "Casual Top 3", price: 779, image: "/wc6.jpg", fit: "casual", description: "Soft cotton casual top with trendy design and comfortable fit." },
      { title: "Casual Top 4", price: 829, image: "/wc7.jpg", fit: "casual", description: "Comfortable daily wear top with elegant design and breathable fabric." },
      { title: "Casual Jeans", price: 1299, image: "/wc1.jpg", fit: "casual", description: "Stylish casual jeans with modern fit and durable fabric." },
      { title: "Casual Shirt", price: 949, image: "/wc2.jpg", fit: "casual", description: "Elegant casual shirt perfect for daily wear and office use." },

      // Western
      { title: "Western Dress 1", price: 999, image: "/ww1.jpg", fit: "western", description: "Stylish western dress with modern design and comfortable fit." },
      { title: "Western Gown", price: 1099, image: "/ww2.jpg", fit: "western", description: "Elegant gown for parties with sophisticated design and premium quality." },
      { title: "Western Style Kurti", price: 1199, image: "/ww3.jpg", fit: "western", description: "Fusion style kurti combining traditional and western elements." },
      { title: "Modern Dress", price: 1249, image: "/ww4.jpg", fit: "western", description: "Modern dress with contemporary design and elegant styling." },
      { title: "Western Dress 2", price: 1049, image: "/ww5.jpg", fit: "western", description: "Elegant western dress perfect for parties and special occasions." },
      { title: "Western Dress 3", price: 1149, image: "/ww6.jpg", fit: "western", description: "Trendy western dress with modern design and comfortable fit." },
      { title: "Western Dress 4", price: 1349, image: "/ww7.jpg", fit: "western", description: "Designer western wear with premium fabric and elegant styling." },
      { title: "Western Blazer", price: 1899, image: "/ww1.jpg", fit: "western", description: "Elegant western blazer perfect for professional and formal events." }
    ],
    children: [
      // Traditional
      { title: "Kid's Traditional 1", price: 749, image: "/c1.jpg", fit: "traditional", description: "Festive kid wear with comfortable fabric and traditional design." },
      { title: "Kid's Traditional 2", price: 799, image: "/c2.jpg", fit: "traditional", description: "Comfortable traditional outfit perfect for special occasions." },
      { title: "Kid's Traditional 3", price: 699, image: "/c3.jpg", fit: "traditional", description: "Elegant traditional wear for kids with soft and safe materials." },
      { title: "Kid's Traditional 4", price: 849, image: "/c4.jpg", fit: "traditional", description: "Festive children's outfit with beautiful embroidery and comfortable fit." },
      { title: "Kid's Traditional 5", price: 899, image: "/c5.jpg", fit: "traditional", description: "Designer kid's wear with premium quality and traditional motifs." },
      { title: "Kid's Traditional 6", price: 999, image: "/c6.jpg", fit: "traditional", description: "Premium children's traditional wear with elegant design." },
      { title: "Kid's Saree Style", price: 949, image: "/s9.avif", fit: "traditional", description: "Traditional saree style dress for kids with comfortable fit." },

      // Casual
      { title: "Casual Shirt Boy", price: 499, image: "/cm7.jpg", fit: "casual", description: "Comfortable casual shirt for boys with soft fabric and trendy design." },
      { title: "Casual Tee Girl", price: 599, image: "/wc7.jpg", fit: "casual", description: "Cute tee for girls with fun prints and comfortable material." },

      // Western
      { title: "Western Outfit Kid", price: 699, image: "/ww6.jpg", fit: "western", description: "Trendy western outfit for kids with modern design and comfortable fit." },
      { title: "Modern Kid Wear", price: 749, image: "/ww3.jpg", fit: "western", description: "Modern western wear for kids with stylish design and premium quality." }
    ]
  },

  jewellery: {
    men: [
      { title: "Men's Chain", price: 499, image: "/wb.jpg", fit: "casual", description: "Classic men's chain with elegant design and premium metal finish." },
      { title: "Beaded Bracelet", price: 549, image: "/wb2.jpg", fit: "western", description: "Trendy bracelet with colorful beads and comfortable fit." },
      { title: "Ring", price: 599, image: "/wr1.jpg", fit: "western", description: "Stylish ring with modern design and premium metal quality." },
      { title: "Silver Band", price: 649, image: "/wb3.jpg", fit: "casual", description: "Elegant silver band with classic design and comfortable wear." },
      { title: "Bracelet", price: 249, image: "/wbb1.jpg", fit: "traditional", description: "Traditional bracelet with cultural motifs and comfortable fit." }
    ],
    women: [
      { title: "Antique Necklace", price: 999, image: "/wan1.jpg", fit: "traditional", description: "Antique style necklace with intricate design and premium finish." },
      { title: "Gold Necklace", price: 1299, image: "/wan2.jpg", fit: "traditional", description: "Gold-plated necklace with elegant design and traditional motifs." },
      { title: "Diamond Pendant", price: 1399, image: "/wan3.jpg", fit: "western", description: "Sparkling pendant with diamond-like stones and elegant design." },
      { title: "Modern Necklace", price: 1499, image: "/wan4.jpg", fit: "western", description: "Modern necklace with contemporary design and premium quality." },
      { title: "Bangle Set", price: 799, image: "/waw1.jpg", fit: "traditional", description: "Set of bangles with traditional design and comfortable fit." },
      { title: "Chic Earring", price: 899, image: "/we1.jpg", fit: "western", description: "Chic earrings with modern design and elegant styling." },
      { title: "Crystal Earring", price: 999, image: "/we2.jpg", fit: "western", description: "Crystal earrings with sparkling design and premium quality." },
       { title: "Bracelet", price: 249, image: "/wbb1.jpg", fit: "casual", description: "Casual bracelet with simple design and comfortable wear." },
       { title: "Ankel", price: 149, image: "/wan1.jpg", fit: "casual", description: "Elegant anklet with delicate design and comfortable fit." },
    ],
    children: [
      { title: "Kids Pendant", price: 349, image: "/wbw1.jpg", fit: "casual", description: "Cute pendant designed specifically for kids with safe materials." },
      { title: "Bracelet Girl", price: 399, image: "/wbb1.jpg", fit: "casual", description: "Adorable bracelet for girls with colorful design and comfortable fit." },
      { title: "Cute Ring", price: 299, image: "/wbb2.jpg", fit: "casual", description: "Cute ring for kids with fun design and safe materials." },
      { title: "Fancy Bracelet", price: 449, image: "/wbw2.jpg", fit: "casual", description: "Fancy bracelet with colorful beads and comfortable fit for kids." },
      { title: "Gold Necklace", price: 1299, image: "/wan2.jpg", fit: "traditional", description: "Traditional gold necklace for kids with elegant design." },
      { title: "Diamond Pendant", price: 399, image: "/wan3.jpg", fit: "western", description: "Sparkling pendant for kids with safe and beautiful design." },
      { title: "Modern Necklace", price: 499, image: "/wan4.jpg", fit: "western", description: "Modern necklace for kids with contemporary design and safe materials." },
      { title: "Bangle Set", price: 799, image: "/waw1.jpg", fit: "traditional", description: "Traditional bangle set for kids with comfortable fit and safe materials." },
    ]
  },

  electronics: {

     mobiles: [
    { title: "Smartphone A", price: 19999, image: "/images/electronics/pho1.avif", description: "Feature-packed smartphone with high-performance camera and long battery life." },
    { title: "Smartphone B", price: 24999, image: "/images/electronics/pho2.avif", description: "Great camera phone with advanced photography features and premium design." },
    { title: "Smartphone C", price: 28999, image: "/images/electronics/pho3.avif", description: "Fast and powerful smartphone with cutting-edge technology and premium features." },
    { title: "Smartphone D", price: 32999, image: "/images/electronics/phone2.avif", description: "Premium smartphone with advanced features and elegant design." },
    { title: "iPhone 15", price: 79999, image: "/images/electronics/pho1.avif", description: "Latest iPhone with cutting-edge technology and premium camera system." },
    { title: "Samsung Galaxy", price: 45999, image: "/images/electronics/pho2.avif", description: "Premium Samsung smartphone with advanced features and elegant design." },
    { title: "OnePlus 11", price: 39999, image: "/images/electronics/pho3.avif", description: "Fast and powerful OnePlus smartphone with premium features." },
    { title: "Google Pixel", price: 54999, image: "/images/electronics/phone2.avif", description: "Google Pixel with exceptional camera quality and pure Android experience." }
  ],
   laptops: [
    { title: "Modern Laptop", price: 49999, image: "/images/electronics/lap1.avif", description: "Slim and modern laptop with high performance and sleek design." },
    { title: "Work Laptop", price: 55999, image: "/images/electronics/lap2.jpg", description: "Reliable performance laptop perfect for professional work and multitasking." },
    { title: "Slim Laptop", price: 60999, image: "/images/electronics/lap5.jpg", description: "Lightweight and powerful laptop with premium features and elegant design." },
    { title: "Gaming Laptop", price: 89999, image: "/images/electronics/lap1.avif", description: "High-performance gaming laptop with advanced graphics and cooling system." },
    { title: "MacBook Pro", price: 149999, image: "/images/electronics/lap2.jpg", description: "Premium MacBook Pro with M2 chip and exceptional performance." },
    { title: "Dell XPS", price: 79999, image: "/images/electronics/lap5.jpg", description: "Premium Dell XPS laptop with elegant design and powerful performance." },
    { title: "HP Pavilion", price: 44999, image: "/images/electronics/lap1.avif", description: "Affordable HP Pavilion laptop perfect for daily use and productivity." },
    { title: "Lenovo ThinkPad", price: 69999, image: "/images/electronics/lap2.jpg", description: "Professional ThinkPad laptop with excellent build quality and performance." }
  ],
  
  tv: [
    { title: "Smart TV 32in", price: 22999, image: "/images/electronics/tv.jpg", description: "Smart TV with built-in apps and high-quality display for entertainment." },
    { title: "LED TV 43in", price: 30999, image: "/images/electronics/tv2.jpg", description: "Vivid LED display with crystal clear picture quality and immersive sound." },
    { title: "Ultra HD TV", price: 45999, image: "/images/electronics/tv3.jpg", description: "4K Ultra HD experience with stunning picture quality and premium features." }
  ]
},


  accessories: {
    men: [
      { title: "Stylish Sunglasses", price: 699, image: "/sun1.avif", description: "UV-protected shades with stylish design and comfortable fit." },
      { title: "Trendy Shades", price: 749, image: "/sun3.avif", description: "Trendy sunglasses with modern design and premium lens quality." },
      { title: "Sunglasses", price: 849, image: "/sun4.avif", description: "Classic sunglasses with timeless design and superior protection." },
      { title: "Temptation", price: 799, image: "/am1.avif", description: "Premium men's accessory with elegant design and high-quality materials." },
      { title: "Yarle", price: 599, image: "/am2.avif", description: "Stylish men's accessory with modern design and comfortable wear." },
      { title: "splash", price: 499, image: "/am3.avif", description: "Essential men's accessory with trendy design and premium quality." }
    ],
    women: [
      { title: "Cute Backpack", price: 499, image: "/bag3.avif", description: "Cute mini backpack with practical design and comfortable straps." },
      { title: "Mini Bag", price: 449, image: "/bag4.avif", description: "Trendy mini bag with elegant design and spacious interior." },
      { title: "Elegent leather bag", price: 399, image: "/bag5.avif", description: "Elegant leather bag with premium quality and sophisticated design." },
      { title: "Pink Purse", price: 299, image: "/purse1.avif", description: "Compact purse with practical design and elegant styling." }
    ],
      
    children: [
      { title: "Cartoon School Bag", price: 399, image: "/children_a1.avif", description: "Fun cartoon school bag with comfortable straps and spacious design." },
      { title: "Mini Bag", price: 449, image: "/children_a2.avif", description: "Cute mini bag for kids with colorful design and practical size." },
      { title: "Hair Tie", price: 99,image: "/children_a3.jpg", description: "Colorful hair ties for kids with soft material and comfortable fit."},
      { title: "hand band", price: 199, image: "/children_a4.jpg", description: "Stylish hand band for kids with comfortable fit and trendy design." }
    ],
  },

  footwear: {
    men: [
      { title: "Formal Leather Shoes", price: 1399, image: "/ms1.avif", description: "Premium leather formal shoes with elegant design and comfortable fit." },
      { title: "Casual Sneakers", price: 1199, image: "/ms2.avif", description: "Comfortable sneakers perfect for daily wear and casual outings." },
      { title: "Brown Sandals", price: 899, image: "/ms3.avif", description: "Daily wear sandals with comfortable sole and breathable design." },
      { title: "Black Loafers", price: 1099, image: "/ms4.avif", description: "Classic black loafers with elegant design and comfortable fit." },
      { title: "Running Shoes", price: 1299, image: "/ms5.avif", description: "High-performance running shoes with superior comfort and support." },
      { title: "Slip-On Casuals", price: 999, image: "/ms6.avif", description: "Easy slip-on casual shoes with comfortable design and trendy style." },
      { title: "Daily Wear Shoes", price: 849, image: "/ms7.avif", description: "Comfortable daily wear shoes with durable sole and breathable upper." }
    ],
    women: [
      { title: "Stylish Heels 1", price: 999, image: "/hf1.avif", description: "Stylish party heels with elegant design and comfortable height." },
      { title: "Elegant Heels 2", price: 1049, image: "/hf2.avif", description: "Elegant and comfy heels perfect for special occasions and parties." },
      { title: "Classy Heels 3", price: 1099, image: "/hf3.avif", description: "Classy footwear for events with sophisticated design and comfortable fit." },
      { title: "Trendy Heels 4", price: 1149, image: "/hf4.avif", description: "Trendy heels with modern design and comfortable wear for fashion-forward women." }
    ],
    children: [
      { title: "Casual Kids Shoes 1", price: 699, image: "/cs.jpg", description: "Comfortable casual shoes for kids with durable sole and colorful design." },
      { title: "Sporty Shoes 2", price: 749, image: "/cs2.avif", description: "Sporty shoes for active kids with excellent grip and comfortable fit." },
      { title: "Printed Shoes 3", price: 799, image: "/cs3.avif", description: "Fun printed shoes for kids with comfortable design and durable materials." }
    ],
   
  },

  decor: null        // Will be fetched via API
};

export default products;