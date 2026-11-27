// DealHound deal data — every price checked live on Black Friday,
// 27 November 2026, 13:22 WIB, from the sources named on each deal.
// sale = the price the store showed. usual = the usual/list price the
// same source showed. atl = the source reported it as an all-time low.
// url = the link to the product at that store, exactly as the source
// showed it (short links are the source's own; search links go to the
// store's search for that product). No price or link here is invented.
window.DEALS = [
  { name: "Apple AirPods Pro 3", store: "Amazon", category: "Audio", sale: 149, usual: 249, atl: true, url: "https://link.amazon/B07k0CEGA", source: "9to5Toys", note: "Best mainstream deal on the board — $100 below the usual price." },
  { name: "Sony WF-1000XM5 wireless earbuds", store: "Amazon", category: "Audio", sale: 179, usual: 299, atl: false, url: "https://www.amazon.com/s?k=Sony+WF-1000XM5", source: "Densky", note: "Flagship noise cancelling for the price of a mid-tier pair." },
  { name: "Bose QuietComfort Ultra Headphones", store: "Best Buy", category: "Audio", sale: 299.99, usual: 429, atl: false, url: "https://www.bestbuy.com/site/searchpage.jsp?st=Bose+QuietComfort+Ultra+Headphones", source: "Densky", note: "Was $429 at Best Buy." },
  { name: "Marshall Stanmore III Bluetooth home speaker", store: "Best Buy", category: "Audio", sale: 250, usual: 400, atl: false, url: "https://bestbuycreators.7tiv.net/JkNMzr", source: "9to5Toys", note: "$150 off the usual price." },
  { name: "Beats 360 wireless over-ear headphones", store: "Amazon", category: "Audio", sale: 249, usual: 349, atl: true, url: "https://link.amazon/B0iYawxcK", source: "9to5Toys", note: "All-time low." },
  { name: "Apple Watch Series 12, 42mm GPS", store: "Amazon", category: "Wearables", sale: 299, usual: 399, atl: true, url: "https://link.amazon/B0cxgE5NG", source: "9to5Toys", note: "All-time low." },
  { name: "Apple Watch Ultra 4", store: "Amazon", category: "Wearables", sale: 649, usual: 799, atl: true, url: "https://link.amazon/B0i4t6rSc", source: "9to5Toys", note: "New all-time low — $150 off." },
  { name: "Google Pixel Watch 5, 41mm", store: "Amazon", category: "Wearables", sale: 285, usual: 400, atl: false, url: "https://www.amazon.com/dp/B0H7X25DRT", source: "9to5Toys", note: "Now even lower." },
  { name: "Apple AirTag 2, single", store: "Amazon", category: "Accessories", sale: 18, usual: 29, atl: true, url: "https://link.amazon/B04qpdmMY", source: "9to5Toys", note: "All-time low." },
  { name: "Apple MacBook Neo, 256GB", store: "Amazon", category: "Laptops", sale: 599, usual: 699, atl: false, url: "https://link.amazon/B00DubRkn", source: "9to5Toys", note: "Now even lower." },
  { name: "Apple MacBook Air M5 13-inch, 16GB/512GB", store: "Amazon", category: "Laptops", sale: 999, usual: 1299, atl: false, url: "https://link.amazon/B05iL1ATJ", source: "9to5Toys", note: "$300 off." },
  { name: "Apple MacBook Pro M6 14-inch, 16GB/1TB", store: "Amazon", category: "Laptops", sale: 1779, usual: 1999, atl: true, url: "https://link.amazon/B0aFYaLlT", source: "9to5Toys", note: "All-time low — $220 off." },
  { name: "Apple Mac mini M6, 16GB/256GB", store: "Amazon", category: "Laptops", sale: 779, usual: 899, atl: false, url: "https://link.amazon/B06Di4Xnh", source: "9to5Toys", note: "$120 off." },
  { name: "Samsung Galaxy S26 Ultra, 256GB unlocked", store: "Amazon", category: "Phones", sale: 950, usual: 1400, atl: false, url: "https://link.amazon/B0ij7pyeg", source: "9to5Toys", note: "$450 off the list price." },
  { name: "Google Pixel 11", store: "Amazon", category: "Phones", sale: 692, usual: 899, atl: false, url: "https://amzn.to/3U9EyxC", source: "9to5Toys", note: "Now even lower." },
  { name: "Apple iPhone Air, 256GB", store: "Best Buy", category: "Phones", sale: 800, usual: 1099, atl: false, url: "https://bestbuycreators.7tiv.net/gR1DQr", source: "9to5Toys", note: "Nearly $300 off." },
  { name: "Insignia 55-inch QF Series QLED TV", store: "Best Buy", category: "TVs", sale: 169.99, usual: 399.99, atl: false, url: "https://www.bestbuy.com/black-friday", source: "9to5Toys", note: "Doorbuster — save $230." },
  { name: "LG OLED G5 77-inch TV", store: "Best Buy", category: "TVs", sale: 3499, usual: 4499, atl: false, url: "https://www.bestbuy.com/site/searchpage.jsp?st=LG+OLED+G5+77", source: "Densky", note: "$1,000 off." },
  { name: "Nintendo Switch 2", store: "Amazon", category: "Gaming", sale: 469, usual: 500, atl: false, url: "https://www.amazon.com/s?k=Nintendo+Switch+2", source: "Densky", note: "A rare cut — this console almost never discounts." },
  { name: "Apple iPad mini, A20 Pro", store: "Amazon", category: "Tablets", sale: 599, usual: 699, atl: true, url: "https://link.amazon/B0aTmxI1F", source: "9to5Toys", note: "All-time low — $100 off." },
  { name: "Samsung Galaxy Tab S11, 128GB", store: "Amazon", category: "Tablets", sale: 700, usual: 1000, atl: false, url: "https://www.amazon.com/dp/B0FGKCL9C2", source: "9to5Toys", note: "$300 off." },
  { name: "Apple Pencil, USB-C", store: "Amazon", category: "Accessories", sale: 49, usual: 79, atl: false, url: "https://link.amazon/B00onChzS", source: "9to5Toys", note: "$30 off." },
  { name: "Google Home Speaker, 2026", store: "Best Buy", category: "Smart Home", sale: 80, usual: 100, atl: true, url: "https://bestbuycreators.7tiv.net/m4qW6M", source: "9to5Toys", note: "All-time low." },
  { name: "Yale Assure Lock 2 with Wi-Fi", store: "Best Buy", category: "Smart Home", sale: 175, usual: 300, atl: false, url: "https://bestbuycreators.7tiv.net/AgNXaD", source: "9to5Toys", note: "$125 off." }
];
