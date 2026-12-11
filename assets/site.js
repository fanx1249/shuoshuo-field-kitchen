
'use strict';

const crops = [
 ['corn','玉米','Corn','玉米杆 玉米种子',[0,1,2],0,[2,-4,2]],
 ['carrot','胡萝卜','Carrot','萝卜 胡萝卜种子',[0,2,3],0,[-4,2,2]],
 ['potato','土豆','Potato','马铃薯 土豆种子',[0,2,3],0,[2,2,-4]],
 ['tomato','番茄','Toma Root','西红柿 番茄种子',[0,1,2],2,[-2,-2,4]],
 ['asparagus','芦笋','Asparagus','芦笋蕨 芦笋种子',[0,3],0,[2,-4,2]],
 ['eggplant','茄子','Eggplant','茄子种子',[0,2],1,[2,2,-4]],
 ['pumpkin','南瓜','Pumpkin','南瓜种子',[2,3],1,[-4,2,2]],
 ['watermelon','西瓜','Watermelon','西瓜种子',[0,1],2,[4,-2,-2]],
 ['dragonfruit','火龙果','Dragon Fruit','火龙果藤 火龙果种子',[0,1],1,[4,4,-8]],
 ['durian','榴莲','Durian','榴莲种子',[0],0,[4,-8,4]],
 ['garlic','大蒜','Garlic','蒜头 大蒜种子',[0,1,2,3],0,[4,-8,4]],
 ['onion','洋葱','Onion','洋葱种子',[0,1,2],1,[-8,4,4]],
 ['pepper','辣椒','Pepper','辣椒种子',[1,2],0,[4,4,-8]],
 ['pomegranate','石榴','Pomegranate','石榴种子',[0,1],1,[-8,4,4]]
].map(([id,name,en,aliases,seasons,water,nutrients])=>({id,name,en,aliases,seasons,water,nutrients,art:id}));
const kitchenCatalog={"ingredients":{"pomegranate":{"name":"石榴","en":"Pomegranate","tags":{"fruit":1}},"pomegranate_cooked":{"name":"切片熟石榴","en":"Sliced Pomegranate","tags":{"precook":1,"fruit":1}},"dragonfruit":{"name":"火龙果","en":"Dragon Fruit","tags":{"fruit":1}},"dragonfruit_cooked":{"name":"熟火龙果","en":"Prepared Dragon Fruit","tags":{"precook":1,"fruit":1}},"cave_banana":{"name":"香蕉","en":"Banana","tags":{"fruit":1}},"cave_banana_cooked":{"name":"熟香蕉","en":"Cooked Banana","tags":{"precook":1,"fruit":1}},"wormlight":{"name":"发光浆果","en":"Glow Berry","tags":{"fruit":1}},"wormlight_lesser":{"name":"小发光浆果","en":"Lesser Glow Berry","tags":{"fruit":0.5}},"berries":{"name":"浆果","en":"Berries","tags":{"fruit":0.5}},"berries_cooked":{"name":"烤浆果","en":"Roasted Berries","tags":{"precook":1,"fruit":0.5}},"berries_juicy":{"name":"多汁浆果","en":"Juicy Berries","tags":{"fruit":0.5}},"berries_juicy_cooked":{"name":"烤多汁浆果","en":"Roasted Juicy Berries","tags":{"precook":1,"fruit":0.5}},"fig":{"name":"无花果","en":"Fig","tags":{"fruit":0.5}},"fig_cooked":{"name":"熟无花果","en":"Cooked Fig","tags":{"precook":1,"fruit":0.5}},"durian":{"name":"榴莲","en":"Durian","tags":{"fruit":1,"monster":1}},"durian_cooked":{"name":"超臭榴莲","en":"Extra Smelly Durian","tags":{"precook":1,"fruit":1,"monster":1}},"honey":{"name":"蜂蜜","en":"Honey","tags":{"sweetener":1}},"honeycomb":{"name":"蜜脾","en":"Honeycomb","tags":{"sweetener":1}},"royal_jelly":{"name":"蜂王浆","en":"Royal Jelly","tags":{"sweetener":3}},"carrot":{"name":"胡萝卜","en":"Carrot","tags":{"veggie":1}},"carrot_cooked":{"name":"烤胡萝卜","en":"Roasted Carrot","tags":{"precook":1,"veggie":1}},"corn":{"name":"玉米","en":"Corn","tags":{"veggie":1}},"corn_cooked":{"name":"爆米花","en":"Popcorn","tags":{"precook":1,"veggie":1}},"pumpkin":{"name":"南瓜","en":"Pumpkin","tags":{"veggie":1}},"pumpkin_cooked":{"name":"烤南瓜","en":"Hot Pumpkin","tags":{"precook":1,"veggie":1}},"eggplant":{"name":"茄子","en":"Eggplant","tags":{"veggie":1}},"eggplant_cooked":{"name":"烤茄子","en":"Braised Eggplant","tags":{"precook":1,"veggie":1}},"cutlichen":{"name":"苔藓","en":"Lichen","tags":{"veggie":1}},"asparagus":{"name":"芦笋","en":"Asparagus","tags":{"veggie":1}},"asparagus_cooked":{"name":"烤芦笋","en":"Cooked Asparagus","tags":{"precook":1,"veggie":1}},"onion":{"name":"洋葱","en":"Onion","tags":{"veggie":1}},"onion_cooked":{"name":"烤洋葱","en":"Roasted Onion","tags":{"precook":1,"veggie":1}},"garlic":{"name":"大蒜","en":"Garlic","tags":{"veggie":1}},"garlic_cooked":{"name":"烤大蒜","en":"Roasted Garlic","tags":{"precook":1,"veggie":1}},"tomato":{"name":"番茄","en":"Toma Root","tags":{"veggie":1}},"tomato_cooked":{"name":"烤番茄","en":"Roasted Toma Root","tags":{"precook":1,"veggie":1}},"potato":{"name":"土豆","en":"Potato","tags":{"veggie":1}},"potato_cooked":{"name":"烤土豆","en":"Roasted Potato","tags":{"precook":1,"veggie":1}},"pepper":{"name":"辣椒","en":"Pepper","tags":{"veggie":1}},"pepper_cooked":{"name":"烤辣椒","en":"Roasted Pepper","tags":{"precook":1,"veggie":1}},"red_cap":{"name":"红蘑菇","en":"Red Cap","tags":{"veggie":0.5}},"red_cap_cooked":{"name":"熟红蘑菇","en":"Cooked Red Cap","tags":{"precook":1,"veggie":0.5}},"green_cap":{"name":"绿蘑菇","en":"Green Cap","tags":{"veggie":0.5}},"green_cap_cooked":{"name":"熟绿蘑菇","en":"Cooked Green Cap","tags":{"precook":1,"veggie":0.5}},"blue_cap":{"name":"蓝蘑菇","en":"Blue Cap","tags":{"veggie":0.5}},"blue_cap_cooked":{"name":"熟蓝蘑菇","en":"Cooked Blue Cap","tags":{"precook":1,"veggie":0.5}},"moon_cap":{"name":"月亮蘑菇","en":"Moon Shroom","tags":{"veggie":0.5}},"moon_cap_cooked":{"name":"熟月亮蘑菇","en":"Cooked Moon Shroom","tags":{"precook":1,"veggie":0.5}},"meat":{"name":"肉","en":"Meat","tags":{"meat":1}},"meat_cooked":{"name":"熟肉","en":"Cooked Meat","tags":{"precook":1,"meat":1}},"meat_dried":{"name":"肉干","en":"Jerky","tags":{"dried":1,"meat":1}},"monstermeat":{"name":"怪物肉","en":"Monster Meat","tags":{"meat":1,"monster":1}},"monstermeat_cooked":{"name":"熟怪物肉","en":"Cooked Monster Meat","tags":{"precook":1,"meat":1,"monster":1}},"monstermeat_dried":{"name":"怪物肉干","en":"Monster Jerky","tags":{"dried":1,"meat":1,"monster":1}},"froglegs":{"name":"蛙腿","en":"Frog Legs","tags":{"meat":0.5}},"froglegs_cooked":{"name":"熟蛙腿","en":"Cooked Frog Legs","tags":{"precook":1,"meat":0.5}},"drumstick":{"name":"鸟腿","en":"Drumstick","tags":{"meat":0.5}},"drumstick_cooked":{"name":"炸鸟腿","en":"Fried Drumstick","tags":{"precook":1,"meat":0.5}},"batwing":{"name":"洞穴蝙蝠翅膀","en":"Batilisk Wing","tags":{"meat":0.5}},"batwing_cooked":{"name":"熟蝙蝠翅膀","en":"Cooked Batilisk Wing","tags":{"precook":1,"meat":0.5}},"smallmeat":{"name":"小肉","en":"Morsel","tags":{"meat":0.5}},"smallmeat_cooked":{"name":"熟小肉","en":"Cooked Morsel","tags":{"precook":1,"meat":0.5}},"smallmeat_dried":{"name":"小肉干","en":"Small Jerky","tags":{"dried":1,"meat":0.5}},"batnose":{"name":"裸露鼻孔","en":"Naked Nostrils","tags":{"meat":0.5}},"batnose_cooked":{"name":"炭烤鼻孔","en":"Charred Nostrils","tags":{"precook":1,"meat":0.5}},"eel":{"name":"鳗鱼","en":"Eel","tags":{"meat":0.5,"fish":1}},"eel_cooked":{"name":"熟鳗鱼","en":"Cooked Eel","tags":{"precook":1,"meat":0.5,"fish":1}},"pondeel":{"name":"活鳗鱼","en":"Live Eel","tags":{"meat":0.5,"fish":1}},"pondfish":{"name":"淡水鱼","en":"Freshwater Fish","tags":{"meat":0.5,"fish":0.5}},"fishmeat_small":{"name":"小鱼块","en":"Fish Morsel","tags":{"meat":0.5,"fish":0.5}},"fishmeat_small_cooked":{"name":"熟小鱼块","en":"Cooked Fish Morsel","tags":{"precook":1,"meat":0.5,"fish":0.5}},"fishmeat_small_dried":{"name":"小鱼肉干","en":"Small Fishy Jerky","tags":{"dried":1,"meat":0.5,"fish":0.5}},"fishmeat":{"name":"鱼肉","en":"Fish Meat","tags":{"meat":1,"fish":1}},"fishmeat_cooked":{"name":"鱼排","en":"Cooked Fish Meat","tags":{"precook":1,"meat":1,"fish":1}},"fishmeat_dried":{"name":"大鱼肉干","en":"Fishy Jerky","tags":{"dried":1,"meat":1,"fish":1}},"kelp":{"name":"海带叶","en":"Kelp Fronds","tags":{"veggie":0.5}},"kelp_cooked":{"name":"烤海带叶","en":"Cooked Kelp Fronds","tags":{"precook":1,"veggie":0.5}},"kelp_dried":{"name":"干海带叶","en":"Dried Kelp Fronds","tags":{"dried":1,"veggie":0.5}},"mandrake":{"name":"曼德拉草","en":"Mandrake","tags":{"veggie":1,"magic":1}},"mandrake_cooked":{"name":"熟曼德拉草","en":"Cooked Mandrake","tags":{"precook":1,"veggie":1,"magic":1}},"tallbirdegg":{"name":"高脚鸟蛋","en":"Tallbird Egg","tags":{"egg":4}},"tallbirdegg_cooked":{"name":"煎高脚鸟蛋","en":"Fried Tallbird Egg","tags":{"precook":1,"egg":4}},"bird_egg":{"name":"鸟蛋","en":"Egg","tags":{"egg":1}},"bird_egg_cooked":{"name":"熟鸟蛋","en":"Cooked Egg","tags":{"precook":1,"egg":1}},"butterflywings":{"name":"蝴蝶翅膀","en":"Butterfly Wings","tags":{"decoration":2}},"moonbutterflywings":{"name":"月蛾翅膀","en":"Moon Moth Wings","tags":{"decoration":2}},"butter":{"name":"黄油","en":"Butter","tags":{"fat":1,"dairy":1}},"twigs":{"name":"树枝","en":"Twigs","tags":{"inedible":1}},"lightninggoathorn":{"name":"伏特羊角","en":"Volt Goat Horn","tags":{"inedible":1}},"ice":{"name":"冰","en":"Ice","tags":{"frozen":1}},"mole":{"name":"鼹鼠","en":"Moleworm","tags":{"meat":0.5}},"cactus_meat":{"name":"仙人掌肉","en":"Cactus Flesh","tags":{"veggie":1}},"cactus_meat_cooked":{"name":"熟仙人掌肉","en":"Cooked Cactus Flesh","tags":{"precook":1,"veggie":1}},"rock_avocado_fruit_ripe":{"name":"成熟石果","en":"Ripe Stone Fruit","tags":{"veggie":1}},"rock_avocado_fruit_ripe_cooked":{"name":"熟石果","en":"Cooked Stone Fruit","tags":{"precook":1,"veggie":1}},"watermelon":{"name":"西瓜","en":"Watermelon","tags":{"fruit":1}},"watermelon_cooked":{"name":"烤西瓜","en":"Grilled Watermelon","tags":{"precook":1,"fruit":1}},"cactus_flower":{"name":"仙人掌花","en":"Cactus Flower","tags":{"veggie":0.5}},"acorn":{"name":"桦栗果","en":"Birchnut","tags":{"seed":1}},"acorn_cooked":{"name":"烤桦栗果","en":"Roasted Birchnut","tags":{"seed":1}},"goatmilk":{"name":"带电的羊奶","en":"Electric Milk","tags":{"dairy":1}},"milkywhites":{"name":"乳白物","en":"Milky Whites","tags":{"dairy":1}},"nightmarefuel":{"name":"噩梦燃料","en":"Nightmare Fuel","tags":{"inedible":1,"magic":1}},"boneshard":{"name":"骨片","en":"Bone Shards","tags":{"inedible":1}},"wobster_sheller_land":{"name":"龙虾","en":"Wobster","tags":{"meat":1,"fish":1}},"barnacle":{"name":"藤壶","en":"Barnacles","tags":{"meat":0.25,"fish":0.25}},"barnacle_cooked":{"name":"熟藤壶","en":"Cooked Barnacles","tags":{"meat":0.25,"fish":0.25}},"plantmeat":{"name":"叶肉","en":"Leafy Meat","tags":{"meat":1}},"plantmeat_cooked":{"name":"熟叶肉","en":"Cooked Leafy Meat","tags":{"meat":1}},"refined_dust":{"name":"尘土块","en":"Collected Dust","tags":{"decoration":2}},"forgetmelots":{"name":"必忘我","en":"Forget-Me-Lots","tags":{"decoration":1}},"trunk_summer":{"name":"象鼻","en":"Koalefant Trunk","tags":{"meat":1}},"trunk_winter":{"name":"冬象鼻","en":"Winter Koalefant Trunk","tags":{"meat":1}},"trunk_cooked":{"name":"烤象鼻","en":"Koalefant Trunk Steak","tags":{"meat":1}},"ancientfruit_nightvision":{"name":"夜莓","en":"Nightberry","tags":{"fruit":1}},"ancientfruit_nightvision_cooked":{"name":"熟夜莓","en":"Cooked Nightberry","tags":{"precook":1,"fruit":1}},"petals_dried":{"name":"干花瓣","en":"Dried Petals","tags":{"decoration":1,"dried":1}},"foliage_dried":{"name":"干蕨叶","en":"Dried Foliage","tags":{"decoration":1,"dried":1}},"succulent_picked_dried":{"name":"干多肉植物","en":"Dried Succulent","tags":{"decoration":1,"dried":1}},"firenettles_dried":{"name":"干火荨麻","en":"Dried Fire Nettle Frond","tags":{"decoration":1,"dried":1}},"tillweed_dried":{"name":"干犁地草","en":"Dried Tillweed","tags":{"decoration":1,"dried":1}},"moon_tree_blossom_dried":{"name":"干月树花","en":"Dried Lune Tree Blossom","tags":{"decoration":1,"dried":1}},"forgetmelots_dried":{"name":"干必忘我","en":"Dried Forget-Me-Lots","tags":{"decoration":1,"dried":1}},"petals_evil_dried":{"name":"干深色花瓣","en":"Dried Dark Petals","tags":{"decoration":1,"magic":0.5,"dried":1}},"wx78_foodbrick":{"name":"营养砖","en":"Nutribrick","tags":{"inedible":1}},"mitegland":{"name":"热腺","en":"Heat Gland","tags":{"meat":0.5,"monster":0.5}},"mitegland_cooked":{"name":"熟热腺","en":"Cooked Heat Gland","tags":{"precook":1,"meat":0.5,"monster":0.5}},"oceanfish_small_1_inv":{"name":"小孔雀鱼","en":"Runty Guppy","tags":{"meat":0.5,"fish":0.5}},"oceanfish_small_2_inv":{"name":"针鼻喷墨鱼","en":"Needlenosed Squirt","tags":{"meat":0.5,"fish":0.5}},"oceanfish_small_3_inv":{"name":"小饵鱼","en":"Bitty Baitfish","tags":{"meat":0.5,"fish":0.5}},"oceanfish_small_4_inv":{"name":"三文鱼苗","en":"Smolt Fry","tags":{"meat":0.5,"fish":0.5}},"oceanfish_small_5_inv":{"name":"爆米花鱼","en":"Popperfish","tags":{"veggie":1}},"oceanfish_small_6_inv":{"name":"落叶比目鱼","en":"Fallounder","tags":{"meat":0.5,"fish":0.5}},"oceanfish_small_7_inv":{"name":"花朵金枪鱼","en":"Bloomfin Tuna","tags":{"meat":0.5,"fish":0.5}},"oceanfish_small_8_inv":{"name":"炽热太阳鱼","en":"Scorching Sunfish","tags":{"meat":0.5,"fish":0.5}},"oceanfish_small_9_inv":{"name":"口水鱼","en":"Spittlefish","tags":{"meat":0.5,"fish":0.5}},"oceanfish_medium_1_inv":{"name":"泥鱼","en":"Mudfish","tags":{"meat":1,"fish":1}},"oceanfish_medium_2_inv":{"name":"斑鱼","en":"Deep Bass","tags":{"meat":1,"fish":1}},"oceanfish_medium_3_inv":{"name":"浮夸狮子鱼","en":"Dandy Lionfish","tags":{"meat":1,"fish":1}},"oceanfish_medium_4_inv":{"name":"黑鲶鱼","en":"Black Catfish","tags":{"meat":1,"fish":1}},"oceanfish_medium_5_inv":{"name":"玉米鳕鱼","en":"Corn Cod","tags":{"veggie":1}},"oceanfish_medium_6_inv":{"name":"花锦鲤","en":"Dappled Koi","tags":{"meat":1,"fish":1}},"oceanfish_medium_7_inv":{"name":"金锦鲤","en":"Golden Koi","tags":{"meat":1,"fish":1}},"oceanfish_medium_8_inv":{"name":"冰鲷鱼","en":"Ice Bream","tags":{"meat":1,"fish":1,"frozen":1}},"oceanfish_medium_9_inv":{"name":"甜味鱼","en":"Sweetish Fish","tags":{"meat":1,"fish":1}},"messagebottleempty":{"name":"空瓶子","en":"Empty Bottle"},"wintersfeastfuel":{"name":"节日欢愉","en":"Holiday Cheer"},"mosquitosack":{"name":"蚊子血囊","en":"Mosquito Sack"},"foliage":{"name":"蕨叶","en":"Foliage"},"cutreeds":{"name":"采下的芦苇","en":"Cut Reeds"},"spoiled_fish_small":{"name":"变质的小鱼块","en":"Spoiled Fish Morsel"},"petals":{"name":"花瓣","en":"Petals"},"spoiled_food":{"name":"腐烂物","en":"Rot"},"cutgrass":{"name":"干草","en":"Cut Grass"},"spoiled_fish":{"name":"变质的鱼","en":"Spoiled Fish"},"driftwood_log":{"name":"浮木桩","en":"Driftwood Piece"},"petals_evil":{"name":"深色花瓣","en":"Dark Petals"},"rock_avocado_fruit":{"name":"石果","en":"Stone Fruit"},"moon_tree_blossom":{"name":"月树花","en":"Lune Tree Blossom"},"flint":{"name":"燧石","en":"Flint"},"saltrock":{"name":"盐晶","en":"Salt Crystals"},"ash":{"name":"灰烬","en":"Ashes"},"phlegm":{"name":"脓鼻涕","en":"Phlegm"},"log":{"name":"木头","en":"Log"},"charcoal":{"name":"木炭","en":"Charcoal"},"beardhair":{"name":"胡须","en":"Beard Hair"},"rocks":{"name":"石头","en":"Rocks"},"stinger":{"name":"蜂刺","en":"Stinger"},"pinecone":{"name":"松果","en":"Pine Cone"}},"pot":[{"id":"butterflymuffin","art":"butterflymuffin","name":"蝴蝶松饼","en":"Butter Muffin","portable":false,"nonfood":false,"stats":[20,37.5,5],"days":15,"cookSeconds":40,"priority":1,"weight":1,"rule":["and",["and",["and",["or",["n","butterflywings"],["n","moonbutterflywings"]],["not",["t","meat"]]],["t","veggie"]],[">=",["t","veggie"],0.5]],"examples":[[84,19,19,8],[84,89,89,21],[84,87,87,23],[84,19,19,19],[84,16,16,36],[84,89,89,25],[84,8,8,34],[85,19,19,19],[84,82,82,75],[84,87,87,32]]},{"id":"frogglebunwich","art":"frogglebunwich","name":"蛙腿三明治","en":"Froggle Bunwich","portable":false,"nonfood":false,"stats":[20,37.5,5],"days":15,"cookSeconds":40,"priority":1,"weight":1,"rule":["and",["and",["or",["n","froglegs"],["n","froglegs_cooked"]],["t","veggie"]],[">=",["t","veggie"],0.5]],"examples":[[54,40,40,19],[54,8,8,21],[54,87,87,36],[54,19,19,19],[54,89,51,23],[54,60,60,25],[54,48,48,34],[54,69,69,32],[54,8,8,30],[54,87,87,38]]},{"id":"taffy","art":"taffy","name":"太妃糖","en":"Taffy","portable":false,"nonfood":false,"stats":[-3,25,15],"days":15,"cookSeconds":40,"priority":10,"weight":1,"rule":["and",["and",["t","sweetener"],[">=",["t","sweetener"],3]],["not",["t","meat"]]],"examples":[[16,16,16,8],[16,16,16,89],[87,87,87,18],[16,16,16,16],[16,16,16,19],[87,87,82,18],[16,16,16,21],[89,89,18,14],[16,16,16,36],[17,17,17,25]]},{"id":"pumpkincookie","art":"pumpkincookie","name":"南瓜饼干","en":"Pumpkin Cookie","portable":false,"nonfood":false,"stats":[0,37.5,15],"days":10,"cookSeconds":40,"priority":10,"weight":1,"rule":["and",["and",["or",["n","pumpkin"],["n","pumpkin_cooked"]],["t","sweetener"]],[">=",["t","sweetener"],2]],"examples":[[23,16,16,8],[23,16,16,89],[23,19,51,18],[23,16,16,87],[23,16,16,60],[23,48,17,17],[23,23,51,18],[23,23,16,16],[23,23,17,17],[23,16,16,82]]},{"id":"stuffedeggplant","art":"stuffedeggplant","name":"酿茄子","en":"Stuffed Eggplant","portable":false,"nonfood":false,"stats":[3,37.5,5],"days":15,"cookSeconds":40,"priority":1,"weight":1,"rule":["and",["and",["or",["n","eggplant"],["n","eggplant_cooked"]],["t","veggie"]],[">",["t","veggie"],1]],"examples":[[25,36,30,32],[25,19,19,19],[25,25,89,89],[25,25,8,8],[25,25,87,87],[25,25,60,60],[25,25,16,16],[25,51,21,21],[25,25,69,69],[25,25,25,48]]},{"id":"fishsticks","art":"fishsticks","name":"炸鱼排","en":"Fishsticks","portable":false,"nonfood":false,"stats":[40,37.5,5],"days":10,"cookSeconds":40,"priority":10,"weight":1,"rule":["and",["and",["t","fish"],["n","twigs"]],["and",["t","inedible"],["<=",["t","inedible"],1]]],"examples":[[69,87,89,89],[69,69,69,87],[87,8,8,72],[87,19,19,72],[87,51,51,105],[87,60,60,65],[87,48,48,67],[87,82,82,104],[87,16,16,105],[87,89,89,72]]},{"id":"honeynuggets","art":"honeynuggets","name":"蜜汁卤肉","en":"Honey Nuggets","portable":false,"nonfood":false,"stats":[20,37.5,5],"days":15,"cookSeconds":40,"priority":2,"weight":1,"rule":["and",["and",["and",["n","honey"],["t","meat"]],["<=",["t","meat"],1.5]],["not",["t","inedible"]]],"examples":[[16,16,60,60],[16,89,89,51],[16,8,8,48],[16,19,19,69],[16,16,16,72],[16,60,60,60],[16,16,16,51],[16,16,16,48],[16,16,16,105],[16,16,16,54]]},{"id":"honeyham","art":"honeyham","name":"蜜汁火腿","en":"Honey Ham","portable":false,"nonfood":false,"stats":[30,75,5],"days":15,"cookSeconds":40,"priority":2,"weight":1,"rule":["and",["and",["and",["n","honey"],["t","meat"]],[">",["t","meat"],1.5]],["not",["t","inedible"]]],"examples":[[16,16,48,48],[16,51,60,60],[16,8,72,72],[16,48,48,48],[16,16,72,72],[16,51,69,69],[16,48,48,89],[16,19,72,72],[16,60,60,49],[16,48,48,82]]},{"id":"dragonpie","art":"dragonpie","name":"火龙果派","en":"Dragonpie","portable":false,"nonfood":false,"stats":[40,75,5],"days":15,"cookSeconds":40,"priority":1,"weight":1,"rule":["and",["or",["n","dragonfruit"],["n","dragonfruit_cooked"]],["not",["t","meat"]]],"examples":[[2,87,87,87],[2,89,89,89],[2,2,36,38],[2,8,8,8],[2,19,19,19],[2,82,82,82],[2,16,16,21],[2,89,89,23],[2,2,8,8],[2,2,19,19]]},{"id":"kabobs","art":"kabobs","name":"肉串","en":"Kabobs","portable":false,"nonfood":false,"stats":[3,37.5,5],"days":15,"cookSeconds":40,"priority":5,"weight":1,"rule":["and",["and",["and",["t","meat"],["n","twigs"]],["or",["not",["t","monster"]],["<=",["t","monster"],1]]],["and",["t","inedible"],["<=",["t","inedible"],1]]],"examples":[[48,30,25,87],[87,89,89,51],[87,8,8,60],[87,19,19,51],[87,60,60,60],[87,48,48,48],[87,82,82,54],[87,16,16,56],[87,89,89,49],[87,8,8,52]]},{"id":"mandrakesoup","art":"mandrakesoup","name":"曼德拉草汤","en":"Mandrake Soup","portable":false,"nonfood":false,"stats":[100,150,5],"days":6,"cookSeconds":60,"priority":10,"weight":1,"note":"含曼德拉草，可同时大量回复生命与饥饿。","rule":["n","mandrake"],"examples":[[78,89,89,89],[78,8,8,8],[78,19,19,19],[78,87,87,87],[78,60,60,60],[78,48,48,48],[78,82,82,82],[78,51,16,16],[78,69,69,69],[78,21,21,21]]},{"id":"baconeggs","art":"baconeggs","name":"培根煎蛋","en":"Bacon and Eggs","portable":false,"nonfood":false,"stats":[20,75,5],"days":20,"cookSeconds":40,"priority":10,"weight":1,"rule":["and",["and",["and",["and",["t","egg"],[">",["t","egg"],1]],["t","meat"]],[">",["t","meat"],1]],["not",["t","veggie"]]],"examples":[[48,48,82,82],[51,60,82,82],[89,72,72,80],[69,69,69,81],[82,82,72,72],[60,60,60,80],[48,48,83,83],[87,51,51,81],[69,69,69,80],[82,82,49,105]]},{"id":"meatballs","art":"meatballs","name":"肉丸","en":"Meatballs","portable":false,"nonfood":false,"stats":[3,62.5,5],"days":10,"cookSeconds":15,"priority":-1,"weight":1,"rule":["and",["t","meat"],["not",["t","inedible"]]],"examples":[[51,89,89,89],[48,8,8,8],[60,19,89,8],[69,69,69,69],[60,60,60,60],[19,19,19,72],[82,82,69,69],[51,21,21,21],[48,36,36,36],[60,60,60,23]]},{"id":"bonestew","art":"bonestew","name":"炖肉汤","en":"Meaty Stew","portable":false,"nonfood":false,"stats":[12,150,5],"days":10,"cookSeconds":15,"priority":0,"weight":1,"rule":["and",["and",["t","meat"],[">=",["t","meat"],3]],["not",["t","inedible"]]],"examples":[[51,48,48,89],[48,48,48,48],[51,60,60,72],[48,48,48,8],[48,48,48,19],[69,69,49,49],[48,48,48,82],[60,60,49,49],[48,48,48,21],[51,72,54,54]]},{"id":"perogies","art":"perogies","name":"波兰水饺","en":"Pierogi","portable":false,"nonfood":false,"stats":[40,37.5,5],"days":20,"cookSeconds":20,"priority":5,"weight":1,"rule":["and",["and",["and",["and",["t","egg"],["t","meat"]],["t","veggie"]],[">=",["t","veggie"],0.5]],["not",["t","inedible"]]],"examples":[[51,82,19,89],[48,82,19,8],[60,60,21,83],[82,82,69,36],[72,72,23,81],[60,60,80,75],[48,48,83,25],[51,82,82,34],[69,69,81,32],[72,72,80,42]]},{"id":"turkeydinner","art":"turkeydinner","name":"火鸡正餐","en":"Turkey Dinner","portable":false,"nonfood":false,"stats":[20,75,5],"days":6,"cookSeconds":60,"priority":10,"weight":1,"rule":["and",["and",["and",["and",["n","drumstick"],[">",["n","drumstick"],1]],["t","meat"]],[">",["t","meat"],1]],["or",["and",["t","veggie"],[">=",["t","veggie"],0.5]],["t","fruit"]]],"examples":[[56,56,48,8],[56,56,19,51],[56,56,60,21],[56,56,69,36],[56,56,72,23],[56,56,56,25],[56,56,56,34],[56,56,56,32],[56,56,56,30],[56,56,51,38]]},{"id":"ratatouille","art":"ratatouille","name":"蔬菜杂烩","en":"Ratatouille","portable":false,"nonfood":false,"stats":[3,25,5],"days":15,"cookSeconds":20,"priority":0,"weight":1,"rule":["and",["and",["and",["not",["t","meat"]],["t","veggie"]],[">=",["t","veggie"],0.5]],["not",["t","inedible"]]],"examples":[[89,89,89,19],[8,8,8,21],[19,19,19,19],[89,89,89,36],[8,8,8,23],[16,16,34,34],[89,89,89,25],[21,21,21,21],[32,32,32,32],[8,8,8,30]]},{"id":"jammypreserves","art":"jammypreserves","name":"果酱","en":"Fist Full of Jam","portable":false,"nonfood":false,"stats":[3,37.5,5],"days":15,"cookSeconds":10,"priority":0,"weight":1,"rule":["and",["and",["and",["t","fruit"],["not",["t","meat"]]],["not",["t","veggie"]]],["not",["t","inedible"]]],"examples":[[8,8,8,8],[89,89,89,8],[89,89,89,0],[8,8,8,82],[16,16,95,95],[89,89,89,14],[82,82,12,12],[8,8,8,4],[89,89,89,10],[16,16,0,0]]},{"id":"fruitmedley","art":"fruitmedley","name":"水果圣代","en":"Fruit Medley","portable":false,"nonfood":false,"stats":[20,25,5],"days":6,"cookSeconds":10,"priority":0,"weight":1,"rule":["and",["and",["and",["t","fruit"],[">=",["t","fruit"],3]],["not",["t","meat"]]],["not",["t","veggie"]]],"examples":[[87,0,0,0],[87,95,95,95],[87,14,14,14],[87,0,0,4],[87,95,95,14],[87,95,95,4],[87,0,0,14],[87,14,14,4],[87,0,0,95],[87,14,4,4]]},{"id":"fishtacos","art":"fishtacos","name":"鱼肉玉米卷","en":"Fish Tacos","portable":false,"nonfood":false,"stats":[20,37.5,5],"days":6,"cookSeconds":10,"priority":10,"weight":1,"rule":["and",["t","fish"],["or",["or",["or",["n","corn"],["n","corn_cooked"]],["n","oceanfish_small_5_inv"]],["n","oceanfish_medium_5_inv"]]],"examples":[[69,69,21,30],[21,89,89,72],[21,69,8,8],[21,19,19,72],[21,87,87,65],[21,60,60,67],[21,48,48,104],[21,69,69,69],[21,82,82,72],[21,21,21,65]]},{"id":"waffles","art":"waffles","name":"华夫饼","en":"Waffles","portable":false,"nonfood":false,"stats":[60,37.5,5],"days":6,"cookSeconds":10,"priority":10,"weight":1,"rule":["and",["and",["n","butter"],["or",["or",["or",["n","berries"],["n","berries_cooked"]],["n","berries_juicy"]],["n","berries_juicy_cooked"]]],["t","egg"]],"examples":[[86,8,8,82],[86,8,89,82],[86,8,8,83],[86,8,8,80],[86,8,8,81],[86,8,82,82],[86,8,19,83],[86,8,87,80],[86,8,51,82],[86,8,60,81]]},{"id":"monsterlasagna","art":"monsterlasagna","name":"怪物千层饼","en":"Monster Lasagna","portable":false,"nonfood":false,"stats":[-20,37.5,-20],"days":6,"cookSeconds":10,"priority":10,"weight":1,"rule":["and",["and",["t","monster"],[">=",["t","monster"],2]],["not",["t","inedible"]]],"examples":[[89,89,51,51],[8,8,51,51],[51,51,51,51],[19,19,14,14],[60,60,14,14],[51,51,51,48],[16,16,52,52],[51,51,51,82],[69,69,14,14],[89,89,52,52]]},{"id":"powcake","art":"powcake","name":"芝士蛋糕","en":"Powdercake","portable":false,"nonfood":false,"stats":[-3,0,0],"days":18750,"cookSeconds":10,"priority":10,"weight":1,"rule":["and",["and",["n","twigs"],["n","honey"]],["or",["or",["or",["n","corn"],["n","corn_cooked"]],["n","oceanfish_small_5_inv"]],["n","oceanfish_medium_5_inv"]]],"examples":[[16,21,87,87],[87,16,21,89],[87,16,21,8],[87,16,16,21],[87,16,21,19],[87,16,21,51],[87,16,21,21],[87,16,21,60],[87,16,21,48],[87,16,21,82]]},{"id":"unagi","art":"unagi","name":"鳗鱼料理","en":"Unagi","portable":false,"nonfood":false,"stats":[20,37.5,5],"days":10,"cookSeconds":10,"priority":20,"weight":1,"rule":["and",["or",["or",["or",["n","cutlichen"],["n","kelp"]],["n","kelp_cooked"]],["n","kelp_dried"]],["or",["or",["n","eel"],["n","eel_cooked"]],["n","pondeel"]]],"examples":[[67,75,89,89],[75,65,8,8],[75,65,19,19],[75,65,87,87],[75,65,51,51],[75,65,60,60],[75,65,48,48],[75,65,82,82],[75,65,16,16],[75,65,69,69]]},{"id":"wetgoop","art":"wetgoop","name":"潮湿黏糊","en":"Wet Goop","portable":false,"nonfood":true,"stats":[0,0,0],"days":6,"cookSeconds":5,"priority":-10,"weight":1,"note":"没有其他锅产物胜出时得到的失败产物，可用于堆肥。","rule":true,"examples":[[89,89,89,89],[103,102,87,87],[89,89,89,82],[87,87,87,51],[89,89,89,16],[87,87,87,60],[102,8,8,8],[82,82,16,16],[87,87,87,48],[103,19,19,69]]},{"id":"flowersalad","art":"flowersalad","name":"花沙拉","en":"Flower Salad","portable":false,"nonfood":false,"stats":[40,12.5,5],"days":6,"cookSeconds":10,"priority":10,"weight":1,"rule":["and",["and",["and",["and",["and",["and",["and",["n","cactus_flower"],["t","veggie"]],[">=",["t","veggie"],2]],["not",["t","meat"]]],["not",["t","inedible"]]],["not",["t","egg"]]],["not",["t","sweetener"]]],["not",["t","fruit"]]],"examples":[[97,19,19,19],[97,89,21,21],[97,36,36,36],[97,23,23,23],[97,25,25,25],[97,19,19,34],[97,32,32,32],[97,30,30,30],[97,21,21,21],[97,38,38,38]]},{"id":"icecream","art":"icecream","name":"冰淇淋","en":"Ice Cream","portable":false,"nonfood":false,"stats":[0,25,50],"days":3,"cookSeconds":10,"priority":10,"weight":1,"rule":["and",["and",["and",["and",["and",["and",["t","frozen"],["t","dairy"]],["t","sweetener"]],["not",["t","meat"]]],["not",["t","veggie"]]],["not",["t","inedible"]]],["not",["t","egg"]]],"examples":[[89,89,16,86],[89,89,16,100],[89,89,101,17],[89,89,16,101],[89,89,86,17],[89,8,16,100],[89,89,100,17],[89,16,16,86],[89,16,16,101],[89,86,17,2]]},{"id":"watermelonicle","art":"watermelonicle","name":"西瓜冰棍","en":"Melonsicle","portable":false,"nonfood":false,"stats":[3,12.5,20],"days":3,"cookSeconds":10,"priority":10,"weight":1,"rule":["and",["and",["and",["and",["and",["n","watermelon"],["t","frozen"]],["n","twigs"]],["not",["t","meat"]]],["not",["t","veggie"]]],["not",["t","egg"]]],"examples":[[95,87,89,89],[95,87,87,89],[95,87,89,8],[95,87,89,16],[95,95,87,89],[95,87,89,2],[95,87,89,0],[95,87,89,14],[95,87,89,12],[95,87,89,10]]},{"id":"trailmix","art":"trailmix","name":"什锦干果","en":"Trail Mix","portable":false,"nonfood":false,"stats":[30,12.5,5],"days":15,"cookSeconds":10,"priority":10,"weight":1,"rule":["and",["and",["and",["and",["and",["and",["and",["and",["and",["or",["n","acorn"],["n","acorn_cooked"]],["t","seed"]],[">=",["t","seed"],1]],["or",["or",["or",["n","berries"],["n","berries_cooked"]],["n","berries_juicy"]],["n","berries_juicy_cooked"]]],["t","fruit"]],[">=",["t","fruit"],1]],["not",["t","meat"]]],["not",["t","veggie"]]],["not",["t","egg"]]],["not",["t","dairy"]]],"examples":[[99,99,8,8],[98,8,8,8],[98,8,8,89],[98,8,8,87],[99,8,8,8],[98,8,8,16],[98,8,8,2],[98,8,8,0],[98,8,8,95],[98,8,8,14]]},{"id":"hotchili","art":"hotchili","name":"辣椒炖肉","en":"Spicy Chili","portable":false,"nonfood":false,"stats":[20,37.5,0],"days":10,"cookSeconds":10,"priority":10,"weight":1,"rule":["and",["and",["and",["t","meat"],["t","veggie"]],[">=",["t","meat"],1.5]],[">=",["t","veggie"],1.5]],"examples":[[48,48,34,38],[19,19,51,60],[19,19,72,72],[48,48,21,21],[51,69,36,36],[72,72,23,23],[48,48,25,25],[72,72,32,32],[60,49,30,30],[28,28,54,52]]},{"id":"guacamole","art":"guacamole","name":"鳄梨酱","en":"Guacamole","portable":false,"nonfood":false,"stats":[20,37.5,0],"days":10,"cookSeconds":10,"priority":10,"weight":1,"rule":["and",["and",["n","mole"],["or",["n","rock_avocado_fruit_ripe"],["n","cactus_meat"]]],["not",["t","fruit"]]],"examples":[[90,93,93,21],[90,93,89,89],[90,93,19,19],[90,93,87,87],[90,93,60,60],[90,93,48,48],[90,93,82,82],[90,93,16,16],[90,93,69,69],[90,91,89,89]]},{"id":"jellybean","art":"jellybean","name":"彩虹糖豆","en":"Jellybeans","portable":false,"nonfood":false,"stats":[2,0,5],"days":null,"cookSeconds":50,"priority":12,"weight":1,"note":"每锅产出三粒。食用后持续恢复生命。","rule":["and",["and",["n","royal_jelly"],["not",["t","inedible"]]],["not",["t","monster"]]],"examples":[[18,89,89,89],[18,8,8,8],[18,19,19,19],[18,60,60,60],[18,48,48,48],[18,82,82,82],[18,16,16,16],[18,69,69,69],[18,21,21,21],[18,89,89,72]]},{"id":"potatotornado","art":"potatotornado","name":"花式回旋块茎","en":"Fancy Spiralled Tubers","portable":false,"nonfood":false,"stats":[3,37.5,15],"days":10,"cookSeconds":15,"priority":10,"weight":1,"rule":["and",["and",["and",["and",["or",["n","potato"],["n","potato_cooked"]],["n","twigs"]],["or",["not",["t","monster"]],["<=",["t","monster"],1]]],["not",["t","meat"]]],["and",["t","inedible"],["<=",["t","inedible"],2]]],"examples":[[36,87,89,89],[36,87,8,8],[36,87,19,19],[36,36,87,87],[36,87,87,82],[36,87,87,16],[36,87,87,21],[36,87,87,23],[36,87,87,25],[36,36,36,87]]},{"id":"mashedpotatoes","art":"mashedpotatoes","name":"奶油土豆泥","en":"Creamy Potato Purée","portable":false,"nonfood":false,"stats":[20,37.5,33],"days":15,"cookSeconds":20,"priority":20,"weight":1,"rule":["and",["and",["and",["or",["or",["and",["n","potato"],[">",["n","potato"],1]],["and",["n","potato_cooked"],[">",["n","potato_cooked"],1]]],["and",["n","potato"],["n","potato_cooked"]]],["or",["n","garlic"],["n","garlic_cooked"]]],["not",["t","meat"]]],["not",["t","inedible"]]],"examples":[[36,36,32,89],[36,36,32,8],[36,36,32,19],[36,36,36,32],[36,36,32,82],[36,36,32,16],[36,36,32,32],[36,36,32,21],[36,36,32,23],[36,36,32,25]]},{"id":"asparagussoup","art":"asparagussoup","name":"芦笋汤","en":"Asparagus Soup","portable":false,"nonfood":false,"stats":[20,18.75,5],"days":15,"cookSeconds":10,"priority":10,"weight":1,"rule":["and",["and",["and",["and",["or",["n","asparagus"],["n","asparagus_cooked"]],["t","veggie"]],[">",["t","veggie"],2]],["not",["t","meat"]]],["not",["t","inedible"]]],"examples":[[28,28,36,30],[28,19,19,19],[28,8,21,21],[28,19,19,82],[28,23,23,23],[28,16,25,25],[28,34,34,34],[28,32,32,32],[28,28,28,28],[28,21,21,21]]},{"id":"vegstinger","art":"vegstinger","name":"蔬菜鸡尾酒","en":"Vegetable Stinger","portable":false,"nonfood":false,"stats":[3,25,33],"days":15,"cookSeconds":10,"priority":15,"weight":1,"rule":["and",["and",["and",["and",["and",["and",["or",["or",["or",["n","asparagus"],["n","asparagus_cooked"]],["n","tomato"]],["n","tomato_cooked"]],["t","veggie"]],[">",["t","veggie"],2]],["t","frozen"]],["not",["t","meat"]]],["not",["t","inedible"]]],["not",["t","egg"]]],"examples":[[34,89,19,19],[34,89,21,21],[34,34,34,89],[34,89,36,36],[34,89,23,23],[28,89,19,19],[34,89,25,25],[34,34,89,32],[34,34,89,38],[28,34,34,89]]},{"id":"bananapop","art":"bananapop","name":"香蕉冻","en":"Banana Pop","portable":false,"nonfood":false,"stats":[20,12.5,33],"days":3,"cookSeconds":10,"priority":20,"weight":1,"rule":["and",["and",["and",["and",["or",["n","cave_banana"],["n","cave_banana_cooked"]],["t","frozen"]],["n","twigs"]],["not",["t","meat"]]],["not",["t","fish"]]],"examples":[[4,89,89,87],[4,87,87,89],[4,87,89,8],[4,87,89,19],[4,87,89,82],[4,87,89,16],[4,87,89,21],[4,87,89,36],[4,87,89,23],[4,87,89,25]]},{"id":"frozenbananadaiquiri","art":"frozenbananadaiquiri","name":"冰香蕉冻唇蜜","en":"Frozen Banana Daiquiri","portable":false,"nonfood":false,"stats":[30,18.75,15],"days":15,"cookSeconds":20,"priority":2,"weight":1,"rule":["and",["and",["and",["or",["n","cave_banana"],["n","cave_banana_cooked"]],["and",["t","frozen"],[">=",["t","frozen"],1]]],["not",["t","meat"]]],["not",["t","fish"]]],"examples":[[4,89,89,89],[4,89,89,8],[4,89,89,19],[4,89,89,82],[4,89,89,16],[4,89,89,21],[4,89,89,36],[4,89,89,23],[4,89,89,25],[4,89,89,34]]},{"id":"bananajuice","art":"bananajuice","name":"香蕉奶昔","en":"Banana Shake","portable":false,"nonfood":false,"stats":[8,25,33],"days":15,"cookSeconds":10,"priority":1,"weight":1,"rule":["and",["and",["and",[">=",["+",["or",["n","cave_banana"],0],["or",["n","cave_banana_cooked"],0]],2],["not",["t","meat"]]],["not",["t","fish"]]],["not",["t","monster"]]],"examples":[[4,4,8,8],[4,4,19,19],[4,4,87,87],[4,4,82,82],[4,4,16,16],[4,4,21,21],[4,4,36,36],[4,4,23,23],[4,4,34,34],[4,4,32,32]]},{"id":"ceviche","art":"ceviche","name":"酸橘汁腌鱼","en":"Ceviche","portable":false,"nonfood":false,"stats":[20,25,5],"days":10,"cookSeconds":10,"priority":20,"weight":1,"rule":["and",["and",["and",["and",["t","fish"],[">=",["t","fish"],2]],["t","frozen"]],["not",["t","inedible"]]],["not",["t","egg"]]],"examples":[[89,89,72,72],[89,8,72,72],[89,19,72,72],[89,69,69,65],[69,69,69,143],[89,89,67,67],[89,51,72,72],[60,69,69,143],[89,89,65,65],[48,48,67,143]]},{"id":"salsa","art":"salsa","name":"生鲜萨尔萨酱","en":"Salsa Fresca","portable":false,"nonfood":false,"stats":[3,25,33],"days":15,"cookSeconds":10,"priority":20,"weight":1,"rule":["and",["and",["and",["and",["or",["n","tomato"],["n","tomato_cooked"]],["or",["n","onion"],["n","onion_cooked"]]],["not",["t","meat"]]],["not",["t","inedible"]]],["not",["t","egg"]]],"examples":[[34,30,89,89],[34,30,8,8],[34,30,19,19],[34,30,16,16],[34,30,21,21],[34,34,34,30],[34,30,36,36],[34,30,23,23],[34,34,30,30],[34,30,30,30]]},{"id":"pepperpopper","art":"pepperpopper","name":"爆炒填馅辣椒","en":"Stuffed Pepper Poppers","portable":false,"nonfood":false,"stats":[30,25,-5],"days":15,"cookSeconds":40,"priority":20,"weight":1,"rule":["and",["and",["and",["or",["n","pepper"],["n","pepper_cooked"]],["t","meat"]],["<=",["t","meat"],1.5]],["not",["t","inedible"]]],"examples":[[38,60,60,36],[38,89,89,51],[38,8,8,48],[38,19,19,69],[38,82,82,72],[38,60,60,60],[38,51,16,16],[38,69,69,69],[38,89,89,48],[38,8,8,54]]},{"id":"californiaroll","art":"californiaroll","name":"加州卷","en":"California Roll","portable":false,"nonfood":false,"stats":[20,37.5,10],"days":10,"cookSeconds":10,"priority":20,"weight":1,"rule":["and",["==",["+",["+",["or",["n","kelp"],0],["or",["n","kelp_cooked"],0]],["or",["n","kelp_dried"],0]],2],["and",["t","fish"],[">=",["t","fish"],1]]],"examples":[[75,75,69,69],[75,75,89,72],[75,75,8,72],[75,75,19,104],[75,75,87,72],[75,76,69,69],[75,75,51,104],[75,75,72,72],[75,75,60,104],[75,75,48,72]]},{"id":"seafoodgumbo","art":"seafoodgumbo","name":"海鲜浓汤","en":"Seafood Gumbo","portable":false,"nonfood":false,"stats":[40,37.5,20],"days":10,"cookSeconds":20,"priority":10,"weight":1,"rule":["and",["t","fish"],[">",["t","fish"],2]],"examples":[[69,69,69,65],[69,69,69,67],[8,72,65,65],[19,72,67,67],[60,65,65,65],[82,67,67,67],[16,65,65,65],[36,67,67,67],[23,65,65,65],[69,69,67,67]]},{"id":"surfnturf","art":"surfnturf","name":"海鲜牛排","en":"Surf 'n' Turf","portable":false,"nonfood":false,"stats":[60,37.5,33],"days":10,"cookSeconds":20,"priority":30,"weight":1,"rule":["and",["and",["and",["and",["t","meat"],[">=",["t","meat"],2.5]],["t","fish"]],[">=",["t","fish"],1.5]],["not",["t","frozen"]]],"examples":[[51,51,72,72],[48,69,69,69],[60,60,72,72],[8,72,72,72],[51,69,69,69],[19,72,72,72],[69,69,69,49],[87,72,72,72],[60,60,104,104],[48,48,65,65]]},{"id":"lobsterbisque","art":"lobsterbisque","name":"龙虾汤","en":"Wobster Bisque","portable":false,"nonfood":false,"stats":[60,25,10],"days":10,"cookSeconds":10,"priority":30,"weight":1,"rule":["and",["n","wobster_sheller_land"],["t","frozen"]],"examples":[[104,89,89,89],[104,89,89,8],[104,89,89,19],[104,89,89,87],[104,89,89,51],[104,89,89,60],[104,48,48,143],[104,89,89,82],[104,16,16,143],[104,89,89,69]]},{"id":"lobsterdinner","art":"lobsterdinner","name":"龙虾正餐","en":"Wobster Dinner","portable":false,"nonfood":false,"stats":[60,37.5,50],"days":15,"cookSeconds":20,"priority":25,"weight":1,"rule":["and",["and",["and",["and",["n","wobster_sheller_land"],["n","butter"]],["and",["t","meat"],[">=",["t","meat"],1]]],["and",["t","fish"],[">=",["t","fish"],1]]],["not",["t","frozen"]]],"examples":[[104,86,8,8],[104,86,19,19],[104,86,87,87],[104,86,51,51],[104,86,60,60],[104,86,48,48],[104,86,82,82],[104,86,16,16],[104,86,69,69],[104,86,21,21]]},{"id":"barnaclepita","art":"barnaclepita","name":"藤壶皮塔饼","en":"Barnacle Pita","portable":false,"nonfood":false,"stats":[20,37.5,5],"days":15,"cookSeconds":40,"priority":25,"weight":1,"rule":["and",["and",["or",["n","barnacle"],["n","barnacle_cooked"]],["t","veggie"]],[">=",["t","veggie"],0.5]],"examples":[[105,19,19,19],[105,89,89,21],[105,8,8,36],[105,87,87,23],[105,51,51,25],[105,60,60,34],[105,48,48,32],[105,19,19,82],[105,16,16,30],[105,89,89,38]]},{"id":"barnaclesushi","art":"barnaclesushi","name":"藤壶握寿司","en":"Barnacle Nigiri","portable":false,"nonfood":false,"stats":[40,37.5,15],"days":10,"cookSeconds":10,"priority":30,"weight":1,"rule":["and",["and",["and",["or",["n","barnacle"],["n","barnacle_cooked"]],["or",["n","kelp"],["n","kelp_cooked"]]],["t","egg"]],[">=",["t","egg"],1]],"examples":[[105,75,75,82],[105,75,82,89],[105,75,8,83],[105,75,19,80],[105,75,82,82],[105,75,87,81],[105,75,51,83],[105,75,60,80],[105,75,82,48],[105,75,16,81]]},{"id":"barnaclinguine","art":"barnaclinguine","name":"藤壶中细面","en":"Barnacle Linguine","portable":false,"nonfood":false,"stats":[30,75,20],"days":6,"cookSeconds":40,"priority":30,"weight":1,"rule":["and",["and",[">=",["+",["or",["n","barnacle"],0],["or",["n","barnacle_cooked"],0]],2],["t","veggie"]],[">=",["t","veggie"],2]],"examples":[[105,105,19,19],[105,105,21,21],[105,105,36,36],[105,105,23,23],[105,105,25,25],[105,105,34,34],[105,105,32,32],[105,105,30,30],[105,105,38,38],[105,105,28,28]]},{"id":"barnaclestuffedfishhead","art":"barnaclestuffedfishhead","name":"酿鱼头","en":"Stuffed Fish Heads","portable":false,"nonfood":false,"stats":[20,75,0],"days":3,"cookSeconds":40,"priority":26,"weight":1,"rule":["and",["and",["or",["n","barnacle"],["n","barnacle_cooked"]],["t","fish"]],[">=",["t","fish"],1.25]],"examples":[[105,69,69,36],[105,89,89,72],[105,8,8,72],[105,69,69,19],[105,87,87,65],[105,51,51,67],[105,60,60,104],[105,69,69,69],[105,48,48,72],[105,82,82,65]]},{"id":"leafloaf","art":"leafloaf","name":"叶肉糕","en":"Leafy Meatloaf","portable":false,"nonfood":false,"stats":[8,37.5,5],"days":20,"cookSeconds":40,"priority":25,"weight":1,"rule":[">=",["+",["or",["n","plantmeat"],0],["or",["n","plantmeat_cooked"],0]],2],"examples":[[107,107,89,89],[107,107,8,8],[107,107,19,19],[107,107,87,87],[107,107,51,51],[107,107,60,60],[107,107,48,48],[107,107,82,82],[107,107,69,69],[107,107,21,21]]},{"id":"leafymeatburger","art":"leafymeatburger","name":"素食堡","en":"Veggie Burger","portable":false,"nonfood":false,"stats":[30,37.5,33],"days":6,"cookSeconds":40,"priority":26,"weight":1,"rule":["and",["and",["and",["or",["n","plantmeat"],["n","plantmeat_cooked"]],["or",["n","onion"],["n","onion_cooked"]]],["t","veggie"]],[">=",["t","veggie"],2]],"examples":[[107,30,19,19],[107,30,30,89],[107,30,8,21],[107,30,30,87],[107,30,30,51],[107,30,30,60],[107,30,30,48],[107,30,36,36],[107,30,30,82],[107,30,30,16]]},{"id":"leafymeatsouffle","art":"leafymeatsouffle","name":"果冻沙拉","en":"Jelly Salad","portable":false,"nonfood":false,"stats":[0,37.5,50],"days":6,"cookSeconds":40,"priority":50,"weight":1,"rule":["and",["and",[">=",["+",["or",["n","plantmeat"],0],["or",["n","plantmeat_cooked"],0]],2],["t","sweetener"]],[">=",["t","sweetener"],2]],"examples":[[107,107,16,16],[107,107,89,18],[107,108,16,16],[107,107,8,18],[108,108,16,16],[107,107,17,17],[107,107,19,18],[107,107,87,18],[107,108,17,17],[107,107,51,18]]},{"id":"meatysalad","art":"meatysalad","name":"牛肉绿叶菜","en":"Beefy Greens","portable":false,"nonfood":false,"stats":[40,75,5],"days":6,"cookSeconds":40,"priority":25,"weight":1,"rule":["and",["and",["or",["n","plantmeat"],["n","plantmeat_cooked"]],["t","veggie"]],[">=",["t","veggie"],3]],"examples":[[107,34,34,19],[107,19,19,19],[107,21,21,21],[107,36,36,36],[107,23,23,23],[107,25,25,25],[107,32,32,32],[107,38,38,38],[108,19,19,19],[107,28,28,28]]},{"id":"shroomcake","art":"shroomcake","name":"蘑菇蛋糕","en":"Mushy Cake","portable":false,"nonfood":false,"stats":[0,25,10],"days":15,"cookSeconds":20,"priority":30,"weight":1,"rule":["and",["and",["and",["n","moon_cap"],["n","red_cap"]],["n","blue_cap"]],["n","green_cap"]],"examples":[[46,40,44,42]]},{"id":"sweettea","art":"sweettea","name":"舒缓茶","en":"Soothing Tea","portable":false,"nonfood":false,"stats":[3,0,15],"days":3,"cookSeconds":20,"priority":1,"weight":1,"note":"饮用后持续恢复理智。","rule":["and",["and",["and",["and",["and",["and",["and",["and",["and",["and",["or",["n","forgetmelots"],["n","forgetmelots_dried"]],["t","sweetener"]],["t","frozen"]],["not",["t","monster"]]],["not",["t","veggie"]]],["not",["t","meat"]]],["not",["t","fish"]]],["not",["t","egg"]]],["not",["t","fat"]]],["not",["t","dairy"]]],["not",["t","inedible"]]],"examples":[[110,16,89,89],[110,16,89,8],[110,89,89,17],[110,16,16,89],[122,89,89,17],[122,16,89,89],[110,89,8,17],[122,16,16,89],[110,110,89,17],[110,110,16,89]]},{"id":"koalefig_trunk","art":"koalefig_trunk","name":"无花果酿象鼻","en":"Fig-Stuffed Trunk","portable":false,"nonfood":false,"stats":[60,150,15],"days":15,"cookSeconds":40,"priority":40,"weight":1,"rule":["and",["or",["or",["n","trunk_summer"],["n","trunk_cooked"]],["n","trunk_winter"]],["or",["n","fig"],["n","fig_cooked"]]],"examples":[[111,12,89,89],[111,12,8,8],[111,12,19,19],[111,12,87,87],[111,12,51,51],[111,12,60,60],[111,12,48,48],[111,12,82,82],[111,12,16,16],[111,12,69,69]]},{"id":"figatoni","art":"figatoni","name":"无花果意面","en":"Figatoni","portable":false,"nonfood":false,"stats":[30,56.25,15],"days":6,"cookSeconds":40,"priority":30,"weight":1,"rule":["and",["and",["and",["or",["n","fig"],["n","fig_cooked"]],["t","veggie"]],[">=",["t","veggie"],2]],["not",["t","meat"]]],"examples":[[12,19,19,19],[12,89,21,21],[12,8,19,19],[12,87,36,36],[12,82,23,23],[12,16,25,25],[12,34,34,34],[12,32,32,32],[12,30,30,30],[12,21,21,21]]},{"id":"figkabab","art":"figkabab","name":"无花果烤串","en":"Figkabab","portable":false,"nonfood":false,"stats":[20,37.5,10],"days":15,"cookSeconds":20,"priority":30,"weight":1,"rule":["and",["and",["and",["and",["or",["n","fig"],["n","fig_cooked"]],["n","twigs"]],["t","meat"]],[">=",["t","meat"],1]],["or",["not",["t","monster"]],["<=",["t","monster"],1]]],"examples":[[12,87,60,60],[12,87,87,51],[12,87,87,48],[12,87,87,72],[12,87,69,69],[12,87,89,51],[12,87,48,48],[12,87,8,72],[12,87,87,49],[12,87,87,52]]},{"id":"frognewton","art":"frognewton","name":"无花果蛙腿三明治","en":"Figgy Frogwich","portable":false,"nonfood":false,"stats":[20,25,5],"days":15,"cookSeconds":20,"priority":1,"weight":1,"rule":["and",["or",["n","fig"],["n","fig_cooked"]],["or",["n","froglegs"],["n","froglegs_cooked"]]],"examples":[[12,54,8,8],[12,54,87,87],[12,54,89,51],[12,54,60,60],[12,54,48,48],[12,54,82,82],[12,54,69,69],[12,12,54,72],[12,54,2,2],[12,54,0,0]]},{"id":"bunnystew","art":"bunnystew","name":"炖兔子","en":"Bunny Stew","portable":false,"nonfood":false,"stats":[20,37.5,5],"days":10,"cookSeconds":10,"priority":1,"weight":1,"rule":["and",["and",["and",["t","meat"],["<",["t","meat"],1]],["and",["t","frozen"],[">=",["t","frozen"],2]]],["not",["t","inedible"]]],"examples":[[60,89,89,34],[89,89,89,69],[60,89,89,89],[89,89,89,105],[89,89,89,54],[89,89,89,56],[89,89,8,69],[60,89,89,19],[89,89,82,105],[89,89,21,56]]},{"id":"justeggs","art":"justeggs","name":"普通煎蛋","en":"Plain Omelette","portable":false,"nonfood":false,"stats":[3,50,5],"days":10,"cookSeconds":10,"priority":0,"weight":1,"rule":["and",["t","egg"],[">=",["t","egg"],3]],"examples":[[82,82,82,82],[82,82,82,89],[87,87,87,80],[8,8,51,81],[82,82,82,60],[89,89,89,80],[82,82,82,48],[87,87,87,81],[82,82,82,16],[8,8,69,80]]},{"id":"veggieomlet","art":"veggieomlet","name":"早餐锅","en":"Breakfast Skillet","portable":false,"nonfood":false,"stats":[20,37.5,5],"days":20,"cookSeconds":20,"priority":1,"weight":1,"rule":["and",["and",["and",["and",["and",["t","egg"],[">=",["t","egg"],1]],["t","veggie"]],[">=",["t","veggie"],1]],["not",["t","meat"]]],["not",["t","dairy"]]],"examples":[[19,19,19,82],[89,89,82,21],[8,8,36,83],[87,87,82,23],[19,19,19,81],[16,16,83,25],[82,82,82,34],[89,89,81,32],[82,82,82,30],[19,19,19,83]]},{"id":"talleggs","art":"talleggs","name":"苏格兰高鸟蛋","en":"Tall Scotch Eggs","portable":false,"nonfood":false,"stats":[60,150,5],"days":15,"cookSeconds":40,"priority":10,"weight":1,"rule":["and",["and",["n","tallbirdegg"],["t","veggie"]],[">=",["t","veggie"],1]],"examples":[[80,19,19,19],[80,89,89,21],[80,8,8,36],[80,87,87,23],[80,60,60,25],[80,48,48,34],[80,19,19,51],[80,82,82,32],[80,16,16,30],[80,69,69,28]]},{"id":"beefalofeed","art":"beefalofeed","name":"蒸树枝","en":"Steamed Twigs","portable":false,"nonfood":true,"stats":[15,100,0],"days":20,"cookSeconds":10,"priority":-5,"weight":1,"note":"皮弗娄牛的食物，可迅速补充饥饿。","rule":["and",["and",["and",["and",["and",["and",["and",["t","inedible"],["not",["t","monster"]]],["not",["t","meat"]]],["not",["t","fish"]]],["not",["t","egg"]]],["not",["t","fat"]]],["not",["t","dairy"]]],["not",["t","magic"]]],"examples":[[87,87,87,87],[87,87,87,98],[87,89,89,89],[8,8,8,88],[19,19,19,103],[87,87,87,16],[89,89,89,88],[8,8,8,103],[87,87,87,21],[19,19,19,88]]},{"id":"beefalotreat","art":"beefalotreat","name":"皮弗娄牛零食","en":"Beefalo Treats","portable":false,"nonfood":true,"stats":[75,25,0],"days":20,"cookSeconds":40,"priority":-4,"weight":1,"note":"皮弗娄牛的食物，适合快速恢复生命。","rule":["and",["and",["and",["and",["and",["and",["and",["and",["and",["t","inedible"],["t","seed"]],["or",["n","forgetmelots"],["n","forgetmelots_dried"]]],["not",["t","monster"]]],["not",["t","meat"]]],["not",["t","fish"]]],["not",["t","egg"]]],["not",["t","fat"]]],["not",["t","dairy"]]],["not",["t","magic"]]],"examples":[[98,110,87,87],[110,87,87,99],[110,98,87,89],[110,8,88,99],[110,98,19,103],[110,87,16,99],[110,98,21,88],[110,36,103,99],[110,98,87,23],[110,88,99,25]]},{"id":"shroombait","art":"shroombait","name":"酿夜帽","en":"Stuffed Night Cap","portable":false,"nonfood":false,"stats":[-20,18.75,-15],"days":15,"cookSeconds":20,"priority":30,"weight":1,"note":"食用会产生催眠效果，可用于让吃肉的生物入睡。","rule":["and",[">=",["or",["n","moon_cap"],0],2],["n","monstermeat"]],"examples":[[46,46,51,89],[46,46,51,51],[46,46,51,8],[46,46,51,19],[46,46,51,87],[46,46,51,60],[46,46,51,48],[46,46,51,82],[46,46,51,16],[46,46,51,69]]},{"id":"nightmarepie","art":"nightmarepie","name":"恐怖国王饼","en":"Grim Galette","portable":true,"nonfood":false,"stats":[1,25,5],"days":10,"cookSeconds":40,"priority":30,"weight":1,"note":"沃利的梦魇料理，含噩梦燃料。","rule":["and",["and",["and",["n","nightmarefuel"],["==",["n","nightmarefuel"],2]],["or",["n","potato"],["n","potato_cooked"]]],["or",["n","onion"],["n","onion_cooked"]]],"examples":[[102,102,36,30],[102,102,36,31],[102,102,37,30],[102,102,37,31]]},{"id":"voltgoatjelly","art":"voltgoatjelly","name":"伏特羊肉冻","en":"Volt Goat Chaud Froid","portable":true,"nonfood":false,"stats":[3,37.5,10],"days":10,"cookSeconds":40,"priority":30,"weight":1,"note":"食用后暂时使攻击带电，潮湿目标受到额外伤害。","rule":["and",["and",["n","lightninggoathorn"],["and",["t","sweetener"],[">=",["t","sweetener"],2]]],["not",["t","meat"]]],"examples":[[88,89,16,16],[88,8,16,16],[88,19,19,18],[88,16,16,16],[88,87,87,18],[88,82,16,16],[88,21,17,17],[88,89,89,18],[88,16,16,36],[88,23,17,17]]},{"id":"glowberrymousse","art":"glowberrymousse","name":"发光浆果慕斯","en":"Glow Berry Mousse","portable":true,"nonfood":false,"stats":[3,37.5,10],"days":8,"cookSeconds":20,"priority":30,"weight":1,"note":"食用后角色暂时发光。","rule":["and",["and",["and",["or",["n","wormlight"],["and",["n","wormlight_lesser"],[">=",["n","wormlight_lesser"],2]]],["and",["t","fruit"],[">=",["t","fruit"],2]]],["not",["t","meat"]]],["not",["t","inedible"]]],"examples":[[6,8,8,8],[6,89,89,2],[6,8,8,19],[6,82,82,0],[6,16,16,95],[6,89,89,14],[6,21,21,4],[6,8,8,36],[6,6,19,19],[6,23,12,12]]},{"id":"frogfishbowl","art":"frogfishbowl","name":"蓝带鱼排","en":"Fish Cordon Bleu","portable":true,"nonfood":false,"stats":[20,37.5,-10],"days":8,"cookSeconds":40,"priority":30,"weight":1,"rule":["and",["and",["and",["or",["or",["and",["n","froglegs"],[">=",["n","froglegs"],2]],["and",["n","froglegs_cooked"],[">=",["n","froglegs_cooked"],2]]],["and",["n","froglegs"],["n","froglegs_cooked"]]],["t","fish"]],[">=",["t","fish"],1]],["not",["t","inedible"]]],"examples":[[54,54,89,72],[54,54,69,69],[54,54,8,72],[54,54,19,65],[54,54,51,67],[54,54,60,104],[54,54,48,72],[54,55,69,69],[54,54,82,65],[54,54,16,67]]},{"id":"dragonchilisalad","art":"dragonchilisalad","name":"辣龙椒沙拉","en":"Hot Dragon Chili Salad","portable":true,"nonfood":false,"stats":[-3,25,10],"days":15,"cookSeconds":15,"priority":30,"weight":1,"note":"食用后暂时升高体温。","rule":["and",["and",["and",["and",["or",["n","dragonfruit"],["n","dragonfruit_cooked"]],["or",["n","pepper"],["n","pepper_cooked"]]],["not",["t","meat"]]],["not",["t","inedible"]]],["not",["t","egg"]]],"examples":[[2,38,89,89],[2,38,8,8],[2,38,19,19],[2,38,16,16],[2,38,21,21],[2,38,36,36],[2,38,23,23],[2,38,25,25],[2,38,38,38],[2,38,34,34]]},{"id":"gazpacho","art":"gazpacho","name":"芦笋冷汤","en":"Asparagazpacho","portable":true,"nonfood":false,"stats":[3,25,10],"days":15,"cookSeconds":10,"priority":30,"weight":1,"note":"食用后暂时降低体温。","rule":["and",["or",["or",["and",["n","asparagus"],[">=",["n","asparagus"],2]],["and",["n","asparagus_cooked"],[">=",["n","asparagus_cooked"],2]]],["and",["n","asparagus"],["n","asparagus_cooked"]]],["and",["t","frozen"],[">=",["t","frozen"],2]]],"examples":[[28,28,89,89],[28,29,89,89],[29,29,89,89],[28,28,89,143],[28,28,143,143],[28,29,89,143],[28,29,143,143],[29,29,89,143],[29,29,143,143]]},{"id":"potatosouffle","art":"potatosouffle","name":"蓬松土豆蛋奶酥","en":"Puffed Potato Souffle","portable":true,"nonfood":false,"stats":[20,37.5,15],"days":10,"cookSeconds":40,"priority":30,"weight":1,"rule":["and",["and",["and",["or",["or",["and",["n","potato"],[">=",["n","potato"],2]],["and",["n","potato_cooked"],[">=",["n","potato_cooked"],2]]],["and",["n","potato"],["n","potato_cooked"]]],["t","egg"]],["not",["t","meat"]]],["not",["t","inedible"]]],"examples":[[36,36,89,82],[36,36,8,82],[36,36,19,83],[36,36,36,80],[36,36,82,82],[36,36,36,81],[36,36,36,83],[36,36,16,80],[36,36,36,82],[36,36,21,81]]},{"id":"monstertartare","art":"monstertartare","name":"怪物鞑靼","en":"Monster Tartare","portable":true,"nonfood":false,"stats":[-20,62.5,-20],"days":10,"cookSeconds":10,"priority":30,"weight":1,"rule":["and",["and",["t","monster"],[">=",["t","monster"],2]],["not",["t","inedible"]]],"examples":[[89,89,51,51],[8,8,51,51],[51,51,51,51],[19,19,14,14],[60,60,14,14],[51,51,51,48],[82,82,52,52],[51,51,51,16],[69,69,14,14],[89,89,52,52]]},{"id":"freshfruitcrepes","art":"freshfruitcrepes","name":"鲜果可丽饼","en":"Fresh Fruit Crepes","portable":true,"nonfood":false,"stats":[60,150,15],"days":10,"cookSeconds":40,"priority":30,"weight":1,"rule":["and",["and",["and",["t","fruit"],[">=",["t","fruit"],1.5]],["n","butter"]],["n","honey"]],"examples":[[86,16,8,2],[86,16,0,0],[86,16,95,95],[86,16,4,4],[86,16,8,14],[86,16,2,2],[86,16,0,12],[86,16,95,10],[86,16,8,4],[86,16,14,12]]},{"id":"bonesoup","art":"bonesoup","name":"骨头汤","en":"Bone Bouillon","portable":true,"nonfood":false,"stats":[32,150,5],"days":10,"cookSeconds":40,"priority":30,"weight":1,"rule":["and",["and",["and",["n","boneshard"],["==",["n","boneshard"],2]],["or",["n","onion"],["n","onion_cooked"]]],["and",["t","inedible"],["<",["t","inedible"],3]]],"examples":[[103,103,30,89],[103,103,30,8],[103,103,30,19],[103,103,30,51],[103,103,30,60],[103,103,30,48],[103,103,30,82],[103,103,30,16],[103,103,30,69],[103,103,30,72]]},{"id":"moqueca","art":"moqueca","name":"海鲜杂烩","en":"Moqueca","portable":true,"nonfood":false,"stats":[60,112.5,33],"days":8,"cookSeconds":40,"priority":30,"weight":1,"rule":["and",["and",["and",["t","fish"],["or",["n","onion"],["n","onion_cooked"]]],["or",["n","tomato"],["n","tomato_cooked"]]],["not",["t","inedible"]]],"examples":[[30,34,89,69],[30,34,8,72],[30,34,19,105],[30,34,69,69],[30,34,51,72],[30,34,60,65],[30,34,48,67],[30,34,82,104],[30,34,72,72],[30,34,16,105]]},{"id":"batnosehat","art":"batnosehat","name":"牛奶帽","en":"Milkmade Hat","portable":false,"nonfood":true,"stats":[0,3.906,0],"days":15,"cookSeconds":40,"priority":55,"weight":1,"note":"头部装备，戴上后持续恢复饥饿。","rule":["and",["and",["n","batnose"],["n","kelp"]],["and",["t","dairy"],[">=",["t","dairy"],1]]],"examples":[[63,75,89,86],[63,75,8,100],[63,75,19,101],[63,75,87,86],[63,75,51,100],[63,75,60,101],[63,75,48,86],[63,75,82,100],[63,75,16,101],[63,75,69,86]]},{"id":"dustmeringue","art":"dustmeringue","name":"琥珀美食","en":"Amberosia","portable":false,"nonfood":true,"stats":[0,12.5,0],"days":null,"cookSeconds":40,"priority":100,"weight":1,"note":"用来喂食尘蛾。","rule":["n","refined_dust"],"examples":[[109,89,89,89],[109,8,8,8],[109,19,19,19],[109,87,87,87],[109,51,51,51],[109,60,60,60],[109,48,48,48],[109,82,82,82],[109,16,16,16],[109,69,69,69]]}],"tea":[{"id":"hermitcrabtea_petals","art":"hermitcrabtea_petals","name":"花瓣茶","en":"Petal Tea","dry":"petals_dried","levels":[8,6,4],"stats":[1,0,10],"note":"额外持续恢复理智，45 秒。","kind":"tea"},{"id":"hermitcrabtea_petals_evil","art":"hermitcrabtea_petals_evil","name":"深色花瓣茶","en":"Dark Petal Tea","dry":"petals_evil_dried","levels":[8,6,4],"stats":[1,0,-15],"note":"额外持续降低理智，60 秒。","kind":"tea"},{"id":"hermitcrabtea_foliage","art":"hermitcrabtea_foliage","name":"叶子茶","en":"Foliage Tea","dry":"foliage_dried","levels":[8,6,4],"stats":[1,0,5],"note":"3 分钟内降低来自疯狂光环的影响。","kind":"tea"},{"id":"hermitcrabtea_succulent_picked","art":"hermitcrabtea_succulent_picked","name":"多肉茶","en":"Succulent Tea","dry":"succulent_picked_dried","levels":[6,4,2],"stats":[8,0,5],"note":"冷食效果持续 2 分钟。","kind":"tea"},{"id":"hermitcrabtea_firenettles","art":"hermitcrabtea_firenettles","name":"火荨麻茶","en":"Fire Nettle Tea","dry":"firenettles_dried","levels":[6,4,2],"stats":[1,0,5],"note":"热食效果持续 2 分钟，期间不会被环境冷却。","kind":"tea"},{"id":"hermitcrabtea_tillweed","art":"hermitcrabtea_tillweed","name":"犁地草茶","en":"Tillweed Tea","dry":"tillweed_dried","levels":[6,4,2],"stats":[20,0,5],"note":"额外持续回复生命，15 秒。","kind":"tea"},{"id":"hermitcrabtea_moon_tree_blossom","art":"hermitcrabtea_moon_tree_blossom","name":"月树花茶","en":"Lune Tree Blossom Tea","dry":"moon_tree_blossom_dried","levels":[8,6,4],"stats":[1,0,10],"note":"3 分钟内使月能实体对饮用者保持冷漠。","kind":"tea"},{"id":"hermitcrabtea_forgetmelots","art":"hermitcrabtea_forgetmelots","name":"必忘我茶","en":"Forget-Me-Lots Tea","dry":"forgetmelots_dried","levels":[6,4,2],"stats":[1,0,20],"note":"额外持续恢复理智，45 秒。","kind":"tea"}],"winter":[{"id":"wintercooking_berrysauce","art":"wintercooking_berrysauce","name":"快乐浆果酱","en":"Merry Berrysauce","materials":[["wintersfeastfuel",1],["mosquitosack",2]],"kind":"winter"},{"id":"wintercooking_bibingka","art":"wintercooking_bibingka","name":"比宾卡米糕","en":"Bibingka","materials":[["wintersfeastfuel",1],["foliage",2]],"kind":"winter"},{"id":"wintercooking_cabbagerolls","art":"wintercooking_cabbagerolls","name":"白菜卷","en":"Cabbage Rolls","materials":[["wintersfeastfuel",1],["cutreeds",2]],"kind":"winter"},{"id":"wintercooking_festivefish","art":"wintercooking_festivefish","name":"节庆鱼料理","en":"Festive Fish Dish","materials":[["wintersfeastfuel",1],["spoiled_fish_small",1],["petals",1]],"kind":"winter"},{"id":"wintercooking_gravy","art":"wintercooking_gravy","name":"好肉汁","en":"Good Gravy","materials":[["wintersfeastfuel",1],["spoiled_food",1],["boneshard",1]],"kind":"winter"},{"id":"wintercooking_latkes","art":"wintercooking_latkes","name":"土豆饼","en":"Latkes","materials":[["wintersfeastfuel",1],["twigs",1],["cutgrass",1]],"kind":"winter"},{"id":"wintercooking_lutefisk","art":"wintercooking_lutefisk","name":"苏打鱼","en":"Lutefisk","materials":[["wintersfeastfuel",1],["spoiled_fish",1],["driftwood_log",1]],"kind":"winter"},{"id":"wintercooking_mulleddrink","art":"wintercooking_mulleddrink","name":"香料潘趣酒","en":"Mulled Punch","materials":[["wintersfeastfuel",1],["petals_evil",1],["ice",1]],"kind":"winter"},{"id":"wintercooking_panettone","art":"wintercooking_panettone","name":"托尼甜面包","en":"Panettone","materials":[["wintersfeastfuel",1],["rock_avocado_fruit",2]],"kind":"winter","aliases":"意式节日面包"},{"id":"wintercooking_pavlova","art":"wintercooking_pavlova","name":"巴甫洛娃蛋糕","en":"Pavlova","materials":[["wintersfeastfuel",1],["moon_tree_blossom",2]],"kind":"winter","aliases":"帕芙洛娃蛋糕"},{"id":"wintercooking_pickledherring","art":"wintercooking_pickledherring","name":"腌鲱鱼","en":"Pickled Herring","materials":[["wintersfeastfuel",1],["flint",1],["saltrock",1]],"kind":"winter"},{"id":"wintercooking_polishcookie","art":"wintercooking_polishcookie","name":"波兰饼干","en":"Polish Cookies","materials":[["wintersfeastfuel",1],["butterflywings",2]],"kind":"winter"},{"id":"wintercooking_pumpkinpie","art":"wintercooking_pumpkinpie","name":"南瓜派","en":"Pumpkin Pie","materials":[["wintersfeastfuel",1],["ash",1],["phlegm",1]],"kind":"winter"},{"id":"wintercooking_roastturkey","art":"wintercooking_roastturkey","name":"烤火鸡","en":"Roasted Turkey","materials":[["wintersfeastfuel",1],["log",1],["charcoal",1]],"kind":"winter"},{"id":"wintercooking_stuffing","art":"wintercooking_stuffing","name":"烤火鸡面包馅","en":"Stuffing","materials":[["wintersfeastfuel",1],["beardhair",2]],"kind":"winter"},{"id":"wintercooking_sweetpotato","art":"wintercooking_sweetpotato","name":"红薯焗饭","en":"Sweet Potato Casserole","materials":[["wintersfeastfuel",1],["rocks",2]],"kind":"winter"},{"id":"wintercooking_tamales","art":"wintercooking_tamales","name":"塔马利","en":"Tamales","materials":[["wintersfeastfuel",1],["stinger",2]],"kind":"winter"},{"id":"wintercooking_tourtiere","art":"wintercooking_tourtiere","name":"法式肉馅饼","en":"Tourtiere","materials":[["wintersfeastfuel",1],["acorn",1],["pinecone",1]],"kind":"winter","aliases":"图尔蒂耶肉馅饼"}],"kitchenSources":[["原版锅料理、食材属性及判定","https://dontstarve.huijiwiki.com/wiki/烹饪"],["珍珠的茶店","https://dontstarve.huijiwiki.com/wiki/珍珠的茶店"],["冬季盛宴菜肴","https://dontstarve.huijiwiki.com/wiki/冬季盛宴菜肴"],["核对用游戏脚本快照 build 739495","https://github.com/liolok/dst-scripts/blob/master/version.txt"],["食物名与数值参考 Food Guide · Apache 2.0","https://github.com/bluehexagons/foodguide"]],"stats":{"recipes":81,"tea":8,"winter":18,"ingredients":145,"examples":794,"exact":794,"multiple":80}};
const kitchenIngredientIds=Object.keys(kitchenCatalog.ingredients);
for(const row of kitchenCatalog.pot)row.examples=row.examples.map(example=>example.map(i=>kitchenIngredientIds[i]));
const kitchenSheets={"fertA":{"n":3,"ids":["spoiled_fish_small","spoiled_fish","soil_amender_low","soil_amender_med","soil_amender_high","soil_amender_fermented","spoiled_food","rottenegg","compost"]},"fertB":{"n":3,"ids":["compostwrap","poop","guano","fertilizer","glommerfuel","treegrowthsolution","mosquitofertilizer","wx78_foodbrick","compost-bin"]},"dish0":{"n":4,"ids":["butterflymuffin","frogglebunwich","taffy","pumpkincookie","stuffedeggplant","fishsticks","honeynuggets","honeyham","dragonpie","kabobs","mandrakesoup","baconeggs","meatballs","bonestew","perogies","turkeydinner"]},"dish1":{"n":4,"ids":["ratatouille","jammypreserves","fruitmedley","fishtacos","waffles","monsterlasagna","powcake","unagi","wetgoop","flowersalad","icecream","watermelonicle","trailmix","hotchili","guacamole","jellybean"]},"dish2":{"n":4,"ids":["potatotornado","mashedpotatoes","asparagussoup","vegstinger","bananapop","frozenbananadaiquiri","bananajuice","ceviche","salsa","pepperpopper","californiaroll","seafoodgumbo","surfnturf","lobsterbisque","lobsterdinner","barnaclepita"]},"dish3":{"n":4,"ids":["barnaclesushi","barnaclinguine","barnaclestuffedfishhead","leafloaf","leafymeatburger","leafymeatsouffle","meatysalad","shroomcake","sweettea","koalefig_trunk","figatoni","figkabab","frognewton","bunnystew","justeggs","veggieomlet"]},"dish4":{"n":4,"ids":["talleggs","beefalofeed","beefalotreat","shroombait","nightmarepie","voltgoatjelly","glowberrymousse","frogfishbowl","dragonchilisalad","gazpacho","potatosouffle","monstertartare","freshfruitcrepes","bonesoup","moqueca","batnosehat"]},"dish5":{"n":4,"ids":["dustmeringue","ingredient_twigs","ingredient_ice","ingredient_meat","ingredient_fish","ingredient_egg","ingredient_honey","ingredient_berries","ingredient_butter","ingredient_nut","ingredient_mushroom","ingredient_kelp","ingredient_milk","ingredient_magic","ingredient_leaf","ingredient_flower"]},"extra1":{"n":4,"ids":["hermitcrabtea_petals","hermitcrabtea_petals_evil","hermitcrabtea_foliage","hermitcrabtea_succulent_picked","hermitcrabtea_firenettles","hermitcrabtea_tillweed","hermitcrabtea_moon_tree_blossom","hermitcrabtea_forgetmelots","wintercooking_berrysauce","wintercooking_bibingka","wintercooking_cabbagerolls","wintercooking_festivefish","wintercooking_gravy","wintercooking_latkes","wintercooking_lutefisk","wintercooking_mulleddrink"]},"extra2":{"n":4,"ids":["wintercooking_panettone","wintercooking_pavlova","wintercooking_pickledherring","wintercooking_polishcookie","wintercooking_pumpkinpie","wintercooking_roastturkey","wintercooking_stuffing","wintercooking_sweetpotato","wintercooking_tamales","wintercooking_tourtiere","ingredient_bottle","ingredient_driedleaf","ingredient_winterfuel","ingredient_wings","ingredient_shell","ingredient_jelly"]}};
const fertilizers=[["spoiled_fish_small","变质的小鱼块","Spoiled Small Fish",[8,0,0],1,"等小鱼或小鱼块腐坏得到。刚开始种田时可顺手留给缺催长剂的地块。","变质的小鱼块"],["spoiled_fish","变质的鱼","Spoiled Fish",[16,0,0],1,"等鱼或较大的鱼肉腐坏得到。每次补充的催长剂是变质小鱼块的两倍。","变质的鱼"],["soil_amender_low","催长剂起子","Growth Formula Starter",[8,0,0],1,"二级科学解锁。制作需要空瓶子 ×1、海带叶 ×1、灰烬 ×1。做完即可使用，也可以继续等待它发酵。","催长剂"],["soil_amender_med","正在发酵的催长剂","Fermenting Growth Formula",[16,0,0],1,"由催长剂起子放置发酵而成。继续发酵还能增加单次补充量。","催长剂"],["soil_amender_high","已发酵的催长剂","Fermented Growth Formula",[32,0,0],1,"由正在发酵的催长剂继续发酵而成。现在可以施一次肥，放到完全发酵则会变成可用五次的超级催长剂。","催长剂"],["soil_amender_fermented","超级催长剂","Super Growth Formula",[32,0,0],5,"催长剂起子完全发酵后得到。摆在地上或水面可加速发酵。","催长剂"],["spoiled_food","腐烂物","Rot",[0,8,0],1,"由大多数普通食物腐烂而来，适合直接补少量堆肥养分。","腐烂物"],["rottenegg","腐烂鸟蛋","Rotten Egg",[0,16,0],1,"让鸟蛋等可腐坏的蛋过期就能获得。","腐烂鸟蛋"],["compost","堆肥","Compost",[0,24,0],1,"在堆肥桶里，每两件可堆肥材料产出一份。干料和湿料数量越接近，产出越快。","堆肥桶"],["compostwrap","肥料包","Compost Wrap",[24,32,24],1,"沃姆伍德可制作。需要粪肥 ×5、腐烂物 ×2、硝石 ×1。适合同时补足三种养分。","肥料包"],["poop","粪肥","Manure",[0,0,8],1,"可捡拾皮弗娄牛等生物的排泄物，也可给猪人吃植物类食物获取。","粪肥"],["guano","鸟粪","Guano",[0,0,16],1,"在蝙蝠常活动的洞穴区域捡拾，例如洞穴入口附近。","鸟粪"],["fertilizer","便便桶","Bucket-o-poop",[0,0,16],10,"二级科学解锁。用粪肥 ×3、骨片 ×2、木头 ×4 制作，做完可施十次。","便便桶"],["glommerfuel","格罗姆的黏液","Glommer's Goop",[8,8,8],1,"格罗姆会定期掉落。三种养分补充量相同。","格罗姆的黏液"],["treegrowthsolution","树果酱","Tree Jam",[8,32,8],1,"二级科学解锁。用无花果 ×2、格罗姆的黏液 ×1 制作。也可以用于催长树木。","树果酱"],["mosquitofertilizer","嗡嗡肥料","Fertilizzzer",[12,12,12],1,"沃特点亮「一级痒术」后可制作。需要蚊子血囊 ×1、硝石 ×2、粪肥 ×1。点亮「二级痒术」的沃特施用时，三种养分各补 20。","嗡嗡肥料"],["wx78_foodbrick","受潮的营养砖","Wet Bio Data Brick",[0,32,0],1,"WX-78 使用再消化电路产生营养砖，用水壶浇湿后可作为肥料。","营养砖"]].map(([id,name,en,nutrients,uses,description,source])=>({id,art:id,name,en,nutrients,uses,description,source}));

