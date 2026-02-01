const ad = [
  "iPhone 15 Pro",
  "iPhone 14 Plus",
  "Galaxy S24 Ultra",
  "Galaxy A34",
  "Xiaomi 14",
  "Redmi Note 13 Pro",
  "Redmi 12",
  "Honor Magic 6 Lite",
  "Honor X9b",
  "Oppo Reno 11",
  "Oppo A58",
  "Vivo V30",
  "Vivo Y27",
  "Realme 12 Pro+",
  "Realme C53",
  "Nokia X30",
  "Tecno Camon 20 Pro",
  "Tecno Spark 20C",
  "Infinix Zero 30",
  "Infinix Hot 40i",
  "Honor 90 Lite"
];
const marka = [
  "Apple",
  "Apple",
  "Samsung",
  "Samsung",
  "Xiaomi",
  "Xiaomi",
  "Xiaomi",
  "Honor",
  "Honor",
  "Oppo",
  "Oppo",
  "Vivo",
  "Vivo",
  "Realme",
  "Realme",
  "Nokia",
  "Tecno",
  "Tecno",
  "Infinix",
  "Infinix",
  "Honor"
];

const yaddas = [
  "8/256 GB",   
  "6/128 GB",   
  "12/512 GB",  
  "8/128 GB",   
  "12/256 GB",  
  "8/256 GB",   
  "4/128 GB", 
  "8/256 GB",   
  "12/256 GB",  
  "12/256 GB",  
  "6/128 GB",  
  "12/256 GB",  
  "6/128 GB",  
  "12/512 GB",  
  "6/128 GB",   
  "8/256 GB",   
  "8/256 GB",   
  "4/128 GB",  
  "12/256 GB", 
  "4/128 GB",   
  "8/256 GB" 
];

const qiymet = [
  "2800 AZN",
  "2300 AZN",
  "3200 AZN",
  "750 AZN",
  "1800 AZN",
  "750 AZN",
  "400 AZN",
  "850 AZN",
  "780 AZN",
  "1100 AZN",
  "520 AZN",
  "1050 AZN",
  "480 AZN",
  "980 AZN",
  "450 AZN",
  "900 AZN",
  "650 AZN",
  "380 AZN",
  "720 AZN",
  "360 AZN",
  "700 AZN"
];



const img = [
    "https://w-t.az/storage/products/2023/09/s1MZksDn2S8ekn5ztsyhQYYvDGZWn6QwYt0PBp53-full.jpg" ,
    "https://www.w-t.az/storage/uploads/2023/04/FLzdFzPRxKqt1qEx9MFUHqEVnR3uDvsLrm8Ns0EM.jpg",
    "https://www.w-t.az/storage/products/2024/01/13mA1W3dYLDXrEYGngqB8cgK15Nt5OYfgSz3dlv1-full.jpg",
    "https://www.w-t.az/storage/uploads/2023/04/vjtVo30yva6ZGtJlx0yWMwIphUT6eH8H7hBPVEKK.jpg",
    "https://www.w-t.az/storage/products/2024/03/2Jd5ntPeIvUZ6EtDK2b7IGnNslgcL3x9NAB6u0hm-full.jpg",
    "https://www.w-t.az/storage/products/2024/01/d4I2w0EKhc2lPzxk3Te1gFpBZqmKiG3t97AWV8VT-full.jpg",
    "https://www.w-t.az/storage/products/2023/08/HdJlPbjxgepBggrF1JYMvleX002oxcML9NUFXMsB-full.jpg",
    "https://tienda.movistar.com.ec/media/catalog/product/cache/d730591e49ae7d4a1adb9133c8cae915/h/o/honor-magic-6-lite-silver-doble_1_1_1_.png",
    "https://dubaimobileprice.com/391-large_default/honor-x9-dual-sim-8gb-ram-256gb-5g-midnight-black-at-lowest-price-in-dubai-sharjah-ajman-abu-dhabi-uae.jpg",
    "https://kontakt.az/media/catalog/product/cache/0a8af3db36f01f2d8dc4ea3efada0763/t/m/tm-dg-sbp-1105-sm-2757_11.png",
    "https://www.jibalzone.com/media/5383/conversions/64fee5a424590_a58-4g-1-slider.jpg",
    "https://phonesstorekenya.com/wp-content/uploads/2024/02/Vivo-V30-B.jpg",
    "https://www.phoneplacekenya.com/wp-content/uploads/2023/07/Vivo-Y27.jpg",
    "https://www.phoneplacekenya.com/wp-content/uploads/2024/10/Realme-12-Pro-5G.jpg",
    "https://www.mhcworld.co.za/cdn/shop/files/realme-mobile-phones-realme-c53-dual-sim-256gb-black-32786282152025.png?v=1729333947",
    "https://gadgetcentral.co.ke/wp-content/uploads/2023/05/Nokia-X30-5G.webp",
    "https://soliton.az/images/articles/2023/07/20/20230720042323973_c1_1.jpg",
    "https://www.w-t.az/storage/products/4081/images/2025/03/ST7cFX15L7PneW9tqAzCMkYVRzELfr0HTrkOjCQl-full.jpg",
    "https://soliton.az/images/articles/2023/11/14/thumb20231114102921549.jpg",
    "https://soliton.az/images/articles/2023/12/19/20231219034140925_1.jpg",
    "https://dubaimobileprice.com/382-large_default/honor-90-lite-dual-sim-8gb-ram-256gb-rom-5g-cyan-lake-at-lowest-price-in-dubai-sharjah-ajman-abu-dhabi-uae.jpg"

];

ad.forEach((item, i) => {
  container.innerHTML += `<div
            class="bg-white border border-gray-200 shadow-md w-full max-w-sm rounded-lg overflow-hidden mx-auto mt-4">
            <div class="aspect-[8/7]">
                <img src=${img[i]} class="w-full h-full object-center object-cover" alt="Card image" />
            </div>

            <div class="p-6">
                <div class="flex justify-center gap-32">
                <h2 class="text-blue-400 text-xl font-semibold">${ad[i]}</h2>
                <h2 class="text-amber-300 text-xl font-semibold">${marka[i]}</h2>
                </div>
                <p class="mt-3 text-sm text-slate-500 leading-relaxed text-center">${yaddas[i]}</p>
                <p class="mt-3 text-sm text-slate-500 leading-relaxed text-center">${qiymet[i]}</p>
                <div class="mt-6 flex justify-center">
                <button type="button"
                        class="px-6 py-2.5 rounded-lg text-white text-sm font-medium tracking-wider border-none outline-none bg-blue-600 hover:bg-blue-700 active:bg-blue-600 cursor-pointer">Add</button>
                </div>
            </div>
        </div>`
})