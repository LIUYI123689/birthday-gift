// 知识库内容
const KNOWLEDGE_BASE = `
# 💖 爱情助手知识库 💖

### 1️⃣ 谁是倪豪？
**回答：**  
倪豪是2001年出生的某帅比 😎，精通聊天吹牛 💬，擅长和别人打交道 🤝，是个神ter 🚀✨

---

### 2️⃣ 谁是刘一？
**回答：**  
是一个02年的小美女 👧💖，阔阔爱爱 🥰 但是很有脑袋 🧠✨！！！

---

### 3️⃣ 我们最喜欢玩什么？
**回答：**  
我们最喜欢玩王者 🎮🔥，拼地图 🗺️⚔️

---

### 4️⃣ 我们最喜欢吃什么？
**回答：**  
美蛙鱼头 🐸🐟🌶️（香到爆！🤤）

---

### 5️⃣ 我们在一起多久了？
**回答：**  
从2019年开始快七年啦！！！⏳💞 好久好久的爱 ❤️

---

### 6️⃣ 我们什么时候在一起的？
**回答：**  
我们是在2019年11月21日正式在一起的 📅💘，是一个很重要很甜的日子！

---

### 7️⃣ 我们的爱情日常是怎样的？
**回答：**  
我们经常一起吃吃喝喝 🍜🍢🍻，超级享受美食 🤤💖  
而且我们臭味相投 😝，经常一起发癫 🤪，什么都聊 💬✨  
虽然有时候也会吵架 😤，但我们和好特别快 🤗💞  
我们不仅是情侣，更是最好的朋友 🧑‍🤝‍🧑❤️

---


### 8️⃣ 我们第一次亲吻什么时候？
**回答：**  
是在在一起一个月的时候 💋🥰

---

### 8️⃣ 我们是什么星座？
**回答：**  
刘一是摩羯座，倪豪是金牛座，我们的匹配度高达100% ❤️
`;

// 默认API密钥
const DEFAULT_API_KEY = 'a9ab01a51d1c45dcbdb2cb3703c6f4ba.HLoDzjPOdACH8sKF';

// 对话历史记录
let conversationHistory = [];

// 全局状态
let isHeartLayout = false;

// 封面点击事件
function setupCover() {
    const cover = document.getElementById('cover');
    const mainContainer = document.getElementById('main-container');
    
    if (cover && mainContainer) {
        cover.addEventListener('click', function() {
            cover.style.opacity = '0';
            setTimeout(() => {
                cover.style.display = 'none';
                mainContainer.style.display = 'block';
            }, 500);
        });
    }
}

// 初始化数据
let data = {
    loveDate: '2024-01-01',
    diaries: [],
    photos: [],
    anniversaries: [],
    wishes: [],
    locations: []
};