const KITCHEN_TAG_NAMES={
 meat:'肉度',fish:'鱼度',veggie:'蔬菜度',fruit:'水果度',egg:'蛋度',monster:'怪物度',sweetener:'甜味剂度',
 dairy:'乳制品度',frozen:'冰度',inedible:'不可食用度',magic:'魔法度',decoration:'装饰度',seed:'种子度',fat:'油脂度',precook:'预处理度',dried:'干货度'
};
function createKitchen(catalog){
 const {ingredients,pot}=catalog;
 const valid=v=>v!==null&&v!==undefined&&v!==false;
 function compile(x){
  if(!Array.isArray(x))return ()=>x;
  const [op,a,b]=x;
  if(op==='n')return n=>n[a];
  if(op==='t')return (_n,t)=>t[a];
  const left=compile(a);
  if(op==='not')return (n,t)=>!valid(left(n,t));
  const right=compile(b);
  const operators={
   and:(n,t)=>{const v=left(n,t);return valid(v)?right(n,t):v;},
   or:(n,t)=>{const v=left(n,t);return valid(v)?v:right(n,t);},
   '==':(n,t)=>left(n,t)===right(n,t),
   '~=':(n,t)=>left(n,t)!==right(n,t),
   '>':(n,t)=>left(n,t)>right(n,t),
   '<':(n,t)=>left(n,t)<right(n,t),
   '>=':(n,t)=>left(n,t)>=right(n,t),
   '<=':(n,t)=>left(n,t)<=right(n,t),
   '+':(n,t)=>left(n,t)+right(n,t),
   '-':(n,t)=>left(n,t)-right(n,t),
   '*':(n,t)=>left(n,t)*right(n,t),
   '/':(n,t)=>left(n,t)/right(n,t)
  };
  if(!Object.hasOwn(operators,op))throw Error('Unknown recipe rule: '+op);
  return operators[op];
 }
 const indexed=pot.map(r=>({...r,check:compile(r.rule)})).sort((a,b)=>b.priority-a.priority);
 const recipeLookup=Object.fromEntries(indexed.map(r=>[r.id,r]));
 const byStation=Object.fromEntries(['normal','portable','archive'].map(id=>[id,indexed.filter(r=>id==='portable'||!r.portable)]));
 const ingredientEntries=Object.fromEntries(Object.entries(ingredients).filter(([,v])=>v.tags).map(([id,v])=>[id,Object.entries(v.tags)]));
 function totals(ids){
  const names=Object.create(null),tags=Object.create(null);
  for(const id of ids){
   if(!(id in ingredientEntries))throw Error('Ingredient cannot be used in the pot: '+id);
   names[id]=(names[id]??0)+1;
   for(const [tag,value] of ingredientEntries[id])tags[tag]=(tags[tag]??0)+value;
  }
  return {names,tags};
 }
 function winners(stats,station){
  const chosen=[];
  let priority=-Infinity;
  for(const r of byStation[station]){
   if(r.priority<priority)break;
   if(valid(r.check(stats.names,stats.tags))){priority=r.priority;chosen.push(r);}
  }
  return chosen;
 }
 function cook(ids,station){
  if(ids.length!==4)return [];
  return winners(totals(ids),station);
 }
 function estimateSeconds(recipe,station){
  return Math.round(recipe.cookSeconds*(station==='portable'?.8:1)*10)/10;
 }
 const fmtKeys={'==':'＝','~=':'≠','>':'＞','<':'＜','>=':'≥','<=':'≤','+':'＋','-':'−','*':'×','/':'÷'};
 function shortName(leaf){
  return leaf[0]==='n'?(ingredients[leaf[1]]?.name??leaf[1]):(KITCHEN_TAG_NAMES[leaf[1]]??leaf[1]);
 }
 function quantityExpr(x){
  if(!Array.isArray(x))return String(x);
  const [op,a,b]=x;
  if(op==='n')return shortName(x)+'份数';
  if(op==='t')return shortName(x);
  if(op==='or'&&b===0)return quantityExpr(a);
  if(op==='+'||op==='-'||op==='*'||op==='/')return '（'+quantityExpr(a)+' '+fmtKeys[op]+' '+quantityExpr(b)+'）';
  return ruleText(x);
 }
 function ruleText(x){
  if(x===true)return '无食材限制';
  if(!Array.isArray(x))return String(x);
  const [op,a,b]=x;
  if(op==='n')return '含'+shortName(x);
  if(op==='t')return shortName(x)+'＞0';
  if(op==='not'){
   if(Array.isArray(a)&&a[0]==='n')return '不能有'+shortName(a);
   if(Array.isArray(a)&&a[0]==='t')return shortName(a)+'＝0';
   return '排除（'+ruleText(a)+'）';
  }
  if(op==='and')return ruleText(a)+'，且 '+ruleText(b);
  if(op==='or')return '（'+ruleText(a)+' 或 '+ruleText(b)+'）';
  if(op in fmtKeys)return quantityExpr(a)+' '+fmtKeys[op]+' '+quantityExpr(b);
  return quantityExpr(x);
 }
 function describeRule(id){
  const r=recipeLookup[id];
  if(!r)return [];
  if(r.rule===true)return ['在其他配方均未胜出时得到。'];
  const collect=x=>Array.isArray(x)&&x[0]==='and'?[...collect(x[1]),...collect(x[2])]:[x];
  const clauses=collect(r.rule);
  const duplicate=clause=>Array.isArray(clause)&&clause[0]==='t'&&clauses.some(other=>
   Array.isArray(other)&&['>=','>','=='].includes(other[0])&&Array.isArray(other[1])&&other[1][0]==='t'&&other[1][1]===clause[1]&&other[2]>0);
  return clauses.filter(x=>!duplicate(x)).map(ruleText);
 }
 function findInPantry(ids,station,target){
  const kinds=[...new Set(ids)];
  const found=[],matched=new Map();let more=0;
  for(let a=0;a<kinds.length;a++)for(let b=a;b<kinds.length;b++)
   for(let c=b;c<kinds.length;c++)for(let d=c;d<kinds.length;d++){
    const pair=[kinds[a],kinds[b],kinds[c],kinds[d]],result=cook(pair,station);
    if(!result.length||!(target?result.some(r=>r.id===target):result.some(r=>r.id!=='wetgoop')))continue;
    more++;
    for(const r of result)if(r.id!=='wetgoop')matched.set(r.id,(matched.get(r.id)??0)+1);
    if(found.length<80)found.push({ids:pair,outcomes:result.map(r=>r.id)});
   }
  return {found,total:more,matched:[...matched]};
 }
 return {indexed,recipeLookup,totals,winners,cook,estimateSeconds,describeRule,findInPantry};
}


