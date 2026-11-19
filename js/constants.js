export const ALTERS_MAP = {
    "Lava the Purgatory": "Lava Alter",
    "Nearl the Radiant Knight": "Nearl Alter",
    "Greyy the Lightningbearer": "Greyy Alter",
    "Kroos the Keen Glint": "Kroos Alter",
    "Specter the Unchained": "Specter Alter",
    "Ch'en the Holungday": "Ch'en Alter",
    "Skadi the Corrupting Heart": "Skadi Alter",
    "Gavial the Invincible": "Gavial Alter",
    "Texas the Omertosa": "Texas Alter",
    "Reed The Flame Shadow": "Reed Alter",
    "Swire the Elegant Wit": "Swire Alter",
    "Silence the Paradigmatic": "Silence Alter",
    "Eyjafjalla the Hvít Aska": "Eyja Alter",
    "Jessica the Liberated": "Jessica Alter",
    "Hibiscus the Purifier": "Hibiscus Alter",
    "Executor the Ex Foedere": "Executor Alter",
    /* cirilic */
    "Гум": "Gummy",
    "Зима": "Zima",
    "Истина": "Istina",
    "Позёмка": "Pozyomka",
    "Роса": "Poca",
    "Веточки": "Vetochki",
    "Лето": "Leto",
    /* latin */
    "Młynar": "Mlynar",
    "Wiš'adel": "Wisadel",
}

export const OBTAIN_APPROACHES_MAP = {
    "任务奖励": "Mission Reward",
    "活动获得": "Event Acquisition",
    "采购中心": "Shop Purchase",
    "设定集兑换码兑换": "Redeemed via Setting Collection Code",
    "集成战略": "Integrated Strategies (IS Mode)",
    "特典获得": "Special Edition Acquisition",
    "活动赠送": "Event Gift",
    "生息演算": "Reclamation Algorithm (RA Mode)",
    "线下礼包获得": "Offline Gift Pack Acquisition",
    "采购中心、兑换码获得": "Purchase Center, Redeemed via Code"
};

export const CERT_SKINS = [
    '守岁人',
    '报童',
    '遗石',
    '无形悼挽',
    '辛味',
    '皇后一号',
    '植物种志',
    '浅滩律动',
    '妙手玄心',
    '未知的旅行',
    '悠然假日_HD31',
    '幽谷奏鸣',
    '组间休息',
    '见习联结者',
    '“下午茶时光”',
    '威塞克斯的信件',
    '奇工妙想',
    '小鬼当家',
    '快乐卫士',
    '君子兰',
    '八音蛋匠人',
    '无畏',
    '光影',
    '孤寒峭',
    '夏卉 FA661',
    '小憩初醒'
]


export const CN_SKINS_ENGLISH = {
    '繁霜满阶': '' // Matoi
}

export const NO_EFFECT_SKINS = [
    "texas1", "specter1", "courier1", "exusiai1", "cliffheart1", "cuora1", "ifrit1", "sora1", "gummy1", "jessica1", "jessica2",
    "pramanix1", "feater1", "liskarm1", "gavial1", "greythroat1", "midnight1", "beehunter1", "astesia1", "rope2", "provence1",
    "platinum1", "croissant2", "april1", "glaucus1", "texas2", "dobermann1", "firewatch2", "gravel1", "hung1", "tachanka1",
    "shirayuki1", "ayerscarpe1", "flint1", "courier2", "vigna2", "zima2", "folinic1", "perfumer2", "sideroca1", "jaye1",
    "astesia2", "snowsant1", "andreana1", "kafka1", "feater2", "tuye1", "scavenger1", "aurora1", "reed1", "kirara1",
    "blacknight1", "lapluma1", "kazemaru1", "greyyalter1", "mousse1"
];

export const RESIZED_EVENT_REPOSITORY = (eventId) => `https://raw.githubusercontent.com/HermitzPlanner/planner-images/main/events/resized/resized_${eventId}.jpg`
export const SKIN_ICON_REPOSITORY = (plannerId) => `https://raw.githubusercontent.com/HermitzPlanner/planner-images/main/icon/${plannerId}.png`
export const NEW_SKIN_ICON_REPOSITORY = (skinObject) => `https://raw.githubusercontent.com/HermitzPlanner/ArknightsResource/main/avatar/ASSISTANT/${skinObject.skinId.replace(/[@#]/g, "_")}.png`
export const SKIN_PORTRAIT_REPOSITORY = (plannerId) => `https://raw.githubusercontent.com/HermitzPlanner/planner-images/main/portrait/${plannerId}.png`
export const CHAR_ICON_REPOSITORY = (charId) => `https://raw.githubusercontent.com/fexli/ArknightsResource/main/avatar/ASSISTANT/${charId}_1.png`
export const CHAR_PORTRAIT_REPOSITORY = (charId) => `https://raw.githubusercontent.com/fexli/ArknightsResource/main/charpor/${charId}_1.png`
export const CHAR_PORTRAIT_REPOSITORY_2 = (charName) => `https://raw.githubusercontent.com/HermitzPlanner/planner-images/main/operators/portrait/${charName}.png`

export const FASHION_REVIEWS = [
    { edition: 1, timestamp: 1571126400 },
    { edition: 2, timestamp: 1577174400 },
    { edition: 3, timestamp: 1584432000 },
    { edition: 4, timestamp: 1594281600 },
    { edition: 5, timestamp: 1600920000 },
    { edition: 6, timestamp: 1608177600 },
    { edition: 7, timestamp: 1618459200 },
    { edition: 8, timestamp: 1625198400 },
    { edition: 9, timestamp: 1633075200 },
    { edition: 10, timestamp: 1635739200 },
    { edition: 11, timestamp: 1649908800 },
    { edition: 12, timestamp: 1656993600 },
    { edition: 13, timestamp: 1667275200 },
    { edition: 14, timestamp: 1671076800 },
    { edition: 15, timestamp: 1678161600 },
    { edition: 16, timestamp: 1689667200 },
    { edition: 17, timestamp: 1697961600 },
    { edition: 18, timestamp: 1705564800 },
    { edition: 19, timestamp: 1714032000 },
    { edition: 20, timestamp: 1720497600 },
];

export const dynamicSkinsLinks = {
    viviana2: {
        standard: "https://youtu.be/wKmANx5grkg",
        movement1: "https://youtu.be/yie89TxzNp0",
        movement2: "https://youtu.be/h1w36jUYLyc"
    }
}