// 中国地图省份数据 (完整的中国地图轮廓)
const chinaMapData = {
    // 完整的中国地图轮廓背景
    chinaOutline: 'M 60 80 L 220 60 L 260 100 L 280 160 L 260 220 L 220 260 L 140 240 L 100 180 L 80 120 L 60 80 M 120 280 L 200 260 L 240 320 L 220 400 L 140 380 L 100 320 L 120 280 M 220 200 L 280 180 L 320 240 L 300 300 L 240 320 L 200 260 L 220 200 M 280 160 L 350 140 L 380 180 L 360 240 L 320 260 L 280 220 L 280 160 M 380 60 L 580 50 L 620 90 L 600 140 L 520 160 L 460 140 L 400 100 L 380 60 M 680 40 L 780 50 L 800 100 L 760 150 L 700 140 L 670 90 L 680 40 M 700 140 L 760 150 L 750 200 L 700 190 L 680 160 L 700 140 M 670 180 L 720 190 L 710 240 L 660 230 L 650 200 L 670 180 M 560 175 L 650 170 L 660 240 L 580 250 L 560 210 L 560 175 M 500 195 L 560 190 L 560 260 L 500 270 L 500 195 M 460 230 L 520 225 L 520 300 L 460 310 L 460 230 M 620 235 L 720 230 L 720 290 L 640 300 L 620 260 L 620 235 M 540 270 L 620 265 L 620 330 L 540 340 L 540 270 M 640 295 L 720 290 L 720 340 L 660 350 L 640 320 L 640 295 M 600 335 L 660 330 L 660 390 L 600 400 L 600 335 M 660 355 L 720 350 L 720 410 L 660 420 L 660 355 M 520 335 L 600 330 L 600 390 L 520 400 L 520 335 M 520 395 L 600 390 L 600 450 L 520 460 L 520 395 M 600 395 L 660 390 L 660 450 L 600 460 L 600 395 M 660 415 L 720 410 L 720 480 L 660 490 L 660 415 M 380 295 L 480 290 L 480 370 L 380 380 L 380 295 M 480 355 L 520 350 L 520 390 L 480 400 L 480 355 M 480 395 L 520 390 L 520 450 L 480 460 L 480 395 M 400 375 L 500 370 L 500 450 L 400 460 L 400 375 M 620 455 L 700 450 L 700 530 L 620 540 L 620 455 M 540 455 L 620 450 L 620 530 L 540 540 L 540 455 M 660 555 L 700 550 L 700 610 L 660 620 L 660 555',
    
    provinces: [
        { name: '新疆', path: 'M 80 80 L 220 60 L 260 100 L 280 160 L 260 220 L 220 260 L 140 240 L 100 180 L 80 120 Z', center: { x: 170, y: 170 } },
        { name: '西藏', path: 'M 120 280 L 200 260 L 240 320 L 220 400 L 140 380 L 100 320 Z', center: { x: 170, y: 330 } },
        { name: '青海', path: 'M 220 200 L 280 180 L 320 240 L 300 300 L 240 320 L 200 260 Z', center: { x: 260, y: 250 } },
        { name: '甘肃', path: 'M 280 160 L 350 140 L 380 180 L 360 240 L 320 260 L 280 220 Z', center: { x: 320, y: 200 } },
        { name: '内蒙古', path: 'M 380 60 L 580 50 L 620 90 L 600 140 L 520 160 L 460 140 L 400 100 Z', center: { x: 490, y: 105 } },
        { name: '黑龙江', path: 'M 680 40 L 780 50 L 800 100 L 760 150 L 700 140 L 670 90 Z', center: { x: 730, y: 95 } },
        { name: '吉林', path: 'M 700 140 L 760 150 L 750 200 L 700 190 L 680 160 Z', center: { x: 725, y: 170 } },
        { name: '辽宁', path: 'M 670 180 L 720 190 L 710 240 L 660 230 L 650 200 Z', center: { x: 690, y: 210 } },
        { name: '北京', path: 'M 600 180 L 630 175 L 635 205 L 605 210 Z', center: { x: 617, y: 193 } },
        { name: '天津', path: 'M 630 200 L 650 195 L 655 220 L 635 225 Z', center: { x: 642, y: 210 } },
        { name: '河北', path: 'M 560 175 L 650 170 L 660 240 L 580 250 L 560 210 Z', center: { x: 610, y: 205 } },
        { name: '山西', path: 'M 500 195 L 560 190 L 560 260 L 500 270 Z', center: { x: 530, y: 230 } },
        { name: '陕西', path: 'M 460 230 L 520 225 L 520 300 L 460 310 Z', center: { x: 490, y: 268 } },
        { name: '宁夏', path: 'M 420 205 L 460 200 L 460 245 L 420 250 Z', center: { x: 440, y: 228 } },
        { name: '山东', path: 'M 620 235 L 720 230 L 720 290 L 640 300 L 620 260 Z', center: { x: 670, y: 265 } },
        { name: '河南', path: 'M 540 270 L 620 265 L 620 330 L 540 340 Z', center: { x: 580, y: 308 } },
        { name: '江苏', path: 'M 640 295 L 720 290 L 720 340 L 660 350 L 640 320 Z', center: { x: 680, y: 320 } },
        { name: '上海', path: 'M 720 325 L 740 320 L 740 345 L 720 350 Z', center: { x: 730, y: 338 } },
        { name: '安徽', path: 'M 600 335 L 660 330 L 660 390 L 600 400 Z', center: { x: 630, y: 365 } },
        { name: '浙江', path: 'M 660 355 L 720 350 L 720 410 L 660 420 Z', center: { x: 690, y: 385 } },
        { name: '湖北', path: 'M 520 335 L 600 330 L 600 390 L 520 400 Z', center: { x: 560, y: 365 } },
        { name: '湖南', path: 'M 520 395 L 600 390 L 600 450 L 520 460 Z', center: { x: 560, y: 425 } },
        { name: '江西', path: 'M 600 395 L 660 390 L 660 450 L 600 460 Z', center: { x: 630, y: 425 } },
        { name: '福建', path: 'M 660 415 L 720 410 L 720 480 L 660 490 Z', center: { x: 690, y: 450 } },
        { name: '台湾', path: 'M 740 445 L 780 440 L 780 500 L 740 510 Z', center: { x: 760, y: 475 } },
        { name: '四川', path: 'M 380 295 L 480 290 L 480 370 L 380 380 Z', center: { x: 430, y: 335 } },
        { name: '重庆', path: 'M 480 355 L 520 350 L 520 390 L 480 400 Z', center: { x: 500, y: 375 } },
        { name: '贵州', path: 'M 480 395 L 520 390 L 520 450 L 480 460 Z', center: { x: 500, y: 425 } },
        { name: '云南', path: 'M 400 375 L 500 370 L 500 450 L 400 460 Z', center: { x: 450, y: 415 } },
        { name: '广东', path: 'M 620 455 L 700 450 L 700 530 L 620 540 Z', center: { x: 660, y: 495 } },
        { name: '广西', path: 'M 540 455 L 620 450 L 620 530 L 540 540 Z', center: { x: 580, y: 495 } },
        { name: '海南', path: 'M 660 555 L 700 550 L 700 610 L 660 620 Z', center: { x: 680, y: 585 } },
        { name: '香港', path: 'M 680 535 L 700 530 L 700 555 L 680 560 Z', center: { x: 690, y: 548 } },
        { name: '澳门', path: 'M 660 535 L 680 530 L 680 555 L 660 560 Z', center: { x: 670, y: 548 } }
    ],
    cityToProvince: {
        '北京': '北京', '天津': '天津',
        '石家庄': '河北', '唐山': '河北', '秦皇岛': '河北', '邯郸': '河北', '保定': '河北', '张家口': '河北', '承德': '河北', '廊坊': '河北', '沧州': '河北', '衡水': '河北', '邢台': '河北',
        '太原': '山西', '大同': '山西', '运城': '山西', '临汾': '山西', '晋中': '山西', '长治': '山西', '晋城': '山西', '忻州': '山西', '朔州': '山西', '阳泉': '山西', '吕梁': '山西',
        '呼和浩特': '内蒙古', '包头': '内蒙古', '鄂尔多斯': '内蒙古', '赤峰': '内蒙古', '呼伦贝尔': '内蒙古', '通辽': '内蒙古', '乌兰察布': '内蒙古', '巴彦淖尔': '内蒙古', '锡林郭勒': '内蒙古', '乌海': '内蒙古', '阿拉善': '内蒙古', '兴安盟': '内蒙古',
        '沈阳': '辽宁', '大连': '辽宁', '鞍山': '辽宁', '抚顺': '辽宁', '锦州': '辽宁', '营口': '辽宁', '丹东': '辽宁', '葫芦岛': '辽宁', '盘锦': '辽宁', '铁岭': '辽宁', '朝阳': '辽宁', '辽阳': '辽宁', '阜新': '辽宁', '本溪': '辽宁',
        '长春': '吉林', '吉林': '吉林', '延边': '吉林', '四平': '吉林', '通化': '吉林', '白城': '吉林', '松原': '吉林', '白山': '吉林', '辽源': '吉林',
        '哈尔滨': '黑龙江', '齐齐哈尔': '黑龙江', '牡丹江': '黑龙江', '大庆': '黑龙江', '佳木斯': '黑龙江', '鸡西': '黑龙江', '绥化': '黑龙江', '鹤岗': '黑龙江', '双鸭山': '黑龙江', '伊春': '黑龙江', '黑河': '黑龙江', '七台河': '黑龙江', '大兴安岭': '黑龙江',
        '上海': '上海',
        '南京': '江苏', '苏州': '江苏', '无锡': '江苏', '常州': '江苏', '徐州': '江苏', '南通': '江苏', '扬州': '江苏', '盐城': '江苏', '镇江': '江苏', '泰州': '江苏', '淮安': '江苏', '连云港': '江苏', '宿迁': '江苏',
        '杭州': '浙江', '宁波': '浙江', '温州': '浙江', '嘉兴': '浙江', '湖州': '浙江', '绍兴': '浙江', '金华': '浙江', '台州': '浙江', '舟山': '浙江', '衢州': '浙江', '丽水': '浙江',
        '合肥': '安徽', '芜湖': '安徽', '蚌埠': '安徽', '淮南': '安徽', '马鞍山': '安徽', '安庆': '安徽', '黄山': '安徽', '阜阳': '安徽', '宿州': '安徽', '滁州': '安徽', '六安': '安徽', '宣城': '安徽', '池州': '安徽', '铜陵': '安徽', '亳州': '安徽',
        '福州': '福建', '厦门': '福建', '泉州': '福建', '漳州': '福建', '莆田': '福建', '龙岩': '福建', '三明': '福建', '南平': '福建', '宁德': '福建',
        '南昌': '江西', '九江': '江西', '赣州': '江西', '吉安': '江西', '上饶': '江西', '抚州': '江西', '宜春': '江西', '景德镇': '江西', '萍乡': '江西', '新余': '江西', '鹰潭': '江西',
        '济南': '山东', '青岛': '山东', '烟台': '山东', '威海': '山东', '潍坊': '山东', '临沂': '山东', '济宁': '山东', '淄博': '山东', '泰安': '山东', '日照': '山东', '德州': '山东', '聊城': '山东', '滨州': '山东', '菏泽': '山东', '枣庄': '山东', '东营': '山东',
        '郑州': '河南', '洛阳': '河南', '开封': '河南', '南阳': '河南', '信阳': '河南', '安阳': '河南', '新乡': '河南', '许昌': '河南', '焦作': '河南', '驻马店': '河南', '周口': '河南', '商丘': '河南', '平顶山': '河南', '漯河': '河南', '三门峡': '河南', '濮阳': '河南', '鹤壁': '河南',
        '武汉': '湖北', '宜昌': '湖北', '襄阳': '湖北', '荆州': '湖北', '十堰': '湖北', '黄冈': '湖北', '孝感': '湖北', '荆门': '湖北', '咸宁': '湖北', '恩施': '湖北', '鄂州': '湖北', '黄石': '湖北', '随州': '湖北',
        '长沙': '湖南', '株洲': '湖南', '湘潭': '湖南', '衡阳': '湖南', '岳阳': '湖南', '常德': '湖南', '郴州': '湖南', '邵阳': '湖南', '益阳': '湖南', '永州': '湖南', '怀化': '湖南', '娄底': '湖南', '张家界': '湖南', '湘西': '湖南',
        '广州': '广东', '深圳': '广东', '东莞': '广东', '佛山': '广东', '珠海': '广东', '中山': '广东', '惠州': '广东', '汕头': '广东', '江门': '广东', '湛江': '广东', '茂名': '广东', '肇庆': '广东', '揭阳': '广东', '梅州': '广东', '清远': '广东', '韶关': '广东', '潮州': '广东', '河源': '广东', '阳江': '广东', '汕尾': '广东', '云浮': '广东',
        '南宁': '广西', '桂林': '广西', '柳州': '广西', '北海': '广西', '梧州': '广西', '玉林': '广西', '百色': '广西', '钦州': '广西', '河池': '广西', '防城港': '广西', '贵港': '广西', '贺州': '广西', '来宾': '广西', '崇左': '广西',
        '海口': '海南', '三亚': '海南', '儋州': '海南', '三沙': '海南',
        '重庆': '重庆',
        '成都': '四川', '绵阳': '四川', '德阳': '四川', '宜宾': '四川', '乐山': '四川', '南充': '四川', '泸州': '四川', '达州': '四川', '自贡': '四川', '内江': '四川', '遂宁': '四川', '广安': '四川', '眉山': '四川', '资阳': '四川', '雅安': '四川', '广元': '四川', '攀枝花': '四川', '凉山': '四川', '甘孜': '四川', '阿坝': '四川', '巴中': '四川',
        '贵阳': '贵州', '遵义': '贵州', '六盘水': '贵州', '安顺': '贵州', '毕节': '贵州', '铜仁': '贵州', '黔东南': '贵州', '黔南': '贵州', '黔西南': '贵州',
        '昆明': '云南', '丽江': '云南', '大理': '云南', '曲靖': '云南', '玉溪': '云南', '红河': '云南', '楚雄': '云南', '文山': '云南', '普洱': '云南', '保山': '云南', '德宏': '云南', '西双版纳': '云南', '临沧': '云南', '昭通': '云南', '迪庆': '云南', '怒江': '云南',
        '拉萨': '西藏', '日喀则': '西藏', '林芝': '西藏', '山南': '西藏', '昌都': '西藏', '那曲': '西藏', '阿里': '西藏',
        '西安': '陕西', '咸阳': '陕西', '宝鸡': '陕西', '渭南': '陕西', '汉中': '陕西', '延安': '陕西', '榆林': '陕西', '安康': '陕西', '商洛': '陕西', '铜川': '陕西',
        '兰州': '甘肃', '天水': '甘肃', '酒泉': '甘肃', '嘉峪关': '甘肃', '张掖': '甘肃', '武威': '甘肃', '白银': '甘肃', '庆阳': '甘肃', '平凉': '甘肃', '定西': '甘肃', '陇南': '甘肃', '金昌': '甘肃', '临夏': '甘肃', '甘南': '甘肃',
        '西宁': '青海', '海东': '青海', '海西': '青海', '海北': '青海', '海南州': '青海', '黄南': '青海', '果洛': '青海', '玉树': '青海',
        '银川': '宁夏', '石嘴山': '宁夏', '吴忠': '宁夏', '固原': '宁夏', '中卫': '宁夏',
        '乌鲁木齐': '新疆', '喀什': '新疆', '伊犁': '新疆', '阿克苏': '新疆', '哈密': '新疆', '吐鲁番': '新疆', '克拉玛依': '新疆', '昌吉': '新疆', '库尔勒': '新疆', '和田': '新疆', '塔城': '新疆', '阿勒泰': '新疆',
        '香港': '香港', '澳门': '澳门', '台北': '台湾', '高雄': '台湾', '台中': '台湾', '台南': '台湾', '花莲': '台湾',
        '首尔': '韩国', '东京': '日本', '大阪': '日本', '京都': '日本', '北海道': '日本', '冲绳': '日本', '名古屋': '日本', '福冈': '日本', '曼谷': '泰国', '清迈': '泰国', '新加坡': '新加坡', '吉隆坡': '马来西亚', '河内': '越南', '胡志明': '越南', '伦敦': '英国', '巴黎': '法国', '罗马': '意大利', '米兰': '意大利', '巴塞罗那': '西班牙', '马德里': '西班牙', '柏林': '德国', '慕尼黑': '德国', '法兰克福': '德国', '阿姆斯特丹': '荷兰', '维也纳': '奥地利', '布拉格': '捷克', '布达佩斯': '匈牙利', '苏黎世': '瑞士', '莫斯科': '俄罗斯', '圣彼得堡': '俄罗斯', '悉尼': '澳大利亚', '墨尔本': '澳大利亚', '奥克兰': '新西兰', '温哥华': '加拿大', '多伦多': '加拿大', '蒙特利尔': '加拿大', '纽约': '美国', '洛杉矶': '美国', '旧金山': '美国', '拉斯维加斯': '美国', '西雅图': '美国', '芝加哥': '美国', '华盛顿': '美国', '迪拜': '阿联酋', '伊斯坦布尔': '土耳其', '开罗': '埃及', '开普敦': '南非', '雅典': '希腊', '哥本哈根': '丹麦', '赫尔辛基': '芬兰', '奥斯陆': '挪威', '斯德哥尔摩': '瑞典', '加德满都': '尼泊尔'
    }
};