const kitchen=createKitchen(kitchenCatalog);
const recipeTypes={
 standard:{name:'常规锅菜',filter:'常规锅菜'},
 warly:{name:'沃利专属',filter:'沃利专属'},
 special:{name:'特殊锅产物',filter:'特殊锅产物'},
 tea:{name:'珍珠的茶店',filter:'珍珠茶铺'},
 winter:{name:'冬季盛宴',filter:'冬季盛宴'}
};
const recipeTypeKeys=Object.keys(recipeTypes);
const recipes=[
 ...kitchenCatalog.pot.map(item=>({...item,kind:'pot',type:item.portable?'warly':item.nonfood?'special':'standard'})),
 ...kitchenCatalog.tea.map(item=>({...item,type:'tea'})),
 ...kitchenCatalog.winter.map(item=>({...item,type:'winter'}))
];
const recipeById=new Map(recipes.map(item=>[item.id,item]));
const kitchenIngredients=kitchenCatalog.ingredients;
const nameOf=id=>kitchenIngredients[id]?.name??id;
const matches=(values,query)=>values.some(v=>v&&String(v).toLowerCase().includes(query));
const labelsForArt=new Map();
for(const [sheet,{n,ids}] of Object.entries(kitchenSheets)){
 for(const [cell,id] of ids.entries())labelsForArt.set(id,{sheet,n,cell});
}
const recipeKeywords=new Map(recipes.map(r=>{
 const ids=r.kind==='pot'?[...new Set(r.examples.flat())]:r.kind==='tea'?['messagebottleempty',r.dry]:r.materials.map(([k])=>k);
 return [r.id,[r.name,r.en,r.id,r.aliases,recipeTypes[r.type].name,...ids.flatMap(k=>[nameOf(k),k])]];
}));
const ingredientsGrouped=Object.entries(kitchenIngredients).filter(([,v])=>v.tags);
const kitchenCommon=['ice','twigs','monstermeat','meat','smallmeat','bird_egg','berries','carrot','fishmeat_small','honey','corn','dragonfruit','kelp','butter','fishmeat','potato','tomato','moon_cap'];
const knownCookIds=[...kitchenCommon,...ingredientsGrouped.map(([id])=>id).filter(id=>!kitchenCommon.includes(id)).sort((a,b)=>nameOf(a).localeCompare(nameOf(b),'zh-CN'))];
const stationNames={normal:'烹饪锅',portable:'便携烹饪锅',archive:'远古窑'};
const statNames=['生命','饥饿','理智'];
const MAX_PANTRY=14;
const PAGE_SIZE=24;
const labState={mode:'cook',station:'normal',slots:[],pantry:[],target:'',ingredientTag:'',ingredientPage:0,notice:'',result:null};

