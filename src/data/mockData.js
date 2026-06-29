// 0.1.2 原型演示数据
// 提示：所有门店均为演示数据，地址使用虚拟商圈，联系方式一律为“待核验”

export const mockStores = [
  {
    id: "store_001",
    name: "月影民谣清吧 (演示门店)",
    venueType: "清吧",
    coverTheme: "quiet-bar",
    image: "linear-gradient(135deg, #1e1b4b 0%, #311042 100%)",
    address: "城区示例商圈 A",
    businessHours: "19:00 - 02:00",
    contact: "待核验",
    infoStatus: "待核验",
    safetyTips: [
      "公共区域提示：建议在店内公共大厅或开放式卡座区进行活动。",
      "活动规则提示：倡导小酌聊天，饮酒可选。推行不劝酒、不灌酒规则。"
    ],
    tags: ["驻唱民谣", "预算透明", "不强迫消费"]
  },
  {
    id: "store_002",
    name: "极光桌游空间 (演示门店)",
    venueType: "桌游空间",
    coverTheme: "board-game",
    image: "linear-gradient(135deg, #064e3b 0%, #022c22 100%)",
    address: "城区示例商圈 B",
    businessHours: "13:00 - 23:00",
    contact: "待核验",
    infoStatus: "待核验",
    safetyTips: [
      "公共区域提示：店内设有明亮开放式桌游桌，请在公共区活动。",
      "活动规则提示：健康出行，预算透明，倡导文明益智游戏。"
    ],
    tags: ["轻松桌游", "无烟环境", "预算公开"]
  },
  {
    id: "store_003",
    name: "声浪量贩KTV (演示门店)",
    venueType: "KTV",
    coverTheme: "ktv",
    image: "linear-gradient(135deg, #581c87 0%, #3b0764 100%)",
    address: "城区示例商圈 A",
    businessHours: "14:00 - 02:00",
    contact: "待核验",
    infoStatus: "待核验",
    safetyTips: [
      "公共区域提示：建议在前台明亮处集合，并在中型及以上开放性视野包厢内活动。",
      "活动规则提示：推行不劝酒、不灌酒约定，酒后不驾车。"
    ],
    tags: ["K歌聚会", "明码标价", "文明娱乐"]
  },
  {
    id: "store_004",
    name: "清风阁特色茶馆 (演示门店)",
    venueType: "特色茶馆",
    coverTheme: "tea-house",
    image: "linear-gradient(135deg, #78350f 0%, #451a03 100%)",
    address: "城区示例商圈 C",
    businessHours: "10:00 - 22:30",
    contact: "待核验",
    infoStatus: "待核验",
    safetyTips: [
      "公共区域提示：茶馆为全开放茶区，请在公共视线内品茶交流。",
      "活动规则提示：品茗社交，预算透明，健康出行。"
    ],
    tags: ["静心品茗", "方言交流", "阳光社交"]
  },
  {
    id: "store_005",
    name: "红炉深夜排档 (演示门店)",
    venueType: "宵夜排档",
    coverTheme: "night-food",
    image: "linear-gradient(135deg, #991b1b 0%, #450a0a 100%)",
    address: "城区示例商圈 B",
    businessHours: "18:00 - 03:00",
    contact: "待核验",
    infoStatus: "待核验",
    safetyTips: [
      "公共区域提示：夜市公共客流密集，请选择店内开阔公共餐桌就坐。",
      "活动规则提示：文明聚餐，倡导小酌聊天，饮酒可选，酒后不驾车。"
    ],
    tags: ["看球烧烤", "烟火气", "餐费AA"]
  },
  {
    id: "store_006",
    name: "蓝调爵士清吧 (演示门店)",
    venueType: "清吧",
    coverTheme: "quiet-bar",
    image: "linear-gradient(135deg, #1e3a8a 0%, #172554 100%)",
    address: "城区示例商圈 A",
    businessHours: "20:00 - 02:00",
    contact: "待核验",
    infoStatus: "待核验",
    safetyTips: [
      "公共区域提示：请在公共演艺区就坐，不建议前往偏僻卡座。",
      "活动规则提示：倡导小酌聊天，饮酒可选。推行不劝酒、不灌酒规则。"
    ],
    tags: ["现场爵士", "预算透明", "环境安静"]
  },
  {
    id: "store_007",
    name: "幻影密室逃脱 (演示门店)",
    venueType: "桌游空间",
    coverTheme: "board-game",
    image: "linear-gradient(135deg, #374151 0%, #1f2937 100%)",
    address: "城区示例商圈 B",
    businessHours: "10:00 - 22:00",
    contact: "待核验",
    infoStatus: "待核验",
    safetyTips: [
      "公共区域提示：请在开放搜证区进行脑力推理游戏。",
      "活动规则提示：纯智力解密，严禁剧烈肢体冲突，倡导健康交往。"
    ],
    tags: ["实景解密", "桌游社交", "文明互动"]
  },
  {
    id: "store_008",
    name: "星夜量贩歌城 (演示门店)",
    venueType: "KTV",
    coverTheme: "ktv",
    image: "linear-gradient(135deg, #701a75 0%, #4a044e 100%)",
    address: "城区示例商圈 C",
    businessHours: "13:00 - 01:00",
    contact: "待核验",
    infoStatus: "待核验",
    safetyTips: [
      "公共区域提示：建议在公共通道明亮区会合，保持视线通透。",
      "活动规则提示：文明唱歌，倡导不劝酒、不灌酒，推行酒后不驾车约定。"
    ],
    tags: ["音响优质", "平摊消费", "适合团建"]
  },
  {
    id: "store_009",
    name: "松风围炉茶社 (演示门店)",
    venueType: "特色茶馆",
    coverTheme: "tea-house",
    image: "linear-gradient(135deg, #065f46 0%, #064e3b 100%)",
    address: "城区示例商圈 C",
    businessHours: "09:30 - 22:00",
    contact: "待核验",
    infoStatus: "待核验",
    safetyTips: [
      "公共区域提示：请在露天中庭公共位置品茶，注意防范台阶滑倒。",
      "活动规则提示：新中式品茗，预算透明，提倡健康作息。"
    ],
    tags: ["中式围炉", "低声畅谈", "阳光社交"]
  },
  {
    id: "store_010",
    name: "避风港烧烤大排档 (演示门店)",
    venueType: "宵夜排档",
    coverTheme: "night-food",
    image: "linear-gradient(135deg, #854d0e 0%, #713f12 100%)",
    address: "城区示例商圈 A",
    businessHours: "18:00 - 02:00",
    contact: "待核验",
    infoStatus: "待核验",
    safetyTips: [
      "公共区域提示：夜宵人员流动性高，请在商铺大厅卡座就餐。",
      "活动规则提示：特色烧烤聚餐。倡导小酌聊天，饮酒可选，拒绝拼酒灌酒。"
    ],
    tags: ["海鲜烧烤", "明码标价", "酒后不驾车"]
  },
  {
    id: "store_011",
    name: "时光留声清吧 (演示门店)",
    venueType: "清吧",
    coverTheme: "quiet-bar",
    image: "linear-gradient(135deg, #311042 0%, #1e1b4b 100%)",
    address: "城区示例商圈 C",
    businessHours: "19:00 - 01:30",
    contact: "待核验",
    infoStatus: "待核验",
    safetyTips: [
      "公共区域提示：在公共演艺吧台或散座区活动。",
      "活动规则提示：静享经典留声机乐曲。不劝酒、不灌酒、预算透明。"
    ],
    tags: ["复古格调", "安静交流", "价格透明"]
  },
  {
    id: "store_012",
    name: "创世电子竞技空间 (演示门店)",
    venueType: "桌游空间",
    coverTheme: "board-game",
    image: "linear-gradient(135deg, #0f172a 0%, #020617 100%)",
    address: "城区示例商圈 B",
    businessHours: "24小时营业",
    contact: "待核验",
    infoStatus: "待核验",
    safetyTips: [
      "公共区域提示：游戏对决请在宽敞公共开卡区进行。",
      "活动规则提示：电子竞技组队，推行文明交流，拒绝饮酒。"
    ],
    tags: ["开黑组队", "电竞社交", "平摊网费"]
  },
  {
    id: "store_013",
    name: "欢乐颂量贩KTV (演示门店)",
    venueType: "KTV",
    coverTheme: "ktv",
    image: "linear-gradient(135deg, #6b21a8 0%, #581c87 100%)",
    address: "城区示例商圈 D",
    businessHours: "12:00 - 02:00",
    contact: "待核验",
    infoStatus: "待核验",
    safetyTips: [
      "公共区域提示：在公共过道或明亮包厢内集合唱歌。",
      "活动规则提示：怀旧歌会。提倡小酌聊天，饮酒可选，酒后不驾车。"
    ],
    tags: ["阳光会所", "高保真音效", "AA平摊"]
  },
  {
    id: "store_014",
    name: "古道茶话马帮茶社 (演示门店)",
    venueType: "特色茶馆",
    coverTheme: "tea-house",
    image: "linear-gradient(135deg, #9a3412 0%, #7c2d12 100%)",
    address: "城区示例商圈 B",
    businessHours: "10:00 - 22:00",
    contact: "待核验",
    infoStatus: "待核验",
    safetyTips: [
      "公共区域提示：请在公共茶棚品鉴交流，注意防火防尘。",
      "活动规则提示：文山茶马古道文化讨论。纯茶交流，杜绝饮酒。"
    ],
    tags: ["云南普洱", "非遗体验", "预算透明"]
  },
  {
    id: "store_015",
    name: "老城根砂锅排档 (演示门店)",
    venueType: "宵夜排档",
    coverTheme: "night-food",
    image: "linear-gradient(135deg, #991b1b 0%, #7f1d1d 100%)",
    address: "城区示例商圈 A",
    businessHours: "18:00 - 03:00",
    contact: "待核验",
    infoStatus: "待核验",
    safetyTips: [
      "公共区域提示：深夜聚餐请在临街大厅坐席，注意人流安全。",
      "活动规则提示：砂锅菜系与宵夜。倡导不劝酒、不灌酒、酒后不驾车。"
    ],
    tags: ["特色砂锅", "分摊餐费", "深夜食堂"]
  }
];