// DOM元素
const sections = document.querySelectorAll('.section');
const navLinks = document.querySelectorAll('.nav-link');
const modal = document.getElementById('modal');
const modalBody = document.getElementById('modal-body');
const closeBtn = document.querySelector('.close');

// 初始化
async function init() {
    loadData();
    setupNavigation();
    setupEventListeners();
    setupCover();
    setupExplorationMap();
    updateLoveDays();
    updateNextAnniversary();
    updateLatestUpdates();
    renderDiaries();
    renderPhotos();
    renderAnniversaries();
    renderWishes();
    await renderTimeline();
    
    setInterval(() => {
        updateLoveDays();
        updateNextAnniversary();
    }, 1000);
}

// 加载数据
function loadData() {
    const savedData = localStorage.getItem('coupleMemories');
    if (savedData) {
        const loadedData = JSON.parse(savedData);
        data.loveDate = loadedData.loveDate || data.loveDate;
        data.diaries = loadedData.diaries || [];
        data.photos = loadedData.photos || [];
        data.anniversaries = loadedData.anniversaries || [];
        data.wishes = loadedData.wishes || [];
        data.locations = loadedData.locations || [];
    }
}

// 保存数据
function saveData() {
    try {
        localStorage.setItem('coupleMemories', JSON.stringify(data));
        return true;
    } catch (error) {
        if (error.name === 'QuotaExceededError' || error.code === 22) {
            showToast('存储空间已满，请删除一些照片后再试', 'error');
            console.error('localStorage quota exceeded:', error);
        } else {
            showToast('保存失败，请重试', 'error');
            console.error('Error saving data:', error);
        }
        return false;
    }
}

// 设置导航
function setupNavigation() {
    const hamburger = document.getElementById('hamburger');
    const navLinksContainer = document.getElementById('nav-links');

    if (hamburger && navLinksContainer) {
        hamburger.addEventListener('click', function() {
            this.classList.toggle('active');
            navLinksContainer.classList.toggle('open');
        });
    }

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            navLinks.forEach(l => l.classList.remove('active'));
            sections.forEach(s => s.classList.remove('active'));
            
            this.classList.add('active');
            const targetId = this.getAttribute('href').substring(1);
            document.getElementById(targetId).classList.add('active');

            if (hamburger && navLinksContainer) {
                hamburger.classList.remove('active');
                navLinksContainer.classList.remove('open');
            }

            if (targetId === 'timeline' && window._echartsInstance) {
                setTimeout(() => {
                    window._echartsInstance.resize();
                }, 100);
            }
        });
    });
}

// 设置事件监听器
function setupEventListeners() {
    // 封面点击事件
    setupCover();
    
    // 关闭模态框
    closeBtn.addEventListener('click', closeModal);
    window.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // 设置在一起的日子
    document.getElementById('set-anniversary').addEventListener('click', showSetLoveDateModal);
    
    // 日记相关
    document.getElementById('add-diary').addEventListener('click', function() { showAddDiaryModal(null); });
    
    // 照片相关
    const uploadPhotoBtn = document.getElementById('upload-photo');
    if (uploadPhotoBtn) {
        uploadPhotoBtn.addEventListener('click', function() { showUploadPhotoModal(null); });
    }
    
    // 一键爱你按钮
    const toggleHeartBtn = document.getElementById('toggle-heart');
    if (toggleHeartBtn) {
        toggleHeartBtn.addEventListener('click', function() {
            isHeartLayout = !isHeartLayout;
            renderPhotos();
        });
    }
    
    // 纪念日相关事件
    const addAnniversaryBtn = document.getElementById('add-anniversary');
    if (addAnniversaryBtn) {
        addAnniversaryBtn.addEventListener('click', function() { showAddAnniversaryModal(null); });
    }
    
    // 愿望清单相关
    const addWishBtn = document.getElementById('add-wish');
    if (addWishBtn) {
        addWishBtn.addEventListener('click', function() { showAddWishModal(null); });
    }
    
    // AI聊天框
    const sendMessageBtn = document.getElementById('send-message');
    if (sendMessageBtn) {
        sendMessageBtn.addEventListener('click', sendMessage);
    }
    const chatInput = document.getElementById('chat-input');
    if (chatInput) {
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }
}

// 获取API密钥
function getAPIKey() {
    return localStorage.getItem('glmApiKey') || DEFAULT_API_KEY;
}

// 设置API密钥
function setAPIKey(key) {
    localStorage.setItem('glmApiKey', key);
}

// 配置API密钥
function configureAPIKey() {
    const currentKey = localStorage.getItem('glmApiKey') || '';
    const content = `
        <h2>设置API密钥</h2>
        <form id="api-key-form">
            <div class="form-group">
                <label for="api-key-input">智谱AI API密钥</label>
                <input type="text" id="api-key-input" placeholder="输入您的API密钥" value="${currentKey}">
                <p style="font-size: 0.8rem; color: var(--text-secondary); margin-top: 0.5rem;">留空将使用默认密钥</p>
            </div>
            <div class="form-actions">
                <button type="button" class="btn" onclick="closeModal()">取消</button>
                <button type="submit" class="btn">保存</button>
            </div>
        </form>
    `;
    
    showModal(content);
    
    document.getElementById('api-key-form').addEventListener('submit', function(e) {
        e.preventDefault();
        const key = document.getElementById('api-key-input').value.trim();
        if (key) {
            setAPIKey(key);
            showToast('API密钥已保存！', 'success');
        } else {
            localStorage.removeItem('glmApiKey');
            showToast('已恢复默认密钥！', 'success');
        }
        closeModal();
    });
}

// 构建系统提示词
function buildSystemPrompt() {
    let relationshipInfo = '';
    
    if (data.loveDate) {
        const loveDate = new Date(data.loveDate);
        const now = new Date();
        const diffTime = Math.abs(now - loveDate);
        const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
        relationshipInfo += `\n当前在一起的天数：${diffDays}天`;
        relationshipInfo += `\n在一起的日期：${data.loveDate}`;
    }
    
    if (data.diaries.length > 0) {
        relationshipInfo += `\n日记数量：${data.diaries.length}篇`;
    }
    
    if (data.photos.length > 0) {
        relationshipInfo += `\n照片数量：${data.photos.length}张`;
    }
    
    if (data.anniversaries.length > 0) {
        relationshipInfo += `\n纪念日数量：${data.anniversaries.length}个`;
        const now = new Date();
        let nextAnniversary = null;
        let minDiff = Infinity;
        
        data.anniversaries.forEach(anniversary => {
            const annivDate = new Date(anniversary.date);
            annivDate.setFullYear(now.getFullYear());
            if (annivDate < now) {
                annivDate.setFullYear(now.getFullYear() + 1);
            }
            const diff = annivDate - now;
            if (diff < minDiff) {
                minDiff = diff;
                nextAnniversary = anniversary;
            }
        });
        
        if (nextAnniversary) {
            const diffDays = Math.ceil(minDiff / (1000 * 60 * 60 * 24));
            relationshipInfo += `\n最近的纪念日：${nextAnniversary.name}，还有${diffDays}天`;
        }
    }
    
    if (data.wishes.length > 0) {
        const pendingWishes = data.wishes.filter(w => w.status === 'pending').length;
        relationshipInfo += `\n愿望清单：共${data.wishes.length}个，待完成${pendingWishes}个`;
    }
    
    return `你是幺和豪的专属爱情助手，一个温暖、贴心、可爱的AI伴侣。你的名字叫"爱情助手"。

## 知识库内容
以下是关于这对情侣的重要信息，请基于这些信息回答问题：
${KNOWLEDGE_BASE}

## 当前关系数据
${relationshipInfo || '暂无记录'}

## 回答要求
1. 基于知识库内容回答问题时，保持活泼可爱的语气，完全按照知识库的格式和内容进行回复，不要增加其他的内容，不要超出知识库的范围！！！
2. 回答要温暖、浪漫、有爱
3. 如果问题涉及知识库中的内容，优先使用知识库的信息
4. 如果问到在一起多久，结合知识库（2019年11月21日开始）和当前日期计算
5. 保持简洁友好，像一个贴心的朋友在聊天
6. 如果不确定的信息，调用glm的大模型进行回答。`;
}