function kitchenArt(id){
 const def=labelsForArt.get(id);
 if(!def)return '';
 const scale=def.n*100,x=(def.cell%def.n)*100/(def.n-1),y=Math.floor(def.cell/def.n)*100/(def.n-1);
 return '<span class="kitchen-sprite" data-kitchen-sheet="'+def.sheet+'" data-kitchen-art="'+id+'" style="--art-grid:'+scale+'%;--art-x:'+x+'%;--art-y:'+y+'%" aria-hidden="true"></span>';
}
function art(id){
 return sprite(id,'grown')||kitchenArt(id);
}
function ingredientArt(id){
 const fresh=id.replace(/_(cooked|dried)$/,'');
 if(poseKeys.includes(fresh))return sprite(fresh,'grown');
 if(labelsForArt.has(id))return kitchenArt(id);
 const specific={
  twigs:'twigs',ice:'ice',butter:'butter',kelp:'kelp',wobster_sheller_land:'shell',barnacle:'shell',acorn:'nut',
  butterflywings:'wings',moonbutterflywings:'wings',messagebottleempty:'bottle',wintersfeastfuel:'winterfuel',royal_jelly:'jelly',
  honeycomb:'honey',forgetmelots:'flower',foliage:'leaf',cutreeds:'leaf',boneshard:'meat',cactus_flower:'flower',refined_dust:'winterfuel',nightmarefuel:'magic'
 };
 const tags=kitchenIngredients[id]?.tags??{};
 const category=specific[fresh]??(fresh.endsWith('_cap')?'mushroom':
  tags.fish?'fish':tags.meat?'meat':tags.egg?'egg':tags.sweetener?'honey':tags.dairy?'milk':
  tags.frozen?'ice':tags.fruit?'berries':tags.magic?'magic':tags.dried?'driedleaf':tags.decoration?'flower':'leaf');
 return kitchenArt('ingredient_'+category);
}
function materialGrid(parts,allowLinks){
 return '<div class="ingr-grid">'+parts.map(([id,count])=>{
  const content=ingredientArt(id)+'<span class="ingredient-caption">'+escapeHTML(nameOf(id))+(count>1?' ×'+count:'')+'</span>';
  if(allowLinks&&plants.some(p=>p.id===id))return '<button type="button" class="ingredient ingredient-link" data-related-tab="plants" data-related-id="'+id+'">'+content+'</button>';
  return '<div class="ingredient">'+content+'</div>';
 }).join('')+'</div>';
}
function summarizeIds(ids){
 const totals=new Map();
 for(const id of ids)totals.set(id,(totals.get(id)??0)+1);
 return [...totals].map(([id,count])=>nameOf(id)+(count>1?' ×'+count:'')).join('、');
}
function displayTags(tags){
 return Object.entries(tags).filter(([k])=>KITCHEN_TAG_NAMES[k]).map(([k,v])=>KITCHEN_TAG_NAMES[k]+' '+v);
}
function recipeExample(item,ids,index){
 const station=item.portable?'portable':'normal';
 const outcomes=kitchen.cook(ids,station);
 const competing=outcomes.length>1?'<p class="hint">并列产物 '+escapeHTML(outcomes.map(r=>r.name).join('、'))+'</p>':'';
 return '<div class="cook-example">'+materialGrid(ids.map(id=>[id,1]),true)+competing+
 '<button type="button" class="lab-button" data-cook-example="'+index+'">用这组试锅</button></div>';
}
function recipeDetail(item){
 if(item.kind==='tea'){
  const levels=['基础用量','装饰度过 50','装饰度过 75'];
  return '<section><h3>每口回复</h3>'+metricHTML(statNames,item.stats.map(signed),'triplet')+'<p class="hint">'+escapeHTML(item.note)+'</p></section>'+
  '<section><h3>茶铺配方</h3><p class="hint">在珍珠的茶店制作。每档都需要 1 个空瓶子，干料用量如下。</p>'+
  materialGrid([['messagebottleempty',1],[item.dry,1]],false)+
  '<div class="cook-tier-grid">'+item.levels.map((n,i)=>'<div class="cook-tier"><strong>'+levels[i]+'</strong>'+escapeHTML(nameOf(item.dry))+' ×'+n+'</div>').join('')+'</div>'+
  '<p class="hint">每瓶可喝 10 次，喝完返还空瓶子。</p></section>';
 }
 if(item.kind==='winter'){
  return '<section><h3>砖砌烤炉配方</h3>'+materialGrid(item.materials,false)+
  '<p class="hint">冬季盛宴期间在砖砌烤炉旁制作。把菜放到冬季盛宴餐桌上享用，即可获得「冬季欢愉」增益。</p></section>';
 }
 const rules=kitchen.describeRule(item.id);
 const exampleCount=item.examples.length;
 const examples=item.examples.map((ids,i)=>recipeExample(item,ids,i));
 const exampleMarkup='<div class="cook-examples">'+examples.slice(0,2).join('')+'</div>'+
  (exampleCount>2?'<details class="kitchen-more"><summary>再看 '+(exampleCount-2)+' 组配方</summary><div class="cook-examples">'+examples.slice(2).join('')+'</div></details>':'');
 const stations=item.portable?'便携烹饪锅':'烹饪锅、远古窑或便携锅';
 const cookTime=(item.portable?kitchen.estimateSeconds(item,'portable'):item.cookSeconds)+' 秒';
 const perish=item.days===null?'不会腐烂':item.days.toLocaleString('zh-CN')+' 天';
 const statSection=(item.nonfood?['beefalofeed','beefalotreat'].includes(item.id):true)?
  '<section><h3>'+(['beefalofeed','beefalotreat'].includes(item.id)?'饲喂属性':'食用属性')+'</h3>'+metricHTML(statNames,item.stats.map(signed),'triplet')+'</section>':'';
 return statSection+
  (item.note?'<section><h3>用途</h3><p class="hint">'+escapeHTML(item.note)+'</p></section>':'')+
  '<section><div class="kitchen-title-row"><h3>四格配方 · '+exampleCount+' 组</h3><button type="button" class="lab-button" data-search-recipe="'+item.id+'">按库存找配方</button></div>'+
    exampleMarkup+'</section>'+
  '<section><h3>成菜条件</h3><ul class="rule-list">'+rules.map(x=>'<li>'+escapeHTML(x)+'</li>').join('')+'</ul>'+
    '<p class="hint">优先级 '+item.priority+'。加入其他材料后，以最高优先级的命中结果为准。</p></section>'+
  '<section><h3>锅具与保存</h3>'+metricHTML(['锅具','烹饪时间','保质期'],[stations,cookTime,perish],'facts')+
    (!item.portable?'<p class="hint">便携烹饪锅用时 '+kitchen.estimateSeconds(item,'portable')+' 秒。</p>':'')+'</section>';
}
function fertilizerDetail(item){
 const chain=['soil_amender_low','soil_amender_med','soil_amender_high','soil_amender_fermented'];
 return '<section><h3>每次增加的土壤养分</h3><div class="nutrient-rows">'+nutrients.map((label,i)=>
  '<div class="nutrient-row"><span>'+label+'</span><span class="bar" aria-hidden="true"><i style="width:'+item.nutrients[i]/32*100+'%"></i></span><strong class="nutri-value">'+signed(item.nutrients[i])+'</strong></div>'
 ).join('')+'</div></section>'+
 '<section><h3>获取与使用</h3>'+metricHTML(['单件施肥次数'],[item.uses+' 次'],'facts')+'<p class="hint fert-total">'+escapeHTML(item.description)+'</p>'+
 (item.uses>1?'<p class="hint">用完整件共补充 '+item.nutrients.map((v,i)=>v?nutrients[i]+' '+(v*item.uses):'').filter(Boolean).join('、')+'。</p>':'')+'</section>'+
 (chain.includes(item.id)?'<section><h3>催长剂发酵阶段</h3><div class="related">'+chain.map(id=>{
  const def=fertilizers.find(f=>f.id===id);
  return '<button class="fert-next" type="button" data-related-tab="fertilizers" data-related-id="'+id+'"'+(id===item.id?' aria-current="true"':'')+'>'+art(id)+def.name+'</button>';
 }).join('')+'</div></section>':'')+
 '<p class="hint fert-total"><a target="_blank" rel="noopener noreferrer" href="https://dontstarve.huijiwiki.com/wiki/'+encodeURIComponent(item.source)+'">饥荒维基 · '+escapeHTML(item.source)+'</a></p>';
}