export const mockGatherings = [
  {
    id: "gath_001",
    storeId: "store_001",
    storeName: "月影民谣清吧 (演示门店)",
    title: "经典民谣小酌聊天局",
    activityType: "驻唱局",
    dateTime: "本周五 20:00 - 22:00",
    maxMembers: 6,
    currentMembersCount: 2,
    budgetMode: "AA制 (预计人均35元)",
    rules: ["公共区域见面", "不强迫消费", "不劝酒、不灌酒", "酒后不驾车"],
    creator: {
      id: "u_creator_001",
      nickname: "小文(演示局主)",
      avatar: "female"
    },
    members: [
      { id: "u_user_002", nickname: "阿壮(演示用户)", avatar: "male" }
    ],
    status: "recruiting",
    description: "喜欢经典民谣的朋友来交流。小酌聊天，饮酒可选，预算透明，我们在公共卡座静静听歌，不劝酒不灌酒。"
  },
  {
    id: "gath_002",
    storeId: "store_002",
    storeName: "极光桌游空间 (演示门店)",
    title: "新手友好《阿瓦隆》桌游局",
    activityType: "桌游局",
    dateTime: "本周六 14:00 - 18:00",
    maxMembers: 8,
    currentMembersCount: 5,
    budgetMode: "AA制 (平摊场地费约25元)",
    rules: ["公共区域见面", "不强迫消费", "不劝酒、不灌酒"],
    creator: {
      id: "u_creator_002",
      nickname: "桌游阿杰(演示局主)",
      avatar: "male"
    },
    members: [
      { id: "u_user_003", nickname: "小美", avatar: "female" },
      { id: "u_user_004", nickname: "晓峰", avatar: "male" },
      { id: "u_user_005", nickname: "莉莉", avatar: "female" },
      { id: "u_user_006", nickname: "小李", avatar: "male" }
    ],
    status: "recruiting",
    description: "经典社交推理桌游，新手包教包会。大家在公共桌游区活动，小酌聊天，饮酒可选，预算透明，文明交友。"
  },
  {
    id: "gath_003",
    storeId: "store_003",
    storeName: "声浪量贩KTV (演示门店)",
    title: "怀旧粤语金曲K歌局",
    activityType: "K歌局",
    dateTime: "本周日 15:00 - 18:00",
    maxMembers: 6,
    currentMembersCount: 3,
    budgetMode: "AA制 (预计人均30元)",
    rules: ["公共区域见面", "不强迫消费", "不劝酒、不灌酒", "酒后不驾车"],
    creator: {
      id: "u_creator_003",
      nickname: "麦霸阿强(演示局主)",
      avatar: "male"
    },
    members: [
      { id: "u_user_007", nickname: "琴琴", avatar: "female" },
      { id: "u_user_008", nickname: "阿龙", avatar: "male" }
    ],
    status: "recruiting",
    description: "周日下午欢唱粤语老歌！我们在商场明亮包厢进行，小酌聊天，饮酒可选，预算透明。坚决遵守酒后不驾车公约。"
  },
  {
    id: "gath_004",
    storeId: "store_005",
    storeName: "红炉深夜排档 (演示门店)",
    title: "英超赛事看球排档局",
    activityType: "看球局",
    dateTime: "本周六 22:00 - 00:30",
    maxMembers: 6,
    currentMembersCount: 4,
    budgetMode: "AA制 (预计人均约50元)",
    rules: ["公共区域见面", "不强迫消费", "不劝酒、不灌酒", "酒后不驾车"],
    creator: {
      id: "u_creator_004",
      nickname: "球迷老陈(演示局主)",
      avatar: "male"
    },
    members: [
      { id: "u_user_009", nickname: "大壮", avatar: "male" },
      { id: "u_user_010", nickname: "阿亮", avatar: "male" },
      { id: "u_user_011", nickname: "超哥", avatar: "male" }
    ],
    status: "recruiting",
    description: "一起在排档大厅屏幕看球就餐。小酌聊天，饮酒可选，严格践行酒后不驾车与不劝酒行为。"
  },
  {
    id: "gath_005",
    storeId: "store_004",
    storeName: "清风阁特色茶馆 (演示门店)",
    title: "特色茶艺与方言小酌聊天局",
    activityType: "小酌聊天",
    dateTime: "下周三 19:30 - 21:30",
    maxMembers: 4,
    currentMembersCount: 2,
    budgetMode: "AA制 (预计人均20元)",
    rules: ["公共区域见面", "不强迫消费", "不劝酒、不灌酒"],
    creator: {
      id: "u_creator_005",
      nickname: "品茗静月(演示局主)",
      avatar: "female"
    },
    members: [
      { id: "u_user_012", nickname: "秀才", avatar: "male" }
    ],
    status: "recruiting",
    description: "晚间茶话会，喝茶聊天，不劝酒不灌酒，预算透明。健康作息，适合在公共茶区交流。"
  },
  {
    id: "gath_006",
    storeId: "store_006",
    storeName: "蓝调爵士清吧 (演示门店)",
    title: "深夜萨克斯听乐小酌聊天局",
    activityType: "小酌聊天",
    dateTime: "本周六 21:00 - 23:00",
    maxMembers: 4,
    currentMembersCount: 1,
    budgetMode: "AA制 (预计人均40元)",
    rules: ["公共区域见面", "不强迫消费", "不劝酒、不灌酒", "酒后不驾车"],
    creator: {
      id: "u_creator_006",
      nickname: "老乐迷(演示局主)",
      avatar: "elder"
    },
    members: [],
    status: "recruiting",
    description: "静享现场萨克斯演奏。小酌聊天，饮酒可选，预算透明，不劝酒不灌酒，散场安全出行。"
  },
  {
    id: "gath_007",
    storeId: "store_007",
    storeName: "幻影密室逃脱 (演示门店)",
    title: "《寻找线索》密室逃脱桌游局",
    activityType: "桌游局",
    dateTime: "下周日 14:00 - 17:00",
    maxMembers: 6,
    currentMembersCount: 3,
    budgetMode: "AA制 (场地费约45元)",
    rules: ["公共区域见面", "不强迫消费", "不劝酒、不灌酒"],
    creator: {
      id: "u_creator_007",
      nickname: "推理达人(演示局主)",
      avatar: "male"
    },
    members: [
      { id: "u_user_013", nickname: "阿宁", avatar: "female" },
      { id: "u_user_014", nickname: "杰仔", avatar: "male" }
    ],
    status: "recruiting",
    description: "高烧脑实景解密。公共区域见面集合，不涉及酒精消费，预算明细平摊，欢迎推理爱好者加入。"
  },
  {
    id: "gath_008",
    storeId: "store_010",
    storeName: "避风港烧烤大排档 (演示门店)",
    title: "看球赛宵夜砂锅局",
    activityType: "看球局",
    dateTime: "本周五 21:30 - 23:30",
    maxMembers: 6,
    currentMembersCount: 2,
    budgetMode: "AA制 (实报实销人均约45元)",
    rules: ["公共区域见面", "不强迫消费", "不劝酒、不灌酒", "酒后不驾车"],
    creator: {
      id: "u_creator_008",
      nickname: "宵夜王(演示局主)",
      avatar: "male"
    },
    members: [
      { id: "u_user_015", nickname: "胖哥", avatar: "male" }
    ],
    status: "recruiting",
    description: "在公共排档卡座宵夜看球。小酌聊天，饮酒可选，预算透明，严格杜绝强行劝酒与酒后驾驶。"
  }
];

export const initialApplications = [];

export const initialMessages = [
  {
    id: "msg_sys_001",
    gatheringId: "gath_001",
    senderId: "system",
    senderName: "系统提示",
    senderAvatar: "system",
    content: "【安全提示】当前为模拟协调会话。线下见面请保持在公共区域，请勿在此透露微信、电话等任何真实私人联系方式。倡导不劝酒、不灌酒、酒后不驾车，不强迫消费。",
    timestamp: "20:00",
    isSystem: true
  },
  {
    id: "msg_user_001",
    gatheringId: "gath_001",
    senderId: "u_creator_001",
    senderName: "小文(演示局主)",
    senderAvatar: "female",
    content: "欢迎阿壮加入！我们周五晚准时在月影民谣清吧大厅开放卡座集合，小酌聊天，饮酒可选，预算透明。",
    timestamp: "20:01",
    isSystem: false
  },
  {
    id: "msg_user_002",
    gatheringId: "gath_001",
    senderId: "u_user_002",
    senderName: "阿壮(演示用户)",
    senderAvatar: "male",
    content: "收到！我们推行不劝酒、不灌酒、酒后不驾车，我点普通饮品哈。",
    timestamp: "20:02",
    isSystem: false
  }
];