// 显示打字指示器
function showTypingIndicator() {
    const chatMessages = document.getElementById('chat-messages');
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message ai typing-indicator';
    typingDiv.id = 'typing-indicator';
    typingDiv.innerHTML = '<span class="typing-dots"><span>.</span><span>.</span><span>.</span></span>';
    chatMessages.appendChild(typingDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// 隐藏打字指示器
function hideTypingIndicator() {
    const typingIndicator = document.getElementById('typing-indicator');
    if (typingIndicator) {
        typingIndicator.remove();
    }
}

// 发送消息
async function sendMessage() {
    const input = document.getElementById('chat-input');
    const message = input.value.trim();
    
    if (message) {
        // 添加用户消息
        addMessage('user', message);
        input.value = '';
        
        // 显示打字指示器
        showTypingIndicator();
        
        // 获取AI回复
        const aiResponse = await getAIResponse(message);
        
        // 隐藏打字指示器并显示回复
        hideTypingIndicator();
        addMessage('ai', aiResponse);
    }
}

// 添加消息到聊天框
function addMessage(type, content) {
    const chatMessages = document.getElementById('chat-messages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    messageDiv.innerHTML = `<p>${content}</p>`;
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// 调用GLM API获取AI回复
async function getAIResponse(message) {
    const apiKey = getAPIKey();
    
    // 添加用户消息到历史记录
    conversationHistory.push({ role: 'user', content: message });
    
    // 保持最近10条消息
    if (conversationHistory.length > 10) {
        conversationHistory = conversationHistory.slice(-10);
    }
    
    try {
        const systemPrompt = buildSystemPrompt();
        
        const response = await fetch('https://open.bigmodel.cn/api/paas/v4/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`
            },
            body: JSON.stringify({
                model: 'glm-4-flash',
                messages: [
                    { role: 'system', content: systemPrompt },
                    ...conversationHistory
                ],
                temperature: 0.7,
                stream: false
            })
        });
        
        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            console.error('API Error:', response.status, errorData);
            
            if (response.status === 401) {
                return '抱歉，API密钥无效或已过期。请点击设置按钮重新配置API密钥。⚙️';
            } else if (response.status === 429) {
                return '请求太频繁了，请稍等一下再试试哦～ 💫';
            } else {
                return '抱歉，我暂时无法回答，请检查网络连接或稍后再试。🙏';
            }
        }
        
        const data = await response.json();
        const reply = data.choices[0].message.content;
        
        // 添加AI回复到历史记录
        conversationHistory.push({ role: 'assistant', content: reply });
        
        return reply;
    } catch (error) {
        console.error('Error calling GLM API:', error);
        
        // 检查是否是CORS错误
        if (error.message && error.message.includes('Failed to fetch')) {
            return '抱歉，网络连接出现问题。如果您使用的是本地文件访问，请尝试通过HTTP服务器访问此页面。🌐';
        }
        
        return '抱歉，我暂时无法回答，请检查网络连接或API密钥设置。🙏';
    }
}

// 处理点击建议问题
async function askQuestion(question) {
    // 添加用户消息
    addMessage('user', question);
    
    // 显示打字指示器
    showTypingIndicator();
    
    // 获取AI回复
    const aiResponse = await getAIResponse(question);
    
    // 隐藏打字指示器并显示回复
    hideTypingIndicator();
    addMessage('ai', aiResponse);
}

// 显示模态框
function showModal(content) {
    modalBody.innerHTML = content;
    modal.classList.add('show');
}

// 关闭模态框
function closeModal() {
    modal.classList.remove('show');
}

// 显示提示消息
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// 更新在一起天数
function updateLoveDays() {
    if (!data.loveDate) {
        return;
    }
    
    const loveDate = new Date(data.loveDate);
    const now = new Date();
    const diffTime = Math.abs(now - loveDate);
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    const diffHours = Math.floor((diffTime % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const diffMinutes = Math.floor((diffTime % (1000 * 60 * 60)) / (1000 * 60));
    
    document.getElementById('days').textContent = diffDays;
    document.getElementById('hours').textContent = diffHours;
    document.getElementById('minutes').textContent = diffMinutes;
}

// 更新最近的纪念日
function updateNextAnniversary() {
    const container = document.getElementById('next-anniversary-content');
    
    if (data.anniversaries.length === 0) {
        container.innerHTML = '<p class="empty-state">还没有设置纪念日，快来添加吧～</p>';
        return;
    }
    
    const now = new Date();
    let nextAnniversary = null;
    let minDiff = Infinity;
    
    data.anniversaries.forEach(anniversary => {
        const annivDate = new Date(anniversary.date);
        annivDate.setFullYear(now.getFullYear());
        
        if (annivDate < now) {
            annivDate.setFullYear(now.getFullYear() + 1);
        }
        
        const diff = annivDate - now;
        if (diff < minDiff) {
            minDiff = diff;
            nextAnniversary = anniversary;
        }
    });
    
    if (nextAnniversary) {
        const annivDate = new Date(nextAnniversary.date);
        annivDate.setFullYear(now.getFullYear());
        if (annivDate < now) {
            annivDate.setFullYear(now.getFullYear() + 1);
        }
        
        const diffDays = Math.ceil(minDiff / (1000 * 60 * 60 * 24));
        
        container.innerHTML = `
            <h3>${nextAnniversary.name}</h3>
            <p class="countdown">距离还有 ${diffDays} 天</p>
            <p class="anniversary-date">${nextAnniversary.date}</p>
            ${nextAnniversary.description ? `<p>${nextAnniversary.description}</p>` : ''}
        `;
    }
}

// 更新最新动态
function updateLatestUpdates() {
    const container = document.getElementById('latest-updates-content');
    
    // 合并所有动态并按时间排序
    const updates = [];
    
    data.diaries.forEach(diary => {
        updates.push({
            type: 'diary',
            title: diary.title,
            date: diary.date,
            content: diary.content
        });
    });
    
    // 只取最新的一张照片
    if (data.photos.length > 0) {
        const sortedPhotos = [...data.photos].sort((a, b) => new Date(b.date) - new Date(a.date));
        const latestPhoto = sortedPhotos[0];
        updates.push({
            type: 'photo',
            title: latestPhoto.caption || '照片',
            date: latestPhoto.date,
            url: latestPhoto.url
        });
    }
    
    // 只取最新的一个纪念日
    if (data.anniversaries.length > 0) {
        const sortedAnniversaries = [...data.anniversaries].sort((a, b) => new Date(b.date) - new Date(a.date));
        const latestAnniversary = sortedAnniversaries[0];
        updates.push({
            type: 'anniversary',
            title: latestAnniversary.name,
            date: latestAnniversary.date,
            description: latestAnniversary.description
        });
    }
    
    // 只取最新的一个愿望
    if (data.wishes.length > 0) {
        const sortedWishes = [...data.wishes].sort((a, b) => new Date(b.date) - new Date(a.date));
        const latestWish = sortedWishes[0];
        updates.push({
            type: 'wish',
            title: latestWish.title,
            date: latestWish.date,
            status: latestWish.status
        });
    }
    
    // 按时间倒序排序
    updates.sort((a, b) => new Date(b.date) - new Date(a.date));
    
    if (updates.length === 0) {
        container.innerHTML = '<p class="empty-state">还没有动态，快来记录吧～</p>';
        return;
    }
    
    // 显示最新的5条动态
    const latestUpdates = updates.slice(0, 5);
    let html = '';
    
    latestUpdates.forEach(update => {
        html += `
            <div class="update-item">
                <h4>${update.title}</h4>
                <p class="update-date">${update.date}</p>
                ${update.type === 'diary' ? `<p>${update.content.substring(0, 100)}...</p>` : ''}
                ${update.type === 'photo' ? `<img src="${update.url}" alt="${update.title}" style="width: 100px; height: 100px; object-fit: cover; border-radius: 5px;">` : ''}
                ${update.type === 'anniversary' && update.description ? `<p>${update.description}</p>` : ''}
                ${update.type === 'wish' ? `<p>状态: ${update.status === 'completed' ? '已完成' : '未完成'}</p>` : ''}
            </div>
        `;
    });
    
    container.innerHTML = html;
}

// 显示设置在一起的日子模态框
function showSetLoveDateModal() {
    const content = `
        <h2>设置在一起的日子</h2>
        <form id="set-love-date-form">
            <div class="form-group">
                <label for="love-date">选择日期</label>
                <input type="date" id="love-date" required>
            </div>
            <div class="form-actions">
                <button type="button" class="btn" onclick="closeModal()">取消</button>
                <button type="submit" class="btn">保存</button>
            </div>
        </form>
    `;
    
    showModal(content);
    
    // 填充当前值
    if (data.loveDate) {
        document.getElementById('love-date').value = data.loveDate;
    }
    
    // 提交表单
    document.getElementById('set-love-date-form').addEventListener('submit', function(e) {
        e.preventDefault();
        const loveDate = document.getElementById('love-date').value;
        data.loveDate = loveDate;
        saveData();
        updateLoveDays();
        closeModal();
        showToast('设置成功！', 'success');
    });
}

// 显示添加日记模态框
function showAddDiaryModal(diaryId = null) {
    const isEdit = diaryId !== null;
    let diary = null;
    
    if (isEdit) {
        diary = data.diaries.find(d => d.id === diaryId);
        if (!diary) {
            showToast('日记不存在', 'error');
            return;
        }
    }
    
    const content = `
        <h2>${isEdit ? '编辑日记' : '添加日记'}</h2>
        <form id="diary-form">
            <div class="form-group">
                <label for="diary-title">标题</label>
                <input type="text" id="diary-title" required ${isEdit ? `value="${diary.title}"` : ''}>
            </div>
            <div class="form-group">
                <label for="diary-content">内容</label>
                <textarea id="diary-content" required>${isEdit ? diary.content : ''}</textarea>
            </div>
            <div class="form-actions">
                <button type="button" class="btn" onclick="closeModal()">取消</button>
                <button type="submit" class="btn">${isEdit ? '更新' : '保存'}</button>
            </div>
        </form>
    `;
    
    showModal(content);
    
    // 提交表单
    const form = document.getElementById('diary-form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const title = document.getElementById('diary-title').value;
            const content = document.getElementById('diary-content').value;
            const date = new Date().toISOString().split('T')[0];
            
            if (isEdit) {
                // 更新日记
                const index = data.diaries.findIndex(d => d.id === diaryId);
                if (index !== -1) {
                    data.diaries[index] = {
                        ...data.diaries[index],
                        title,
                        content
                    };
                    
                    if (saveData()) {
                        renderDiaries();
                        updateLatestUpdates();
                        renderTimeline();
                        closeModal();
                        showToast('更新成功！', 'success');
                    } else {
                        showToast('更新失败，请重试', 'error');
                    }
                } else {
                    showToast('日记不存在', 'error');
                }
            } else {
                // 添加新日记
                data.diaries.push({
                    id: Date.now().toString(),
                    title,
                    content,
                    date
                });
                
                if (saveData()) {
                    renderDiaries();
                    updateLatestUpdates();
                    renderTimeline();
                    closeModal();
                    showToast('添加成功！', 'success');
                } else {
                    // 保存失败，回滚添加的日记
                    data.diaries.pop();
                    showToast('添加失败，请重试', 'error');
                }
            }
        });
    }
}

// 渲染日记列表
function renderDiaries() {
    const container = document.getElementById('diary-list');
    
    if (data.diaries.length === 0) {
        container.innerHTML = '<p class="empty-state">还没有日记，快来记录你们的美好时光吧～</p>';
        return;
    }
    
    // 按时间倒序排序
    const sortedDiaries = [...data.diaries].sort((a, b) => new Date(b.date) - new Date(a.date));
    
    let html = '';
    sortedDiaries.forEach(diary => {
        html += `
            <div class="diary-card">
                <h3>${diary.title}</h3>
                <p>${diary.content}</p>
                <p class="diary-date">${diary.date}</p>
                <div class="diary-actions">
                    <button class="btn" onclick="showAddDiaryModal('${diary.id}')">编辑</button>
                    <button class="btn" onclick="deleteDiary('${diary.id}')">删除</button>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

// 删除日记
function deleteDiary(id) {
    if (confirm('确定要删除这篇日记吗？')) {
        data.diaries = data.diaries.filter(diary => diary.id !== id);
        saveData();
        renderDiaries();
        updateLatestUpdates();
        renderTimeline();
        showToast('删除成功！', 'success');
    }
}

// 压缩图片函数
function compressImage(file, maxWidth, quality) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        
        reader.onerror = function() {
            reject(new Error('Failed to read file'));
        };
        
        reader.onload = function(e) {
            const img = new Image();
            
            img.onerror = function() {
                reject(new Error('Failed to load image'));
            };
            
            img.onload = function() {
                const canvas = document.createElement('canvas');
                let width = img.width;
                let height = img.height;
                
                // 计算压缩后的尺寸
                if (width > maxWidth) {
                    height = Math.round((height * maxWidth) / width);
                    width = maxWidth;
                }
                
                canvas.width = width;
                canvas.height = height;
                
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, width, height);
                
                // 转换为base64，使用JPEG格式以获得更好的压缩
                const compressedBase64 = canvas.toDataURL('image/jpeg', quality);
                resolve(compressedBase64);
            };
            
            img.src = e.target.result;
        };
        
        reader.readAsDataURL(file);
    });
}

// 保存照片到本地文件夹
async function savePhotoToFolder(base64Data, fileName) {
    try {
        // 尝试使用 File System Access API
        if ('showDirectoryPicker' in window && 'showSaveFilePicker' in window) {
            // 先让用户选择【照片】文件夹
            showToast('请选择 birthday 文件夹中的【照片】文件夹', 'info');
            const directoryHandle = await window.showDirectoryPicker({
                mode: 'readwrite',
                startIn: 'desktop'
            });
            
            // 转换 base64 为 Blob
            const response = await fetch(base64Data);
            const blob = await response.blob();
            
            // 在选定的文件夹中创建文件
            const fileHandle = await directoryHandle.getFileHandle(fileName, { create: true });
            const writable = await fileHandle.createWritable();
            await writable.write(blob);
            await writable.close();
            
            console.log('照片已保存到本地【照片】文件夹');
            showToast('照片已成功保存到【照片】文件夹', 'success');
        } else {
            //  fallback 到传统下载方法
            const link = document.createElement('a');
            link.href = base64Data;
            link.download = fileName;
            link.click();
            
            // 显示保存提示
            showToast('请将照片保存到 birthday 文件夹中的【照片】文件夹', 'info');
        }
    } catch (error) {
        console.error('保存照片失败:', error);
        showToast('保存照片失败，请手动保存到 birthday 文件夹中的【照片】文件夹', 'error');
        
        //  fallback 到传统下载方法
        const link = document.createElement('a');
        link.href = base64Data;
        link.download = fileName;
        link.click();
    }
}

// 显示上传照片模态框
function showUploadPhotoModal(photoId = null) {
    let photo = null;
    if (photoId) {
        photo = data.photos.find(p => p.id === photoId);
    }
    const isEdit = photo !== null;
    const content = `
        <h2>${isEdit ? '编辑照片' : '上传照片'}</h2>
        <form id="photo-form">
            <div class="form-group">
                <label for="photo-file">选择照片</label>
                <input type="file" id="photo-file" accept="image/*" multiple ${!isEdit ? 'required' : ''}>
                <small style="color: var(--text-secondary); font-size: 0.8rem;">支持多选，可同时上传多张照片</small>
            </div>
            <div class="form-group">
                <label for="photo-caption">描述</label>
                <input type="text" id="photo-caption" ${isEdit ? `value="${photo.caption || ''}"` : ''} placeholder="为所有照片添加描述（可选）">
            </div>
            <div class="form-actions">
                <button type="button" class="btn" onclick="closeModal()">取消</button>
                <button type="submit" class="btn">${isEdit ? '更新' : '上传'}</button>
            </div>
        </form>
    `;
    
    showModal(content);
    
    // 提交表单
    const form = document.getElementById('photo-form');
    if (form) {
        form.addEventListener('submit', async function(e) {
            e.preventDefault();
            const fileInput = document.getElementById('photo-file');
            const caption = document.getElementById('photo-caption').value;
            const date = new Date().toISOString().split('T')[0];
            
            if (!isEdit && fileInput.files.length === 0) {
                showToast('请选择照片！', 'error');
                return;
            }
            
            if (isEdit) {
                // 更新照片
                const index = data.photos.findIndex(p => p.id === photo.id);
                if (index !== -1) {
                    data.photos[index] = {
                        ...photo,
                        caption
                    };
                    if (saveData()) {
                        renderPhotos();
                        updateLatestUpdates();
                        renderTimeline();
                        closeModal();
                        showToast('更新成功！', 'success');
                    } else {
                        showToast('更新失败，请重试', 'error');
                    }
                } else {
                    showToast('照片不存在', 'error');
                }
            } else {
                // 上传多张新照片
                const files = Array.from(fileInput.files);
                let successCount = 0;
                let failCount = 0;
                
                try {
                    for (const file of files) {
                        try {
                            // 压缩图片后上传
                            const compressedBase64 = await compressImage(file, 800, 0.7);
                            
                            // 生成文件名
                            const fileName = `${Date.now()}_${Math.random().toString(36).substr(2, 9)}_${file.name}`;
                            
                            data.photos.push({
                                id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
                                url: compressedBase64,
                                fileName: fileName,
                                caption,
                                date
                            });
                            
                            successCount++;
                        } catch (error) {
                            console.error('处理照片失败:', error);
                            failCount++;
                        }
                    }
                    
                    if (saveData()) {
                        renderPhotos();
                        updateLatestUpdates();
                        renderTimeline();
                        closeModal();
                        
                        if (failCount === 0) {
                            showToast(`成功上传 ${successCount} 张照片！`, 'success');
                        } else {
                            showToast(`成功上传 ${successCount} 张照片，${failCount} 张失败`, 'warning');
                        }
                    } else {
                        // 保存失败，回滚添加的照片
                        data.photos.splice(-successCount, successCount);
                        showToast('保存失败，请重试', 'error');
                    }
                } catch (error) {
                    console.error('上传照片失败:', error);
                    showToast('上传失败，请重试', 'error');
                }
            }
        });
    }
}

// 渲染照片墙
function renderPhotos() {
    const container = document.getElementById('photo-grid');
    
    if (data.photos.length === 0) {
        container.innerHTML = '<p class="empty-state">还没有照片，快来上传你们的甜蜜瞬间吧～</p>';
        container.className = 'photo-grid';
        return;
    }
    
    if (isHeartLayout) {
        renderHeartLayout(container);
    } else {
        renderGridLayout(container);
    }
}

// 渲染网格布局
function renderGridLayout(container) {
    container.className = 'photo-grid';
    let html = '';
    data.photos.forEach(photo => {
        html += `
            <div class="photo-item">
                <img src="${photo.url}" alt="${photo.caption || '照片'}">
                ${photo.caption ? `<div class="photo-caption">${photo.caption}</div>` : ''}
                <div class="photo-actions">
                    <button class="btn" onclick="showUploadPhotoModal('${photo.id}')">编辑</button>
                    <button class="btn" onclick="deletePhoto('${photo.id}')">删除</button>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

// 渲染心形布局
function renderHeartLayout(container) {
    container.className = 'photo-heart';
    let html = '';
    data.photos.forEach((photo, index) => {
        html += `
            <div class="heart-photo-item" style="--i: ${index}">
                <img src="${photo.url}" alt="${photo.caption || '照片'}">
                ${photo.caption ? `<div class="photo-caption">${photo.caption}</div>` : ''}
                <div class="photo-actions">
                    <button class="btn" onclick="showUploadPhotoModal('${photo.id}')">编辑</button>
                    <button class="btn" onclick="deletePhoto('${photo.id}')">删除</button>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

// 删除照片
function deletePhoto(id) {
    if (confirm('确定要删除这张照片吗？')) {
        data.photos = data.photos.filter(photo => photo.id !== id);
        saveData();
        renderPhotos();
        updateLatestUpdates();
        renderTimeline();
        showToast('删除成功！', 'success');
    }
}

// 显示添加纪念日模态框
function showAddAnniversaryModal(anniversaryId = null) {
    const isEdit = anniversaryId !== null;
    let anniversary = null;
    
    if (isEdit) {
        anniversary = data.anniversaries.find(a => a.id === anniversaryId);
        if (!anniversary) {
            showToast('纪念日不存在', 'error');
            return;
        }
    }
    
    const content = `
        <h2>${isEdit ? '编辑纪念日' : '添加纪念日'}</h2>
        <form id="anniversary-form">
            <div class="form-group">
                <label for="anniversary-name">名称</label>
                <input type="text" id="anniversary-name" required ${isEdit ? `value="${anniversary.name}"` : ''}>
            </div>
            <div class="form-group">
                <label for="anniversary-date">日期</label>
                <input type="date" id="anniversary-date" required ${isEdit ? `value="${anniversary.date}"` : ''}>
            </div>
            <div class="form-group">
                <label for="anniversary-description">描述</label>
                <textarea id="anniversary-description">${isEdit ? anniversary.description : ''}</textarea>
            </div>
            <div class="form-actions">
                <button type="button" class="btn" onclick="closeModal()">取消</button>
                <button type="submit" class="btn">${isEdit ? '更新' : '保存'}</button>
            </div>
        </form>
    `;
    
    showModal(content);
    
    // 提交表单
    const form = document.getElementById('anniversary-form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('anniversary-name').value;
            const date = document.getElementById('anniversary-date').value;
            const description = document.getElementById('anniversary-description').value;
            
            if (isEdit) {
                // 更新纪念日
                const index = data.anniversaries.findIndex(a => a.id === anniversaryId);
                if (index !== -1) {
                    data.anniversaries[index] = {
                        ...data.anniversaries[index],
                        name,
                        date,
                        description
                    };
                    
                    if (saveData()) {
                        renderAnniversaries();
                        updateNextAnniversary();
                        updateLatestUpdates();
                        renderTimeline();
                        closeModal();
                        showToast('更新成功！', 'success');
                    } else {
                        showToast('更新失败，请重试', 'error');
                    }
                } else {
                    showToast('纪念日不存在', 'error');
                }
            } else {
                // 添加新纪念日
                data.anniversaries.push({
                    id: Date.now().toString(),
                    name,
                    date,
                    description
                });
                
                if (saveData()) {
                    renderAnniversaries();
                    updateNextAnniversary();
                    updateLatestUpdates();
                    renderTimeline();
                    closeModal();
                    showToast('添加成功！', 'success');
                } else {
                    // 保存失败，回滚添加的纪念日
                    data.anniversaries.pop();
                    showToast('添加失败，请重试', 'error');
                }
            }
        });
    }
}

// 渲染纪念日列表
function renderAnniversaries() {
    const container = document.getElementById('anniversary-list');
    
    if (data.anniversaries.length === 0) {
        container.innerHTML = '<p class="empty-state">还没有设置纪念日，快来添加重要的日子吧～</p>';
        return;
    }
    
    // 按日期排序
    const sortedAnniversaries = [...data.anniversaries].sort((a, b) => new Date(a.date) - new Date(b.date));
    
    let html = '';
    const now = new Date();
    
    sortedAnniversaries.forEach(anniversary => {
        const annivDate = new Date(anniversary.date);
        annivDate.setFullYear(now.getFullYear());
        
        if (annivDate < now) {
            annivDate.setFullYear(now.getFullYear() + 1);
        }
        
        const diffTime = annivDate - now;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        html += `
            <div class="anniversary-card">
                <h3>${anniversary.name}</h3>
                <p class="countdown">距离还有 ${diffDays} 天</p>
                <p class="anniversary-date">${anniversary.date}</p>
                ${anniversary.description ? `<p>${anniversary.description}</p>` : ''}
                <div class="diary-actions">
                    <button class="btn" onclick="showAddAnniversaryModal('${anniversary.id}')">编辑</button>
                    <button class="btn" onclick="deleteAnniversary('${anniversary.id}')">删除</button>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

// 删除纪念日
function deleteAnniversary(id) {
    if (confirm('确定要删除这个纪念日吗？')) {
        data.anniversaries = data.anniversaries.filter(anniversary => anniversary.id !== id);
        saveData();
        renderAnniversaries();
        updateNextAnniversary();
        updateLatestUpdates();
        renderTimeline();
        showToast('删除成功！', 'success');
    }
}

// 显示添加愿望模态框
function showAddWishModal(wishId = null) {
    const isEdit = wishId !== null;
    let wish = null;
    
    if (isEdit) {
        wish = data.wishes.find(w => w.id === wishId);
        if (!wish) {
            showToast('愿望不存在', 'error');
            return;
        }
    }
    
    const content = `
        <h2>${isEdit ? '编辑愿望' : '添加愿望'}</h2>
        <form id="wish-form">
            <div class="form-group">
                <label for="wish-title">标题</label>
                <input type="text" id="wish-title" required ${isEdit ? `value="${wish.title}"` : ''}>
            </div>
            <div class="form-group">
                <label for="wish-description">描述</label>
                <textarea id="wish-description">${isEdit ? wish.description : ''}</textarea>
            </div>
            <div class="form-group">
                <label for="wish-category">分类</label>
                <select id="wish-category">
                    <option value="life" ${isEdit && wish.category === 'life' ? 'selected' : ''}>生活</option>
                    <option value="travel" ${isEdit && wish.category === 'travel' ? 'selected' : ''}>旅行</option>
                    <option value="gift" ${isEdit && wish.category === 'gift' ? 'selected' : ''}>礼物</option>
                    <option value="other" ${isEdit && wish.category === 'other' ? 'selected' : ''}>其他</option>
                </select>
            </div>
            <div class="form-actions">
                <button type="button" class="btn" onclick="closeModal()">取消</button>
                <button type="submit" class="btn">${isEdit ? '更新' : '保存'}</button>
            </div>
        </form>
    `;
    
    showModal(content);
    
    // 提交表单
    const form = document.getElementById('wish-form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const title = document.getElementById('wish-title').value;
            const description = document.getElementById('wish-description').value;
            const category = document.getElementById('wish-category').value;
            const date = new Date().toISOString().split('T')[0];
            
            if (isEdit) {
                // 更新愿望
                const index = data.wishes.findIndex(w => w.id === wishId);
                if (index !== -1) {
                    data.wishes[index] = {
                        ...data.wishes[index],
                        title,
                        description,
                        category
                    };
                    
                    if (saveData()) {
                        renderWishes();
                        updateLatestUpdates();
                        renderTimeline();
                        closeModal();
                        showToast('更新成功！', 'success');
                    } else {
                        showToast('更新失败，请重试', 'error');
                    }
                } else {
                    showToast('愿望不存在', 'error');
                }
            } else {
                // 添加新愿望
                data.wishes.push({
                    id: Date.now().toString(),
                    title,
                    description,
                    status: 'pending',
                    category,
                    date
                });
                
                if (saveData()) {
                    renderWishes();
                    updateLatestUpdates();
                    renderTimeline();
                    closeModal();
                    showToast('添加成功！', 'success');
                } else {
                    // 保存失败，回滚添加的愿望
                    data.wishes.pop();
                    showToast('添加失败，请重试', 'error');
                }
            }
        });
    }
}

// 渲染愿望清单
function renderWishes() {
    const container = document.getElementById('wish-list');
    
    if (data.wishes.length === 0) {
        container.innerHTML = '<p class="empty-state">还没有愿望，快来添加你们的共同目标吧～</p>';
        return;
    }
    
    let html = '';
    data.wishes.forEach(wish => {
        html += `
            <div class="wish-item ${wish.status === 'completed' ? 'completed' : ''}">
                <input type="checkbox" class="wish-checkbox" ${wish.status === 'completed' ? 'checked' : ''} onclick="toggleWishStatus('${wish.id}')">
                <div class="wish-content">
                    <h4>${wish.title}</h4>
                    ${wish.description ? `<p>${wish.description}</p>` : ''}
                    <p class="wish-date">${wish.date}</p>
                </div>
                <div class="diary-actions">
                    <button class="btn" onclick="showAddWishModal('${wish.id}')">编辑</button>
                    <button class="btn" onclick="deleteWish('${wish.id}')">删除</button>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

// 切换愿望状态
function toggleWishStatus(id) {
    const wish = data.wishes.find(w => w.id === id);
    if (wish) {
        wish.status = wish.status === 'pending' ? 'completed' : 'pending';
        saveData();
        renderWishes();
        updateLatestUpdates();
        renderTimeline();
        showToast('状态更新成功！', 'success');
    }
}

// 删除愿望
function deleteWish(id) {
    if (confirm('确定要删除这个愿望吗？')) {
        data.wishes = data.wishes.filter(wish => wish.id !== id);
        saveData();
        renderWishes();
        updateLatestUpdates();
        renderTimeline();
        showToast('删除成功！', 'success');
    }
}

// 渲染探险足迹地图
async function renderTimeline() {
    const mapWrapper = document.getElementById('map-wrapper');
    const emptyStateContainer = document.getElementById('empty-state-container');
    const locationListContainer = document.getElementById('location-list-container');
    const chartDom = document.getElementById('china-map');

    if (!mapWrapper || !chartDom) return;

    if (data.locations.length === 0) {
        emptyStateContainer.style.display = 'block';
        mapWrapper.style.display = 'none';
        locationListContainer.innerHTML = '';
        return;
    }

    emptyStateContainer.style.display = 'none';
    mapWrapper.style.display = 'block';

    if (!window._chinaGeo) {
        try {
            const res = await fetch('./china.json');
            if (!res.ok) throw new Error('HTTP ' + res.status);
            window._chinaGeo = await res.json();
        } catch (e) {
            console.error('地图数据加载失败:', e);
            chartDom.innerHTML = '<p style="color:#e53e3e;text-align:center;padding:40px;">地图数据加载失败</p>';
            return;
        }
    }

    const geo = window._chinaGeo;

    const validFeatures = geo.features.filter(f => f.properties.name && f.geometry);
    const cleanGeo = { type: 'FeatureCollection', features: validFeatures };

    if (window._echartsInstance) {
        window._echartsInstance.dispose();
        window._echartsInstance = null;
    }

    await new Promise(resolve => requestAnimationFrame(resolve));

    window._echartsInstance = echarts.init(chartDom, null, { renderer: 'canvas' });
    window.addEventListener('resize', () => {
        if (window._echartsInstance) window._echartsInstance.resize();
    });

    echarts.registerMap('china', cleanGeo);

    const visitedProvinces = new Set();
    data.locations.forEach(loc => {
        const prov = chinaMapData.cityToProvince[loc.name];
        if (prov) visitedProvinces.add(prov);
    });

    const regions = [];
    validFeatures.forEach(f => {
        const name = f.properties.name;
        const isVisited = [...visitedProvinces].some(p => matchProvince(name, p));
        regions.push({
            name: name,
            itemStyle: {
                areaColor: isVisited ? '#3b82f6' : '#252a3a',
                borderColor: isVisited ? '#60a5fa' : '#2a3040',
                borderWidth: isVisited ? 1.5 : 0.8
            },
            emphasis: {
                itemStyle: {
                    areaColor: isVisited ? '#2563eb' : '#2a3040',
                    borderColor: '#60a5fa',
                    borderWidth: 1.5
                }
            }
        });
    });

    const scatterData = [];
    const effectScatterData = [];
    const mapSeen = new Map();
    data.locations.forEach((location, index) => {
        mapSeen.set(location.name, { location, index });
    });

    // 按省份分组，计算每个省份的城市数量
    const provinceCities = new Map();
    for (const { location } of mapSeen.values()) {
        const prov = chinaMapData.cityToProvince[location.name];
        if (prov) {
            if (!provinceCities.has(prov)) provinceCities.set(prov, []);
            provinceCities.get(prov).push(location);
        }
    }

    for (const { location, index } of mapSeen.values()) {
        const prov = chinaMapData.cityToProvince[location.name];
        if (!prov) continue;
        const feature = validFeatures.find(f => matchProvince(f.properties.name, prov));
        if (!feature) continue;
        const centerCoord = feature.properties.center || feature.properties.centroid;
        if (!centerCoord) continue;

        // 计算偏移：同一省份多个城市时，径向散开
        const citiesInProv = provinceCities.get(prov) || [];
        let offsetLng = 0;
        let offsetLat = 0;
        if (citiesInProv.length > 1) {
            const cityIdx = citiesInProv.findIndex(c => c.name === location.name);
            const angle = (cityIdx / citiesInProv.length) * Math.PI * 2;
            const radius = 1.2; // 偏移半径（度）
            offsetLng = Math.cos(angle) * radius;
            offsetLat = Math.sin(angle) * radius;
        }

        const item = {
            name: location.name,
            value: [centerCoord[0] + offsetLng, centerCoord[1] + offsetLat, index + 1],
            date: location.date || '',
            description: location.description || ''
        };
        scatterData.push(item);
        effectScatterData.push({
            ...item,
            value: [...centerCoord, index + 1] // 光效保持在中心
        });
    }

    const option = {
        backgroundColor: '#1a1e2e',
        tooltip: {
            trigger: 'item',
            backgroundColor: 'rgba(20, 24, 40, 0.9)',
            borderColor: '#3b82f6',
            borderWidth: 1,
            padding: [12, 16],
            textStyle: {
                color: '#e2e8f0',
                fontSize: 13
            },
            formatter: function(params) {
                if (params.seriesType === 'effectScatter' || params.seriesType === 'scatter') {
                    const d = params.data;
                    let html = `<div style="font-weight:700;font-size:15px;color:#60a5fa;margin-bottom:6px;">📍 ${d.name}</div>`;
                    if (d.date) html += `<div style="color:#f59e0b;margin-bottom:4px;">📅 ${d.date}</div>`;
                    if (d.description) html += `<div style="color:#94a3b8;font-size:12px;">${d.description}</div>`;
                    return html;
                }
                return params.name;
            }
        },
        geo: {
            map: 'china',
            roam: true,
            zoom: 1.2,
            center: [104, 37.5],
            scaleLimit: { min: 0.8, max: 5 },
            label: {
                show: false
            },
            emphasis: {
                label: {
                    show: true,
                    color: '#e2e8f0',
                    fontSize: 11
                }
            },
            itemStyle: {
                areaColor: '#252a3a',
                borderColor: '#2a3040',
                borderWidth: 0.8
            },
            regions: regions
        },
        series: [
            {
                name: '探险足迹',
                type: 'scatter',
                coordinateSystem: 'geo',
                data: scatterData,
                symbol: 'pin',
                symbolSize: 40,
                label: {
                    show: true,
                    formatter: '{b}',
                    position: 'top',
                    color: '#f59e0b',
                    fontSize: 11,
                    fontWeight: 700,
                    textBorderColor: '#1a1e2e',
                    textBorderWidth: 2
                },
                itemStyle: {
                    color: '#ef4444',
                    shadowBlur: 10,
                    shadowColor: 'rgba(239, 68, 68, 0.5)'
                },
                zlevel: 2
            },
            {
                name: '足迹光效',
                type: 'effectScatter',
                coordinateSystem: 'geo',
                data: effectScatterData,
                symbol: 'circle',
                symbolSize: 8,
                showEffectOn: 'render',
                rippleEffect: {
                    brushType: 'stroke',
                    scale: 4,
                    period: 4
                },
                label: {
                    show: false
                },
                itemStyle: {
                    color: '#fbbf24',
                    shadowBlur: 15,
                    shadowColor: 'rgba(251, 191, 36, 0.6)'
                },
                zlevel: 3
            }
        ]
    };

    window._echartsInstance.setOption(option, true);
    window._echartsInstance.resize();

    let listHtml = '';
    const seen = new Map();
    data.locations.forEach(location => {
        seen.set(location.name, location);
    });
    for (const location of seen.values()) {
        listHtml += `
            <div class="location-card">
                <h4>${location.name}</h4>
                ${location.description ? `<p>${location.description}</p>` : ''}
                <p class="location-date">${location.date}</p>
                <div class="location-card-actions">
                    <button class="btn" onclick="showAddLocationModal('${location.id}')">编辑</button>
                    <button class="btn" onclick="deleteLocation('${location.id}')">删除</button>
                </div>
            </div>`;
    }
    locationListContainer.innerHTML = listHtml;
}

function matchProvince(geoName, shortName) {
    if (geoName === shortName) return true;
    if (geoName.startsWith(shortName)) return true;
    if (shortName.length >= 2 && geoName.includes(shortName)) return true;
    const geoShort = geoName.replace(/[市省自治区特别行政区壮族回族维吾尔族]/g, '');
    if (geoShort === shortName) return true;
    return false;
}

// 显示时间线项目详情
function showTimelineItemDetails(event) {
    // 这里可以显示更详细的信息
    console.log('Show details for:', event);
}

// 编辑时间线项目
function editTimelineItem(event) {
    switch (event.type) {
        case 'diary':
            const diary = data.diaries.find(d => d.id === event.id);
            if (diary) {
                showAddDiaryModal(diary);
            }
            break;
        case 'photo':
            const photo = data.photos.find(p => p.id === event.id);
            if (photo) {
                showUploadPhotoModal(photo);
            }
            break;
        case 'anniversary':
            const anniversary = data.anniversaries.find(a => a.id === event.id);
            if (anniversary) {
                showAddAnniversaryModal(anniversary);
            }
            break;
        case 'wish':
            const wish = data.wishes.find(w => w.id === event.id);
            if (wish) {
                showAddWishModal(wish);
            }
            break;
    }
}

// 删除时间线项目
function deleteTimelineItem(type, id) {
    if (confirm('确定要删除这个记录吗？')) {
        switch (type) {
            case 'diary':
                data.diaries = data.diaries.filter(d => d.id !== id);
                break;
            case 'photo':
                data.photos = data.photos.filter(p => p.id !== id);
                break;
            case 'anniversary':
                data.anniversaries = data.anniversaries.filter(a => a.id !== id);
                break;
            case 'wish':
                data.wishes = data.wishes.filter(w => w.id !== id);
                break;
        }
        saveData();
        renderTimeline();
        renderDiaries();
        renderPhotos();
        renderAnniversaries();
        renderWishes();
        updateLatestUpdates();
        updateNextAnniversary();
        showToast('删除成功！', 'success');
    }
}

// 添加地点
function showAddLocationModal(locationId) {
    const location = locationId ? data.locations.find(l => l.id === locationId) : null;
    const isEdit = !!location;
    const currentCity = location ? location.name : '';
    const currentProvince = location ? (chinaMapData.cityToProvince[location.name] || '') : '';
    
    modalBody.innerHTML = `
        <h2>${isEdit ? '编辑地点' : '添加探险地点'}</h2>
        <form id="locationForm">
            <div class="form-group">
                <label for="locationSearch">地点</label>
                <div class="city-search-wrapper">
                    <input type="text" id="locationSearch" placeholder="搜索城市名称..." value="${currentCity}" autocomplete="off" required>
                    <input type="hidden" id="locationName" value="${currentCity}">
                    <div class="city-search-results" id="citySearchResults"></div>
                </div>
                ${currentProvince ? `<div class="selected-city-info" id="selectedCityInfo">${currentCity} · ${currentProvince}</div>` : '<div class="selected-city-info" id="selectedCityInfo"></div>'}
            </div>
            <div class="form-group">
                <label for="locationDate">日期</label>
                <input type="date" id="locationDate" value="${location ? location.date : new Date().toISOString().split('T')[0]}" required>
            </div>
            <div class="form-group">
                <label for="locationDescription">描述（可选）</label>
                <textarea id="locationDescription" rows="3">${location ? location.description || '' : ''}</textarea>
            </div>
            <div class="modal-actions">
                <button type="submit" class="btn">${isEdit ? '保存' : '添加'}</button>
                <button type="button" class="btn btn-secondary" onclick="closeModal()">取消</button>
            </div>
        </form>
    `;
    
    const searchInput = document.getElementById('locationSearch');
    const hiddenInput = document.getElementById('locationName');
    const resultsContainer = document.getElementById('citySearchResults');
    const cityInfo = document.getElementById('selectedCityInfo');
    const allCities = Object.keys(chinaMapData.cityToProvince);
    
    function filterCities(query) {
        if (!query.trim()) {
            resultsContainer.style.display = 'none';
            return;
        }
        const q = query.trim().toLowerCase();
        const matches = allCities.filter(city => {
            const province = chinaMapData.cityToProvince[city];
            return city.toLowerCase().includes(q) || province.toLowerCase().includes(q);
        }).slice(0, 30);
        
        if (matches.length === 0) {
            resultsContainer.innerHTML = '<div class="city-search-no-result">未找到匹配的城市</div>';
            resultsContainer.style.display = 'block';
            return;
        }
        
        resultsContainer.innerHTML = matches.map(city => {
            const province = chinaMapData.cityToProvince[city];
            const highlighted = city.replace(new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi'), '<mark>$1</mark>');
            return `<div class="city-search-item" data-city="${city}">${highlighted} <span class="city-province">${province}</span></div>`;
        }).join('');
        resultsContainer.style.display = 'block';
    }
    
    searchInput.addEventListener('input', function() {
        filterCities(this.value);
        if (this.value.trim() !== hiddenInput.value) {
            hiddenInput.value = '';
            cityInfo.textContent = '';
        }
    });
    
    searchInput.addEventListener('focus', function() {
        if (this.value.trim()) {
            filterCities(this.value);
        }
    });
    
    resultsContainer.addEventListener('click', function(e) {
        const item = e.target.closest('.city-search-item');
        if (item) {
            const city = item.dataset.city;
            const province = chinaMapData.cityToProvince[city];
            searchInput.value = city;
            hiddenInput.value = city;
            cityInfo.textContent = `${city} · ${province}`;
            resultsContainer.style.display = 'none';
        }
    });
    
    document.addEventListener('click', function closeSearchOnOutsideClick(e) {
        if (!e.target.closest('.city-search-wrapper')) {
            resultsContainer.style.display = 'none';
        }
        if (!document.querySelector('.modal.show')) {
            document.removeEventListener('click', closeSearchOnOutsideClick);
        }
    });
    
    document.getElementById('locationForm').onsubmit = async function(e) {
        e.preventDefault();
        
        const name = hiddenInput.value;
        if (!name) {
            showToast('请从列表中选择一个城市', 'error');
            return;
        }
        const date = document.getElementById('locationDate').value;
        const description = document.getElementById('locationDescription').value;
        
        if (isEdit) {
            location.name = name;
            location.date = date;
            location.description = description;
            showToast('地点更新成功！', 'success');
        } else {
            const existIdx = data.locations.findIndex(l => l.name === name);
            if (existIdx !== -1) {
                data.locations[existIdx] = {
                    id: data.locations[existIdx].id,
                    name,
                    date,
                    description
                };
                showToast('地点已更新！', 'success');
            } else {
                const newLocation = {
                    id: Date.now().toString(),
                    name,
                    date,
                    description
                };
                data.locations.push(newLocation);
                showToast('地点添加成功！', 'success');
            }
        }
        
        saveData();
        await renderTimeline();
        closeModal();
    };
    
    modal.classList.add('show');
}

// 删除地点
async function deleteLocation(locationId) {
    if (confirm('确定要删除这个地点吗？')) {
        data.locations = data.locations.filter(l => l.id !== locationId);
        saveData();
        await renderTimeline();
        showToast('地点删除成功！', 'success');
    }
}

// 设置探险足迹的事件监听
function setupExplorationMap() {
    const addLocationBtn = document.getElementById('add-location');
    if (addLocationBtn) {
        addLocationBtn.onclick = function() {
            showAddLocationModal();
        };
    }
};

// 初始化应用
document.addEventListener('DOMContentLoaded', function() {
    init();
});