const seasons=['春','夏','秋','冬'];
const waters=['低','中','高'];
const nutrients=['催长剂','堆肥','粪肥'];

const stages={
 seed:{name:'种子',note:'播下专属种子，等待萌芽。'},
 sprout:{name:'萌芽',note:'作物刚发芽，植株轮廓开始显现。'},
 small:{name:'小株',note:'植株还在长，作物可以浇水、照料。'},
 medium:{name:'中株',note:'植株继续生长，留意作物的水分、养分和照料。'},
 grown:{name:'已长成',note:'成熟的普通作物可以收获，收成随累积压力变化。'},
 oversized:{name:'巨型',note:'满足巨大化条件的成熟形态，可收获巨型作物。'},
 rotten:{name:'腐烂',note:'普通作物错过采收后的腐烂形态。'},
 'oversized-rotten':{name:'巨型腐烂',note:'巨型作物腐烂后的形态。'},
 picked:{name:'已采摘',note:'可采收部分已经被摘走，植株会继续生长。'},
 bolting:{name:'抽苔',note:'必忘我成熟后久未采摘会进入抽苔状态，此时无法再采花。'}
};
const cropStages=['seed','sprout','small','medium','grown','oversized','rotten','oversized-rotten'];
const weedRows=[
 ['forgetmelots','必忘我','Forget-Me-Lots','勿忘我 花','低',['small','medium','grown','picked','bolting'],'必忘我花','会向附近蔓延，成熟时可采花。抽苔后无法再采花。'],
 ['tillweed','犁地草','Tillweed','翻地草 黄花','中',['small','medium','grown','picked'],'犁地草花','成熟后会在附近农田生成杂物。采到的花可用于制作犁地草膏。'],
 ['firenettles','火荨麻','Fire Nettles','烈火荨麻 荨麻','中',['small','medium','grown','picked'],'火荨麻','接触长成的火荨麻会受伤，并受到荨麻毒素影响。'],
 ['bindweed','刺针旋花','Spiny Bindweed','针刺旋花 刺针璇花 藤','中',['small','medium','grown'],'无可直接采摘的产物','成熟后会保护附近的植物。收获被它保护的作物时，可能受到刺针根攻击。']
];
const weeds=weedRows.map(([id,name,en,aliases,water,forms,harvest,impact])=>({
 id,name,en,aliases,water,forms,harvest,impact,kind:'weed',art:id,nutrients:[-2,-2,-2]
}));
const plants=[...crops.map(item=>({...item,kind:'crop',forms:cropStages})),...weeds];
const datasets={plants,fertilizers,recipes};

