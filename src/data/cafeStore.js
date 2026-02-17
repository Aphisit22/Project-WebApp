// ข้อมูลคาเฟ่เริ่มต้น
const defaultCafes = [
    {
        id: 1,
        name: "April Flavors Cafe",
        image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1000",
        highlight: "สไตล์มินิมอล ถ่ายรูปสวย มุมสระน้ำกลางแจ้ง แสงโพล้เพล้สวยมาก",
        menu: "ครัวซองต์ไข่เค็ม, ยูซุโซดา",
        price: "100-250 THB",
        hours: "09:00 - 18:00",
        rating: 4.5,
        location: "สามพราน, นครปฐม",
        type: "สายคอนเทนต์",
        lat: 13.7234,
        lng: 100.0742,
        facebook: "https://facebook.com",
        instagram: "https://instagram.com"
    },
    {
        id: 2,
        name: "Tree & Tide Riverside",
        image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1000",
        highlight: "ริมแม่น้ำท่าจีน บรรยากาศกลางคืนประดับไฟสวยงาม ลมเย็นสบาย",
        menu: "กุ้งเผา, กาแฟมะพร้าว",
        price: "200-500 THB",
        hours: "09:00 - 21:00",
        rating: 4.7,
        location: "บางเลน, นครปฐม",
        type: "เดท/ครอบครัว",
        lat: 13.9601,
        lng: 100.1667,
        facebook: "https://facebook.com",
        instagram: "https://instagram.com"
    },
    {
        id: 3,
        name: "The Three Little Pigs",
        image: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?q=80&w=1000",
        highlight: "ฟาร์มคาเฟ่ที่มีร่องน้ำและสวนออร์แกนิก เท่ด้วยสไตล์ลอฟท์",
        menu: "น้ำอัญชันมะนาว, อาหารไทยอีสาน",
        price: "150-400 THB",
        hours: "09:00 - 21:00",
        rating: 4.6,
        location: "สามพราน, นครปฐม",
        type: "เพื่อน/ชิลล์",
        lat: 13.7270,
        lng: 100.0680,
        facebook: "https://facebook.com",
        instagram: "https://instagram.com"
    },
    {
        id: 4,
        name: "Whispering Cafe",
        image: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=1000",
        highlight: "แนววินเทจ ลึกลับ ดาร์กแบบเท่ๆ เหมือนหลุดไปในนิทานยุโรป",
        menu: "เค้กโฮมเมด, ชาดอกไม้",
        price: "150-300 THB",
        hours: "09:00 - 18:00",
        rating: 4.8,
        location: "สามพราน, นครปฐม",
        type: "ถ่ายรูปสวย",
        lat: 13.7190,
        lng: 100.0810,
        facebook: "https://facebook.com",
        instagram: "https://instagram.com"
    },
    {
        id: 5,
        name: "Bloom & Brew Garden",
        image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1000",
        highlight: "สวนดอกไม้กลางทุ่งนา กาแฟ Specialty จากไร่บนดอย นั่งชิลล์ได้ทั้งวัน",
        menu: "ลาเต้ลาเวนเดอร์, เค้กส้ม",
        price: "120-280 THB",
        hours: "08:00 - 19:00",
        rating: 4.4,
        location: "กำแพงแสน, นครปฐม",
        type: "สายคอนเทนต์",
        lat: 14.0198,
        lng: 99.9842,
        facebook: "https://facebook.com",
        instagram: "https://instagram.com"
    },
    {
        id: 6,
        name: "Noir Rooftop Lounge",
        image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=1000",
        highlight: "บาร์ดาดฟ้าสไตล์โมเดิร์น วิวเมืองนครปฐมยามค่ำ ค็อกเทลสูตรพิเศษ",
        menu: "มอคเทล Galaxy, บรูชเก็ตต้า",
        price: "200-450 THB",
        hours: "16:00 - 00:00",
        rating: 4.9,
        location: "เมือง, นครปฐม",
        type: "เดท/ครอบครัว",
        lat: 13.8199,
        lng: 100.0614,
        facebook: "https://facebook.com",
        instagram: "https://instagram.com"
    }
];

const STORAGE_KEY = 'np-cafe-data';
const FAVORITES_KEY = 'np-cafe-favorites';

// โหลดข้อมูลจาก localStorage หรือใช้ค่าเริ่มต้น
export function getCafes() {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
            const cafes = JSON.parse(stored);
            // อัพเดทรูปของร้านเดิม (default) ให้ตรงกับโค้ดล่าสุด
            let updated = false;
            cafes.forEach(cafe => {
                const defaultCafe = defaultCafes.find(d => d.id === cafe.id);
                if (defaultCafe && cafe.image !== defaultCafe.image) {
                    cafe.image = defaultCafe.image;
                    updated = true;
                }
            });
            if (updated) {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(cafes));
            }
            return cafes;
        }
    } catch (e) {
        console.error('Error loading cafes:', e);
    }
    // ถ้าไม่มีข้อมูลใน localStorage ให้ใช้ default และบันทึก
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultCafes));
    return [...defaultCafes];
}

// เพิ่มคาเฟ่ใหม่
export function addCafe(cafeData) {
    const cafes = getCafes();
    const newCafe = {
        ...cafeData,
        id: Date.now(),
        rating: cafeData.rating || 4.0,
    };
    cafes.push(newCafe);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cafes));
    return cafes;
}

// ลบคาเฟ่
export function deleteCafe(id) {
    const cafes = getCafes().filter(c => c.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cafes));
    return cafes;
}

// โหลด favorites
export function getFavorites() {
    try {
        const stored = localStorage.getItem(FAVORITES_KEY);
        if (stored) return JSON.parse(stored);
    } catch (e) {
        console.error('Error loading favorites:', e);
    }
    return [];
}

// toggle favorite
export function toggleFavorite(cafeId) {
    const favorites = getFavorites();
    const idx = favorites.indexOf(cafeId);
    if (idx >= 0) {
        favorites.splice(idx, 1);
    } else {
        favorites.push(cafeId);
    }
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    return favorites;
}

// ประเภทคาเฟ่ทั้งหมด
export const CAFE_TYPES = [
    "สายคอนเทนต์",
    "เดท/ครอบครัว",
    "เพื่อน/ชิลล์",
    "ถ่ายรูปสวย",
    "ทำงาน/อ่านหนังสือ",
    "อื่นๆ"
];
