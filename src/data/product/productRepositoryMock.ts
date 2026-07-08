import { Product, ProductType } from '../../domain/product';
import { ProductRepository } from './productRepository';

const MOCK_PRODUCTS: Product[] = [
    // === 沙發分類 (Sofa) ===
    {
        id: 'sofa-001',
        name: '北歐簡約經典三人座布沙發',
        type: ProductType.Sofa,
        price: 18500,
        description: '採用高密度海綿與透氣亞麻布料，完美契合現代客廳風格，支撐力絕佳。',
        stock: 12,
        size: 'W210 x D85 x H80 cm',
        deliveryInfo: '下單後 5-7 個工作天內專車配送並包含組裝。',
    },
    {
        id: 'sofa-002',
        name: 'L型頂級頂級真皮奢華沙發',
        type: ProductType.Sofa,
        price: 45000,
        description: '嚴選頭層牛皮打造，寬敞舒適的L型設計，適合全家人共度美好時光。',
        stock: 3,
        size: 'W280 x D160 x H85 cm',
        deliveryInfo: '貴重家具專車配送，偏遠地區需酌收運費。',
    },
    {
        id: 'sofa-003',
        name: '日式極簡復古雙人沙發',
        type: ProductType.Sofa,
        price: 12000,
        description: '輕巧體積適合小坪數空間，溫潤木質扶手點綴生活質感。',
        stock: 20,
        size: 'W140 x D75 x H75 cm',
        deliveryInfo: '下單後 3 個工作天內出貨。',
    },
    {
        id: 'sofa-004',
        name: '美式經典單人全包覆搖椅沙發',
        type: ProductType.Sofa,
        price: 8800,
        description: '專屬個人的靜謐角落，具備微搖晃功能，享受極致包覆感。',
        stock: 8,
        size: 'W85 x D90 x H95 cm',
        deliveryInfo: '大件物流配送，僅送至一樓。',
    },
    {
        id: 'sofa-005',
        name: '科技布極致防貓抓機能沙發',
        type: ProductType.Sofa,
        price: 22000,
        description: '寵物家庭首選！耐磨防刮科技布，防潑水且極易清潔。',
        stock: 15,
        size: 'W180 x D85 x H80 cm',
        deliveryInfo: '下單後 5-7 個工作天內專車配送。',
    },
    {
        id: 'sofa-006',
        name: '多功能兩用伸縮沙發床',
        type: ProductType.Sofa,
        price: 15800,
        description: '靈活切換沙發與床鋪模式，工作室或客房親友留宿的最佳解法。',
        stock: 6,
        size: 'W190 x D90 x H85 cm',
        deliveryInfo: '包含專業人員到府安裝與檢測。',
    },

    // === 桌子分類 (Table) ===
    {
        id: 'table-001',
        name: '北歐風天然實木溫潤餐桌',
        type: ProductType.Table,
        price: 14500,
        description: '溫潤北美橡木製作，展現天然木紋美感，全實木結構堅固耐用。',
        stock: 9,
        size: 'W150 x D80 x H75 cm',
        deliveryInfo: '大件物流免運費，需自行簡易組裝（內附工具）。',
    },
    {
        id: 'table-002',
        name: '工業風鐵藝極簡多功能書桌',
        type: ProductType.Table,
        price: 6200,
        description: '黑砂鐵架搭配耐磨木紋板，線條乾淨俐落，提供寬敞的工作檯面。',
        stock: 25,
        size: 'W120 x D60 x H74 cm',
        deliveryInfo: '現貨供應，下單後次日快速出貨。',
    },
    {
        id: 'table-003',
        name: '現代輕奢大理石紋客廳茶幾',
        type: ProductType.Table,
        price: 7800,
        description: '精緻大理石紋理檯面搭配防鏽金屬腳架，點亮客廳奢華氛圍。',
        stock: 14,
        size: 'Ø80 x H45 cm',
        deliveryInfo: '紙箱嚴密包裝配送，避免磕碰。',
    },
    {
        id: 'table-004',
        name: '日式和風多功能摺疊矮桌',
        type: ProductType.Table,
        price: 3200,
        description: '可折疊收納設計，不用時完全不佔空間，租屋族推薦。',
        stock: 40,
        size: 'W90 x D50 x H35 cm',
        deliveryInfo: '超商取貨不可，僅限宅配。',
    },
    {
        id: 'table-005',
        name: '智能人體工學電動升降電腦桌',
        type: ProductType.Table,
        price: 12800,
        description: '具備四檔高度記憶，靜音雙馬達升降順暢，告別久坐疲勞。',
        stock: 11,
        size: 'W140 x D70 x H60-125 cm',
        deliveryInfo: '專車配送，現場由工程人員協助設定與校正。',
    },
    {
        id: 'table-006',
        name: '英倫復古鋼化玻璃圓形餐桌',
        type: ProductType.Table,
        price: 9500,
        description: '高強度鋼化玻璃，安全防爆，圓桌設計拉近用餐時的彼此距離。',
        stock: 5,
        size: 'Ø100 x H75 cm',
        deliveryInfo: '因玻璃材質，採取特殊安全物流配送。',
    },

    // === 椅子分類 (Chair) ===
    {
        id: 'chair-001',
        name: '全功能高階人體工學辦公椅',
        type: ProductType.Chair,
        price: 8500,
        description: '全透氣網布網眼設計，3D立體扶手與可調式腰靠，長時工作不沉悶。',
        stock: 18,
        size: 'W65 x D65 x H115-125 cm',
        deliveryInfo: '全椅組裝完成後配送，拆箱即可使用。',
    },
    {
        id: 'chair-002',
        name: '北歐復古溫潤實木靠背餐椅',
        type: ProductType.Chair,
        price: 2400,
        description: '貼合人體背部曲線的弧形靠背，長坐依然舒適，百搭多種餐桌。',
        stock: 35,
        size: 'W45 x D48 x H78 cm',
        deliveryInfo: '滿四張免運費，基本物流配送。',
    },
    {
        id: 'chair-003',
        name: '午後時光慢活休閒編織搖搖椅',
        type: ProductType.Chair,
        price: 5600,
        description: '手工編織藤條質感，搭配加厚座墊，陽台或陽光房的完美配件。',
        stock: 7,
        size: 'W70 x D95 x H90 cm',
        deliveryInfo: '下單後 3-5 個工作天內送達。',
    },
    {
        id: 'chair-004',
        name: '現代簡約高腳吧檯椅',
        type: ProductType.Chair,
        price: 1980,
        description: '一體成型中空靠背設計，金屬輕量腳架附帶舒適踩腳踏圈。',
        stock: 22,
        size: 'W42 x D42 x H95 (座高75) cm',
        deliveryInfo: '紙箱包裝，隨貨附贈防刮腳墊。',
    },
    {
        id: 'chair-005',
        name: '日式極簡圓形實木疊放凳',
        type: ProductType.Chair,
        price: 850,
        description: '可垂直堆疊收納，不佔空間，親友聚會臨時加座的常備好物。',
        stock: 50,
        size: 'Ø30 x H45 cm',
        deliveryInfo: '支援多件打包配送。',
    },
    {
        id: 'chair-006',
        name: '極致輕量化露營摺疊椅',
        type: ProductType.Chair,
        price: 1480,
        description: '高強度鋁合金支架，單手即可秒收，附贈專屬收納側背包。',
        stock: 30,
        size: 'W55 x D52 x H68 cm',
        deliveryInfo: '可超商取貨，現貨秒發。',
    },

    // === 其他分類 (Other) ===
    {
        id: 'other-001',
        name: '五層超大容量溫潤實木抽屜斗櫃',
        type: ProductType.Other,
        price: 11500,
        description: '分類收納的極致選擇，滑軌靜音滑順，具備防傾倒安全裝置。',
        stock: 4,
        size: 'W80 x D40 x H110 cm',
        deliveryInfo: '含到府防傾倒定位施工。',
    },
    {
        id: 'other-002',
        name: '日式落地多功能全身穿衣鏡',
        type: ProductType.Other,
        price: 3600,
        description: '防爆高畫質鏡面，背面自帶隱藏式掛衣架與置物層板。',
        stock: 13,
        size: 'W40 x D45 x H165 cm',
        deliveryInfo: '打木架包裝安全物流，防止鏡面碎裂。',
    },
    {
        id: 'other-003',
        name: '移動式靜音三層收納推車',
        type: ProductType.Other,
        price: 1250,
        description: '廚房、臥室、工作室皆適用。滾輪帶有煞車固定器，移動滑順。',
        stock: 60,
        size: 'W45 x D35 x H85 cm',
        deliveryInfo: '可超商取貨（需自行組裝）。',
    },
    {
        id: 'other-004',
        name: '現代極簡玄關翻轉透氣鞋櫃',
        type: ProductType.Other,
        price: 5800,
        description: '超薄 17cm 厚度不擋動線，翻轉式開合輕鬆收納十餘雙鞋履。',
        stock: 10,
        size: 'W70 x D17 x H120 cm',
        deliveryInfo: '大件物流配送，基本組裝。',
    },
    {
        id: 'other-005',
        name: '北美松木雙人加大穩固床架',
        type: ProductType.Other,
        price: 19800,
        description: '全實木排骨架結構，受力均勻無異響，預留掃地機器人高度。',
        stock: 5,
        size: 'W182 x L188 x H35 cm',
        deliveryInfo: '專車配送，師傅現場安裝定位。',
    },
    {
        id: 'other-006',
        name: '自由組合幾何積木式書架',
        type: ProductType.Other,
        price: 4500,
        description: '可依據牆面空間水平或垂直自由堆疊、翻轉重組，創造多變端景。',
        stock: 16,
        size: 'W60 x D28 x H60 cm (單個)',
        deliveryInfo: '一組內含兩個方塊書架。',
    }
];

// think: if we need pagination, filter?
// add getProductCategoriesById, refer select smart
// pagination can refer protal pagination module
export class ProductRepositoryMock implements ProductRepository{
    async getProductCategories(): Promise<ProductType[]>{
       return MOCK_PRODUCTS.map(product=>product.type)
    //    return Array.from(new Set(MOCK_PRODUCTS.map(product => product.type)));
    };
    async getProducts(): Promise<Product[]>{
         return MOCK_PRODUCTS;
    };
    async getProductById(id: string): Promise<Product | undefined>{
        return MOCK_PRODUCTS.find(product=>product.id === id);
    };
}