const pages={
 plants:{title:'植物图鉴',subtitle:'按类型、季节和生长阶段查农田作物与杂草',placeholder:'例如 玉米、必忘我',count:'种植物'},
 fertilizers:{title:'肥料图鉴',subtitle:'查每次补充的养分、获取方法和单件使用次数',placeholder:'例如 堆肥、鸟粪、催长剂',count:'项肥料',filters:['全部',...nutrients]},
 recipes:{title:'料理图鉴',subtitle:'锅料理、珍珠的茶与冬季盛宴，按名称或食材查配方',placeholder:'例如 火龙果派、龙虾、冰',count:'项料理',filters:['全部',...Object.values(recipeTypes).map(t=>t.filter)]},
 lab:{title:'试锅',subtitle:'选四份食材预测成菜，或用手头食材反查可做的配方',placeholder:'例如 怪物肉、冰、海带叶'}
};
const view={
 nav:document.querySelector('.main-nav'),
 title:document.getElementById('page-title'),
 subtitle:document.getElementById('page-subtitle'),
 search:document.getElementById('search'),
 searchLabel:document.querySelector('label[for="search"]'),
 actions:document.getElementById('catalog-actions'),
 pages:document.getElementById('recipe-pages'),
 lab:document.getElementById('kitchen-lab'),
 filter:document.getElementById('filters'),
 count:document.getElementById('count'),
 keyline:document.getElementById('keyline'),
 cards:document.getElementById('cards'),
 detail:document.getElementById('detail'),
 workbench:document.querySelector('.workbench')
};
const state={tab:'plants',filter:0,kind:'',season:'',phase:'',active:'corn',stage:'grown',mobileDetail:false,page:0};
const mobile=window.matchMedia('(max-width:780px)');
const signed=n=>n>0?'+'+n:n<0?'−'+Math.abs(n):'0';
const nums=values=>'<span class="nums">'+values.map((n,i)=>'<span class="'+(n<0?'negative':n>0?'positive':'')+'" title="'+nutrients[i]+'">'+signed(n)+'</span>').join(' ')+'</span>';
const metricHTML=(labels,values,style)=>'<dl class="'+style+'">'+labels.map((name,i)=>'<div class="'+(style==='triplet'?'metric':'fact')+'"><dt>'+name+'</dt><dd>'+values[i]+'</dd></div>').join('')+'</dl>';
const escapeHTML=s=>String(s).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[ch]);
const poseKeys=['corn','carrot','potato','tomato','asparagus','eggplant','pumpkin','watermelon','dragonfruit','durian','garlic','onion','pepper','pomegranate','forgetmelots','tillweed','firenettles','bindweed'];
const sheetOrder={
 weedsA:[['forgetmelots','small'],['forgetmelots','medium'],['forgetmelots','grown'],['forgetmelots','picked'],['forgetmelots','bolting'],['bindweed','small'],['bindweed','medium'],['bindweed','grown']],
 weedsB:[['tillweed','small'],['tillweed','medium'],['tillweed','grown'],['tillweed','picked'],['firenettles','small'],['firenettles','medium'],['firenettles','grown'],['firenettles','picked']]
};
for(const item of crops)sheetOrder[item.id]=cropStages.map(phase=>[item.id,phase]);
const spriteIndex=new Map();
for(const [sheet,cells] of Object.entries(sheetOrder)){
 for(const [cell,[id,phase]] of cells.entries())spriteIndex.set(id+'/'+phase,{sheet,cell});
}
function sprite(id,phase){
 const def=spriteIndex.get(id+'/'+phase);
 if(!def)return '';
 const x=((def.cell%4)/3*100).toFixed(6),y=def.cell>=4?'100%':'0%';
 return '<span class="crop-sprite" data-sheet="'+def.sheet+'" data-sprite="'+id+'/'+phase+'" style="--x:'+x+'%;--y:'+y+'" aria-hidden="true"></span>';
}

