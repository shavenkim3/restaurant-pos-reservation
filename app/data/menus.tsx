export type MenuCategory =
  | "สเต๊ก"
  | "กริลล์"
  | "พาสต้า"
  | "เครื่องเคียง"
  | "เครื่องดื่ม";

export type MenuItem = {
  id: number;
  name: string;
  price: number;
  category: MenuCategory;
  description: string;
  image: string;
};

export const categories: ("ทั้งหมด" | MenuCategory)[] = [
  "ทั้งหมด",
  "สเต๊ก",
  "กริลล์",
  "พาสต้า",
  "เครื่องเคียง",
  "เครื่องดื่ม",
];

export const menus: MenuItem[] = [
  {
    id: 1,
    name: "สเต๊กริบอายพรีเมียม",
    price: 690,
    category: "สเต๊ก",
    description: "ริบอายย่างหอม เนื้อนุ่มฉ่ำ เสิร์ฟพร้อมซอสสูตรพิเศษ",
    image:
      "https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "ทีโบนสเต๊ก",
    price: 790,
    category: "สเต๊ก",
    description: "ทีโบนชิ้นใหญ่ ย่างหอม ได้รสเนื้อเต็มคำ",
    image:
      "https://images.unsplash.com/photo-1600891964092-4316c288032e?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 3,
    name: "เซอร์ลอยน์สเต๊ก",
    price: 590,
    category: "สเต๊ก",
    description: "สเต๊กเนื้อเซอร์ลอยน์ เนื้อแน่น ย่างระดับพอดี",
    image:
      "https://images.unsplash.com/photo-1558030006-450675393462?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 4,
    name: "พอร์คชอปสเต๊ก",
    price: 390,
    category: "สเต๊ก",
    description: "พอร์คชอปหมักเครื่องเทศ ย่างหอม เสิร์ฟพร้อมซอสเกรวี่",
    image:
      "https://images.unsplash.com/photo-1432139555190-58524dae6a55?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 5,
    name: "แซลมอนสเต๊ก",
    price: 450,
    category: "สเต๊ก",
    description: "แซลมอนย่างหนังกรอบ เนื้อนุ่ม เสิร์ฟพร้อมเลมอน",
    image:
      "https://images.unsplash.com/photo-1467003909585-2f8a72700288?q=80&w=1200&auto=format&fit=crop",
  },

  {
    id: 6,
    name: "ซี่โครงหมูบาร์บีคิว",
    price: 590,
    category: "กริลล์",
    description: "ซี่โครงหมูนุ่ม ราดซอสบาร์บีคิวเข้มข้น",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 7,
    name: "ไก่ย่างซอสสไปซี่",
    price: 320,
    category: "กริลล์",
    description: "ไก่ย่างเนื้อนุ่ม รสเผ็ดนิด ๆ พร้อมซอสสูตรเฉพาะ",
    image:
      "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 8,
    name: "หมูย่างพริกไทยดำ",
    price: 280,
    category: "กริลล์",
    description: "หมูหมักพริกไทยดำ ย่างหอม รสเข้มข้น",
    image:
      "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 9,
    name: "กุ้งย่างเนยกระเทียม",
    price: 420,
    category: "กริลล์",
    description: "กุ้งตัวโตย่างเนยกระเทียม หอมมันกำลังดี",
    image:
      "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 10,
    name: "ไส้กรอกรวมย่าง",
    price: 260,
    category: "กริลล์",
    description: "ไส้กรอกรวมหลายรส ย่างร้อน ๆ เสิร์ฟพร้อมซอสมัสตาร์ด",
    image:
      "https://images.unsplash.com/photo-1619740455993-9e612b1af08a?q=80&w=1200&auto=format&fit=crop",
  },

  {
    id: 11,
    name: "พาสต้าเบคอนครีมซอส",
    price: 290,
    category: "พาสต้า",
    description: "เส้นพาสต้าเหนียวนุ่ม คลุกครีมซอสและเบคอนกรอบ",
    image:
      "https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 12,
    name: "สปาเก็ตตี้คาโบนาร่า",
    price: 320,
    category: "พาสต้า",
    description: "คาโบนาร่าครีมมี่ หอมชีสและเบคอน",
    image:
      "https://images.unsplash.com/photo-1612874742237-6526221588e3?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 13,
    name: "สปาเก็ตตี้ซอสมะเขือเทศ",
    price: 260,
    category: "พาสต้า",
    description: "ซอสมะเขือเทศรสกลมกล่อม ทานง่าย",
    image:
      "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 14,
    name: "พาสต้าเพสโต้กุ้ง",
    price: 350,
    category: "พาสต้า",
    description: "เพสโต้หอมใบโหระพา เสิร์ฟพร้อมกุ้งย่าง",
    image:
      "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 15,
    name: "มักกะโรนีชีส",
    price: 240,
    category: "พาสต้า",
    description: "มักกะโรนีอบชีส เนื้อครีมมี่ เหมาะสำหรับคนรักชีส",
    image:
      "https://images.unsplash.com/photo-1543339494-b4cd4f7ba686?q=80&w=1200&auto=format&fit=crop",
  },

  {
    id: 16,
    name: "มันบดทรัฟเฟิล",
    price: 220,
    category: "เครื่องเคียง",
    description: "มันบดเนื้อเนียน หอมกลิ่นทรัฟเฟิล",
    image:
      "https://images.unsplash.com/photo-1633436374961-09b92742047b?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 17,
    name: "สลัดผักย่าง",
    price: 190,
    category: "เครื่องเคียง",
    description: "ผักสดและผักย่าง เสิร์ฟพร้อมน้ำสลัดรสกลมกล่อม",
    image:
      "https://images.unsplash.com/photo-1546793665-c74683f339c1?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 18,
    name: "เฟรนช์ฟรายส์",
    price: 120,
    category: "เครื่องเคียง",
    description: "มันฝรั่งทอดกรอบนอกนุ่มใน เสิร์ฟร้อน ๆ",
    image:
      "https://images.unsplash.com/photo-1576107232684-1279f390859f?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 19,
    name: "หอมทอด",
    price: 140,
    category: "เครื่องเคียง",
    description: "หัวหอมทอดกรอบ รสหอมหวาน ทานคู่กับซอส",
    image:
      "https://images.unsplash.com/photo-1639024471283-03518883512d?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 20,
    name: "ขนมปังกระเทียม",
    price: 130,
    category: "เครื่องเคียง",
    description: "ขนมปังอบกรอบ หอมเนยกระเทียม",
    image:
      "https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?q=80&w=1200&auto=format&fit=crop",
  },

  {
    id: 21,
    name: "เลมอนโซดา",
    price: 120,
    category: "เครื่องดื่ม",
    description: "โซดาเลมอน สดชื่น เหมาะกับเมนูกริลล์",
    image:
      "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 22,
    name: "พีชไอซ์ที",
    price: 110,
    category: "เครื่องดื่ม",
    description: "ชาพีชเย็น กลิ่นหอม รสหวานสดชื่น",
    image:
      "https://images.unsplash.com/photo-1556679343-c7306c1976bc?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 23,
    name: "อเมริกาโน่เย็น",
    price: 95,
    category: "เครื่องดื่ม",
    description: "กาแฟดำเย็น รสเข้ม หอมกาแฟ",
    image:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 24,
    name: "ช็อกโกแลตเย็น",
    price: 120,
    category: "เครื่องดื่ม",
    description: "ช็อกโกแลตเข้มข้น หวานมัน ดื่มง่าย",
    image:
      "https://images.unsplash.com/photo-1577805947697-89e18249d767?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 25,
    name: "สตรอว์เบอร์รีสมูทตี้",
    price: 150,
    category: "เครื่องดื่ม",
    description: "สมูทตี้สตรอว์เบอร์รี รสเปรี้ยวหวาน สดชื่น",
    image:
      "https://images.unsplash.com/photo-1553530666-ba11a7da3888?q=80&w=1200&auto=format&fit=crop",
  },
];