function writeCredits(){
 const refs=[...kitchenCatalog.kitchenSources,['肥料养分与作物数据','https://www.dstcraft.com/farming'],['肥料判定核对','https://github.com/liolok/dst-scripts/blob/master/scripts/prefabs/fertilizer_nutrient_defs.lua']];
 document.getElementById('photo-credits-list').innerHTML=refs.map(([label,url])=>'<li><a href="'+escapeHTML(url)+'" target="_blank" rel="noopener noreferrer">'+escapeHTML(label)+'</a></li>').join('');
 document.getElementById('show-credits').addEventListener('click',()=>{
  const panel=document.getElementById('photo-credits');
  panel.open=true;
  panel.scrollIntoView({block:'start'});
  panel.querySelector('summary').focus({preventScroll:true});
 });
}

function filteredEntries(){
 const query=view.search.value.trim().toLowerCase();
 return datasets[state.tab].filter(item=>{
  const words=state.tab==='recipes'?recipeKeywords.get(item.id):[item.id,item.name,item.en,item.aliases,item.description];
  if(query&&!matches(words,query))return false;
  if(state.tab==='plants'){
   if(state.kind&&item.kind!==state.kind)return false;
   if(state.season&&(!item.seasons||!item.seasons.includes(Number(state.season))))return false;
   return !state.phase||item.forms.includes(state.phase);
  }
  if(!state.filter)return true;
  if(state.tab==='fertilizers')return item.nutrients[state.filter-1]>0;
  return item.type===recipeTypeKeys[state.filter-1];
 });
}
function phaseFor(item){
 return state.phase&&item.forms.includes(state.phase)?state.phase:'grown';
}
function phaseNote(item,key){
 if(item.kind==='crop')return stages[key].note;
 if(key==='small')return '杂草刚长成可见小株，会给周边农作物带来杂物压力。';
 if(key==='medium')return '杂草正在长大，可通过叶片和枝条辨认。';
 if(key==='grown')return item.impact;
 return stages[key].note;
}
function plantDetail(item){
 const cards=item.forms.map(key=>{
  const label=stages[key].name;
  return '<button class="stage has-art" type="button" data-stage-choice="'+key+'" aria-label="'+label+'" aria-pressed="'+(state.stage===key)+'">'+sprite(item.id,key)+label+'</button>';
 }).join('');
 const active=item.forms.includes(state.stage)?state.stage:'grown';
 const stageSection='<section><h3>生长阶段</h3><div class="stages" aria-label="选择生长阶段">'+cards+'</div><div class="stage-focus" role="status">'+sprite(item.id,active)+'<div><strong>'+stages[active].name+'</strong><p class="hint">'+phaseNote(item,active)+'</p></div></div></section>';
 const nutrientSection='<section><h3>每阶段养分变化</h3>'+metricHTML(nutrients,item.nutrients.map(signed),'facts')+'</section>';
 if(item.kind==='weed'){
  return stageSection+'<section><h3>辨认与处理</h3><p class="hint">'+item.impact+'</p><dl class="crop-sciences"><div><dt>产物</dt><dd>'+item.harvest+'</dd></div><div><dt>耗水</dt><dd>'+item.water+'</dd></div></dl></section>'+nutrientSection+'<p class="hint">资料参照 <a href="https://dontstarve.huijiwiki.com/wiki/杂草" target="_blank" rel="noopener noreferrer">饥荒维基 · 杂草</a></p>';
 }
 const related=recipes.filter(entry=>entry.kind==='pot'&&entry.examples.some(example=>example.includes(item.id)));
 return stageSection+
  '<section><h3>种植条件</h3><dl class="crop-sciences"><div><dt>适种季节</dt><dd>'+item.seasons.map(i=>seasons[i]+'季').join('、')+'</dd></div><div><dt>耗水</dt><dd>'+waters[item.water]+'</dd></div><div><dt>专属种子</dt><dd>'+item.name+'种子</dd></div><div><dt>采收产物</dt><dd>'+item.name+'</dd></div></dl></section>'+
  nutrientSection+
  (related.length?'<section><h3>用它做菜</h3><div class="related">'+related.map(recipe=>'<button type="button" data-related-tab="recipes" data-related-id="'+recipe.id+'">'+recipe.name+'</button>').join('')+'</div></section>':'');
}

function renderDetail(item){
 if(!item){view.detail.innerHTML='<p class="empty-detail">当前筛选下没有条目。</p>';return;}
 const type=state.tab==='plants'?(item.kind==='weed'?'田间杂草':'农田作物'):
  state.tab==='fertilizers'?'农田肥料':recipeTypes[item.type].name;
 const top='<header class="detail-header">'+art(item.art)+'<div><div class="type">'+type+'</div><h2>'+escapeHTML(item.name)+'</h2><p lang="en">'+
  escapeHTML(item.en)+'</p>'+(state.tab==='plants'?'<p class="photo-note">原创阶段示意</p>':'')+'</div></header>';
 const back='<button type="button" class="back-link" data-back>返回'+(state.tab==='plants'?'植物':state.tab==='fertilizers'?'肥料':'料理')+'列表</button>';
 const content=state.tab==='plants'?plantDetail(item):state.tab==='fertilizers'?fertilizerDetail(item):recipeDetail(item);
 view.detail.innerHTML=back+top+content;
 if(state.tab==='recipes')view.detail.scrollTop=0;
}

function renderCard(item){
 const crop=item.kind==='crop',weed=item.kind==='weed',plant=crop||weed,fert=state.tab==='fertilizers';
 const phase=plant?phaseFor(item):'';
 const phaseLabel=phase&&state.phase?'<span class="stage-tag">'+stages[phase].name+'</span>':'';
 const caption=crop?item.seasons.map(index=>seasons[index]+'季').join('、'):weed?'田间杂草':fert?item.en:recipeTypes[item.type].name;
 let rule;
 if(plant)rule='<span class="water">耗水 '+(crop?waters[item.water]:item.water)+'</span>'+nums(item.nutrients);
 else if(fert)rule='<span>'+item.uses+' 次</span>'+nums(item.nutrients);
 else if(item.kind==='winter')rule='<span>砖砌烤炉</span><span>'+item.materials.length+' 种材料</span>';
 else if(item.kind==='tea')rule='<span>每瓶 10 次</span><span>3 档用量</span>';
 else if(item.nonfood)rule='<span>特殊用途</span><span>优先级 '+item.priority+'</span>';
 else rule='<span>饥饿 '+signed(item.stats[1])+'</span><span>生命 '+signed(item.stats[0])+'</span>';
 const visual=plant?sprite(item.id,phase):art(item.art);
 return '<button type="button" class="card" data-item="'+item.id+'"'+(phase?' data-phase="'+phase+'"':'')+' aria-pressed="'+(state.active===item.id)+'">'+
  '<span class="specimen">'+visual+phaseLabel+'</span><span class="card-title">'+escapeHTML(item.name)+'</span>'+
  '<span class="card-caption">'+escapeHTML(caption)+'</span><span class="card-rule">'+rule+'</span></button>';
}
function option(value,label,selected){
 return '<option value="'+value+'"'+(value===selected?' selected':'')+'>'+label+'</option>';
}
function renderFilters(page){
 view.filter.classList.toggle('plant-controls',state.tab==='plants');
 if(state.tab!=='plants'){
  view.filter.innerHTML=page.filters.map((label,i)=>'<button type="button" class="chip" data-filter="'+i+'" aria-pressed="'+(state.filter===i)+'">'+label+'</button>').join('');
  return;
 }
 const kinds=[['','全部'],['crop','农田作物'],['weed','田间杂草']];
 const kindsHTML=kinds.map(([key,label])=>'<button type="button" class="chip" data-plant-kind="'+key+'" aria-pressed="'+(state.kind===key)+'">'+label+'</button>').join('');
 const seasonHTML=option('','不限季节',state.season)+seasons.map((label,i)=>option(String(i),label+'季',state.season)).join('');
 const stageHTML=option('','全部阶段',state.phase)+Object.entries(stages).map(([key,def])=>option(key,def.name,state.phase)).join('');
 view.filter.innerHTML='<div class="chips" aria-label="植物类型">'+kindsHTML+'</div><div class="plant-selectors">'+
 '<label for="season-filter">季节<select id="season-filter"'+(state.kind==='weed'?' disabled':'')+'>'+seasonHTML+'</select></label>'+
 '<label for="stage-filter">阶段<select id="stage-filter">'+stageHTML+'</select></label></div>';
}

function render(){
 const page=pages[state.tab];
 view.title.textContent=page.title;
 view.subtitle.textContent=page.subtitle;
 view.search.placeholder=page.placeholder;
 view.searchLabel.textContent=state.tab==='lab'?'查找食材':'查找条目';
 for(const button of view.nav.querySelectorAll('button'))button.setAttribute('aria-pressed',String(button.dataset.tab===state.tab));
 view.workbench.hidden=state.tab==='lab';
 view.lab.hidden=state.tab!=='lab';
 if(state.tab==='lab'){renderLab();return;}
 view.workbench.dataset.catalog=state.tab;
 view.workbench.dataset.mobileDetail=String(state.mobileDetail);
 renderFilters(page);
 const allEntries=filteredEntries(),isRecipe=state.tab==='recipes';
 const pageCount=Math.max(1,Math.ceil(allEntries.length/PAGE_SIZE));
 state.page=Math.min(state.page,pageCount-1);
 const entries=isRecipe?allEntries.slice(state.page*PAGE_SIZE,(state.page+1)*PAGE_SIZE):allEntries;
 let active=entries.find(item=>item.id===state.active);
 if(!active){
  active=entries[0];
  state.active=active?.id;
  if(state.tab==='plants'&&active)state.stage=phaseFor(active);
 }
 view.count.textContent=allEntries.length+' '+page.count;
 view.keyline.hidden=isRecipe||!entries.length;
 view.actions.innerHTML=isRecipe?'<button type="button" class="chip" data-start-lab="cook">打开四格试锅</button><button type="button" class="chip" data-start-lab="pantry">按库存找配方</button>':'';
 view.pages.innerHTML=isRecipe?pageButtons('data-recipe-page',state.page,pageCount):'';
 const empty='<div class="empty"><p>当前筛选下没有匹配的条目。</p><button type="button" class="chip" data-clear>清除筛选</button></div>';
 view.cards.innerHTML=entries.length?entries.map(renderCard).join(''):empty;
 renderDetail(active);
}
function resetFilters(){
 state.page=0;
 state.filter=0;
 state.kind='';
 state.season='';
 state.phase='';
 state.stage='grown';
 state.mobileDetail=false;
}
function showDetail(){
 if(!mobile.matches)return;
 state.mobileDetail=true;
 view.workbench.dataset.mobileDetail='true';
 view.detail.scrollIntoView({block:'start'});
 view.detail.focus({preventScroll:true});
}
function openTab(tab,active){
 state.tab=tab;
 resetFilters();
 state.active=active??(tab==='recipes'?'meatballs':tab==='fertilizers'?'compost':undefined);
 if(tab==='recipes'&&active)state.page=Math.max(0,Math.floor(recipes.findIndex(r=>r.id===active)/PAGE_SIZE));
 state.mobileDetail=Boolean(active)&&mobile.matches;
 view.search.value='';
 render();
 if(active){
  if(mobile.matches)showDetail();
  else view.detail.focus({preventScroll:true});
 }
}
view.nav.addEventListener('click',event=>{
 const target=event.target.closest('[data-tab]');
 if(target)openTab(target.dataset.tab);
});
view.filter.addEventListener('click',event=>{
 const plantKind=event.target.closest('[data-plant-kind]');
 if(plantKind){
  state.kind=plantKind.dataset.plantKind;
  if(state.kind==='weed')state.season='';
  state.stage=state.phase||'grown';
  render();
  view.filter.querySelector('[data-plant-kind="'+state.kind+'"]').focus({preventScroll:true});
  return;
 }
 const target=event.target.closest('[data-filter]');
 if(!target)return;
 state.filter=Number(target.dataset.filter);
 state.page=0;
 render();
 view.filter.querySelector('[data-filter="'+state.filter+'"]').focus({preventScroll:true});
});
view.filter.addEventListener('change',event=>{
 const {id,value}=event.target;
 if(id==='season-filter')state.season=value;
 else if(id==='stage-filter')state.phase=value;
 else return;
 state.stage=state.phase||'grown';
 render();
 document.getElementById(id).focus({preventScroll:true});
});
view.search.addEventListener('input',()=>{
 state.page=0;
 labState.ingredientPage=0;
 state.mobileDetail=false;
 render();
});

view.actions.addEventListener('click',event=>{
 const d=event.target.closest('[data-start-lab]')?.dataset;
 if(d)showLab({mode:d.startLab});
});
view.pages.addEventListener('click',event=>{
 const button=event.target.closest('[data-recipe-page]');
 if(!button||button.disabled)return;
 state.page=Number(button.dataset.recipePage);
 render();
 view.cards.scrollIntoView({block:'start'});
 view.cards.querySelector('button')?.focus({preventScroll:true});
});

view.cards.addEventListener('click',event=>{
 if(event.target.closest('[data-clear]')){
  resetFilters();
  view.search.value='';
  render();
  view.search.focus();
  return;
 }
 const target=event.target.closest('[data-item]');
 if(!target)return;
 const item=datasets[state.tab].find(entry=>entry.id===target.dataset.item);
 if(!item)return;
 state.active=item.id;
 if(state.tab==='plants')state.stage=phaseFor(item);
 for(const button of view.cards.querySelectorAll('[data-item]'))button.setAttribute('aria-pressed',String(button===target));
 renderDetail(item);
 showDetail();
});
view.detail.addEventListener('click',event=>{

 const trial=event.target.closest('[data-cook-example]');
 if(trial){
  const item=recipeById.get(state.active);
  const ids=item?.examples[Number(trial.dataset.cookExample)];
  if(ids)showLab({ids,station:item.portable?'portable':'normal'});
  return;
 }
 const hunt=event.target.closest('[data-search-recipe]');
 if(hunt){
  const item=recipeById.get(hunt.dataset.searchRecipe);
  showLab({mode:'pantry',target:item.id,station:item.portable?'portable':'normal'});
  return;
 }

 const stage=event.target.closest('[data-stage-choice]');
 if(stage){
  const item=plants.find(plant=>plant.id===state.active);
  const key=stage.dataset.stageChoice;
  if(!item||!item.forms.includes(key))return;
  state.stage=key;
  renderDetail(item);
  view.detail.querySelector('[data-stage-choice="'+key+'"]').focus({preventScroll:true});
  return;
 }
 const related=event.target.closest('[data-related-id]');
 if(related){openTab(related.dataset.relatedTab,related.dataset.relatedId);return;}
 if(event.target.closest('[data-back]')){
  state.mobileDetail=false;
  view.workbench.dataset.mobileDetail='false';
  const card=view.cards.querySelector('[data-item="'+state.active+'"]');
  if(card){
   card.scrollIntoView({block:'center'});
   card.focus({preventScroll:true});
  }
 }
});

const labTagChoices=[['','全部'],['meat','肉'],['fish','鱼'],['veggie','菜'],['fruit','果'],['egg','蛋'],['sweetener','甜味剂'],['dairy','乳制品'],['other','其他']];
function pageButtons(field,page,pages){
 if(pages<2)return '';
 return '<div class="page-nav"><button type="button" class="lab-button" '+field+'="'+(page-1)+'"'+(page===0?' disabled':'')+'>上一页</button>'+
  '<span>第 '+(page+1)+' / '+pages+' 页</span>'+
  '<button type="button" class="lab-button" '+field+'="'+(page+1)+'"'+(page+1===pages?' disabled':'')+'>下一页</button></div>';
}
function labIngredients(){
 const query=view.search.value.trim().toLowerCase(),tag=labState.ingredientTag;
 const list=knownCookIds.filter(id=>{
  const v=kitchenIngredients[id];
  if(query&&!matches([id,v.name,v.en,...displayTags(v.tags)],query))return false;
  if(!tag)return true;
  return tag==='other'?labTagChoices.slice(1,-1).every(([key])=>!v.tags[key]):Boolean(v.tags[tag]);
 });
 const pageCount=Math.max(1,Math.ceil(list.length/PAGE_SIZE));
 labState.ingredientPage=Math.min(labState.ingredientPage,pageCount-1);
 const items=list.slice(labState.ingredientPage*PAGE_SIZE,(labState.ingredientPage+1)*PAGE_SIZE);
 return '<div class="lab-box"><h2>食材篮</h2><div class="pantry-toolbar">'+labTagChoices.map(([key,label])=>
  '<button type="button" class="chip" data-lab-tag="'+key+'" aria-pressed="'+(tag===key)+'">'+label+'</button>'
 ).join('')+'<span class="ingredient-count">'+list.length+' 种</span></div>'+
 '<p class="hint">'+(labState.mode==='cook'?'点击放入锅中，同一种食材可放多份。':'点击选择手头已有的食材类型。')+'</p>'+
 (items.length?'<div class="ingredients-table">'+items.map(id=>{
  const v=kitchenIngredients[id], selected=labState.pantry.includes(id);
  return '<button type="button" class="pantry-tile" data-lab-ingredient="'+id+'"'+(labState.mode==='pantry'?' aria-pressed="'+selected+'"':'')+'>'+
   ingredientArt(id)+'<span class="ingredient-names"><strong>'+escapeHTML(v.name)+'</strong><span class="ingredient-tags">'+escapeHTML(displayTags(v.tags).join(' · '))+'</span></span></button>';
 }).join('')+'</div>':'<p class="empty">没有符合筛选的食材。</p>')+
 pageButtons('data-lab-page',labState.ingredientPage,pageCount)+'</div>';
}
function labCooking(){
 const slots=Array.from({length:4},(_,i)=>{
  const id=labState.slots[i];
  if(!id)return '<div class="ingredient" aria-label="第 '+(i+1)+' 格为空"><span class="empty-slot" aria-hidden="true">+</span><span>第 '+(i+1)+' 格</span></div>';
  return '<button type="button" class="ingredient" data-remove="'+i+'" title="移除'+escapeHTML(nameOf(id))+'">'+ingredientArt(id)+
   '<span>'+escapeHTML(nameOf(id))+'</span></button>';
 });
 const tags=displayTags(kitchen.totals(labState.slots).tags);
 const candidates=kitchen.cook(labState.slots,labState.station);
 const weight=candidates.reduce((sum,r)=>sum+r.weight,0);
 const percent=new Intl.NumberFormat('zh-CN',{style:'percent',maximumFractionDigits:1});
 return '<div class="kitchen-title-row"><h3>四格试锅</h3><button type="button" data-lab-clear class="lab-button"'+(labState.slots.length?'':' disabled')+'>清空</button></div>'+
  '<div class="ingr-grid lab-slots">'+slots.join('')+'</div>'+
  (tags.length?'<div class="tag-totals" aria-label="食材属性合计">'+tags.map(t=>'<span>'+escapeHTML(t)+'</span>').join('')+'</div>':'')+
  '<div class="lab-log" aria-live="polite">'+(candidates.length?
    '<p class="lab-status">'+(candidates.length===1?'成菜结果':'优先级并列，游戏会按下列概率择一')+'</p>'+
    '<div class="lab-results">'+candidates.map(r=>'<button type="button" class="lab-result" data-lab-dish="'+r.id+'">'+
     kitchenArt(r.id)+'<span><strong>'+escapeHTML(r.name)+'</strong><small>优先级 '+r.priority+' · '+kitchen.estimateSeconds(r,labState.station)+
      ' 秒'+(candidates.length>1?' · '+percent.format(r.weight/weight):'')+'</small></span></button>').join('')+'</div>':
     '<p class="lab-status">再放入 '+(4-labState.slots.length)+' 份食材即可查看成菜结果。</p>')+'</div>';
}
function labPantry(){
 const target=recipeById.get(labState.target);
 const choices=kitchenCatalog.pot.map(r=>option(r.id,r.name,r.id===labState.target?r.id:'')).join('');
 const bag=labState.pantry.map(id=>'<button type="button" data-pantry-remove="'+id+'" title="移除'+escapeHTML(nameOf(id))+'">'+escapeHTML(nameOf(id))+' ×</button>').join('');
 const result=labState.result;
 const hitRows=result?.found.map((hit,i)=>{
  const recipeNames=hit.outcomes.map(id=>recipeById.get(id).name);
  return '<div class="pantry-hit"><div><strong>'+escapeHTML(recipeNames.join(' / '))+'</strong><p>'+escapeHTML(summarizeIds(hit.ids))+'</p></div>'+
    '<button type="button" class="lab-button" data-pantry-cook="'+i+'">放进锅里</button></div>';
 });
 const results=result?
  '<p class="lab-status" role="status">'+(result.total?'匹配 '+result.total+' 组四格配方':'当前选择没有匹配的四格配方')+'</p>'+
  (!labState.target&&result.matched.length?'<div class="related" aria-label="可做的料理">'+result.matched.map(([id,count])=>'<button type="button" data-pantry-target="'+id+'">'+escapeHTML(recipeById.get(id).name)+' · '+count+' 组</button>').join('')+'</div>':'')+
  (hitRows.length?'<div class="lab-results">'+hitRows.slice(0,8).join('')+'</div>':'')+
  (hitRows.length>8?'<details class="kitchen-more"><summary>展开另外 '+(hitRows.length-8)+' 组</summary><div class="lab-results">'+hitRows.slice(8).join('')+'</div></details>':'')+
  (result.total>hitRows.length?'<p class="hint">已列出前 '+hitRows.length+' 组，可指定一道菜缩小范围。</p>':''):'';
 return '<h3>按库存找配方</h3><p class="hint">最多选择 '+MAX_PANTRY+' 类食材。每类可以重复放入，网页会穷举这批食材能搭出的四格组合。</p>'+
 '<label class="lab-target">想做哪道菜<select id="lab-target">'+option('','查能做的菜',labState.target)+choices+'</select></label>'+
 (target?.portable&&labState.station!=='portable'?'<p class="lab-notice">这道菜需要便携烹饪锅。</p>':'')+
 '<p class="lab-status">已选 '+labState.pantry.length+' / '+MAX_PANTRY+' 类</p><div class="related" aria-label="已选食材">'+bag+'</div>'+
 '<div class="page-actions"><button type="button" class="lab-button primary" data-find-recipes'+(labState.pantry.length?'':' disabled')+'>查配方</button>'+
 '<button type="button" class="lab-button" data-lab-clear'+(labState.pantry.length?'':' disabled')+'>清空食材</button></div>'+results;
}
function renderLab(focus){
 const select=Object.entries(stationNames).map(([id,label])=>option(id,label,labState.station)).join('');
 view.lab.innerHTML='<div class="lab-layout"><section class="lab-box"><h2>备料台</h2><div class="lab-controls">'+
 '<div class="chips cook-mode" aria-label="试锅方式"><button type="button" class="chip" data-lab-mode="cook" aria-pressed="'+(labState.mode==='cook')+'">四格试锅</button>'+
 '<button type="button" class="chip" data-lab-mode="pantry" aria-pressed="'+(labState.mode==='pantry')+'">按库存找</button></div>'+
 '<label class="lab-station">选择锅具<select id="lab-station">'+select+'</select></label></div>'+
 (labState.mode==='cook'?labCooking():labPantry())+'<p class="lab-notice" role="status">'+escapeHTML(labState.notice)+'</p></section>'+labIngredients()+'</div>';
 if(focus)view.lab.querySelector(focus)?.focus({preventScroll:true});
}
function showLab({mode='cook',station='normal',ids=[],target=''}={}){
 labState.mode=mode;labState.station=station;labState.ingredientTag='';labState.ingredientPage=0;
 labState.result=null;labState.notice='';labState.target=target;
 if(mode==='cook')labState.slots=[...ids];
 else labState.pantry=[...new Set(ids)];
 openTab('lab');
 view.lab.scrollIntoView({block:'start'});
 view.lab.focus({preventScroll:true});
}
function findLabRecipes(){
 labState.notice='';
 labState.result=kitchen.findInPantry(labState.pantry,labState.station,labState.target);
}
function changeLab(event){
 const target=event.target;
 if(target.id==='lab-station')labState.station=target.value;
 else if(target.id==='lab-target')labState.target=target.value;
 else return;
 labState.result=null;
 labState.notice='';
 renderLab('#'+target.id);
}
function clickLab(event){
 const button=event.target.closest('button');
 if(!button)return;
 const d=button.dataset;
 labState.notice='';
 let focus='';
 if(d.labDish){openTab('recipes',d.labDish);return;}
 if(d.labMode){labState.mode=d.labMode;focus='[data-lab-mode="'+d.labMode+'"]';}
 if(d.labTag!==undefined){labState.ingredientTag=d.labTag;labState.ingredientPage=0;focus='[data-lab-tag="'+d.labTag+'"]';}
 if(d.labPage!==undefined){labState.ingredientPage=Number(d.labPage);focus='[data-lab-ingredient]';}
 if(d.labIngredient){
  const id=d.labIngredient;
  if(labState.mode==='cook'){
   if(labState.slots.length===4)labState.notice='四格已满。点击锅里的一份食材可移除它。';
   else labState.slots.push(id);
  }else{
   const selected=labState.pantry.includes(id);
   if(selected)labState.pantry=labState.pantry.filter(x=>x!==id);
   else if(labState.pantry.length<MAX_PANTRY)labState.pantry.push(id);
   else labState.notice='已达到 '+MAX_PANTRY+' 类食材上限。先移除一种再添加。';
   labState.result=null;
  }
  focus='[data-lab-ingredient="'+id+'"]';
 }
 if(d.remove!==undefined){labState.slots.splice(Number(d.remove),1);focus='[data-lab-clear]:not(:disabled), [data-lab-ingredient]';}
 if(d.pantryRemove){labState.pantry=labState.pantry.filter(id=>id!==d.pantryRemove);labState.result=null;focus='[data-pantry-remove], #lab-target';}
 if(d.labClear!==undefined){
  if(labState.mode==='cook')labState.slots=[];
  else {labState.pantry=[];labState.result=null;}
  focus='[data-lab-ingredient]';
 }
 if(d.findRecipes!==undefined){findLabRecipes();focus='[data-find-recipes]';}
 if(d.pantryTarget){labState.target=d.pantryTarget;findLabRecipes();focus='#lab-target';}
 if(d.pantryCook!==undefined){labState.slots=labState.result.found[Number(d.pantryCook)].ids;labState.mode='cook';focus='[data-lab-mode="cook"]';}
 renderLab(focus);
}
view.lab.addEventListener('change',changeLab);
view.lab.addEventListener('click',clickLab);

writeCredits();
render();
