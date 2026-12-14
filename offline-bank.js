// 單字怪獸 LinguaMon：沒有 Claude API（或連不上）時的固定練習模板
// 全部依「單字難度」分三級：basic 基礎（A1、A2）／mid 中級（B1、B2、多益）／adv 進階（C1、C2、雅思、托福、GRE）
// words：三級 × 20 區 × 各 25 字，由淺到深排列；第 n 站固定用第 n 組 5 個字
//   [單字, 詞性, 音標, 中文, 例句, 例句翻譯, 稀有度 1-3]
// compound：複合字工坊，三級各 25 個 [..., 'tooth+brush', '牙齒+刷子']
// grammar：文法道館 12 個主題，每題 [題目, 選項, 正解索引, 解說, ('adv' = 進階題)]
//   基礎只出一般題、中級兩種混合、進階先出進階題
const OFFLINE_BANK = {
    words: {
        basic: {
        daily: [
            ["bed","noun","/bɛd/","床","I go to bed at ten every night.","我每天晚上十點上床睡覺。",1],
            ["door","noun","/dɔr/","門","Please close the door.","請把門關上。",1],
            ["chair","noun","/tʃɛr/","椅子","Sit on this chair, please.","請坐這張椅子。",1],
            ["clock","noun","/klɑk/","時鐘","The clock on the wall is slow.","牆上的時鐘慢了。",1],
            ["key","noun","/ki/","鑰匙","I can't find my key.","我找不到我的鑰匙。",1],
            ["lamp","noun","/læmp/","檯燈","Turn on the lamp, please.","請把檯燈打開。",1],
            ["sofa","noun","/ˈsoʊfə/","沙發","The cat is sleeping on the sofa.","貓正在沙發上睡覺。",1],
            ["shower","noun","/ˈʃaʊər/","淋浴","I take a shower every night.","我每天晚上都會沖澡。",1],
            ["sleep","verb","/slip/","睡覺","I sleep eight hours a night.","我每晚睡八個小時。",1],
            ["wash","verb","/wɑʃ/","洗","Wash your hands before dinner.","晚餐前要洗手。",1],
            ["alarm","noun","/əˈlɑrm/","鬧鐘","I set my alarm for six thirty every morning.","我每天早上都把鬧鐘設在六點半。",1],
            ["laundry","noun","/ˈlɔndri/","待洗衣物","I need to do the laundry this weekend.","我這個週末需要洗衣服。",1],
            ["neighbor","noun","/ˈneɪbər/","鄰居","Our neighbor helped us carry the boxes upstairs.","我們的鄰居幫我們把箱子搬上樓。",1],
            ["towel","noun","/ˈtaʊəl/","毛巾","Can you pass me a clean towel?","你可以遞給我一條乾淨的毛巾嗎？",1],
            ["wallet","noun","/ˈwɑlɪt/","皮夾","I left my wallet on the kitchen table.","我把皮夾留在廚房的桌上了。",1],
            ["blanket","noun","/ˈblæŋkɪt/","毯子","It's cold tonight, so I'll use a thick blanket.","今晚很冷，所以我會蓋厚毯子。",1],
            ["garbage","noun","/ˈɡɑrbɪdʒ/","垃圾","Please take out the garbage before the truck comes.","請在垃圾車來之前把垃圾拿出去。",1],
            ["umbrella","noun","/ʌmˈbrɛlə/","雨傘","Don't forget your umbrella; it might rain later.","別忘了帶雨傘，晚點可能會下雨。",1],
            ["mirror","noun","/ˈmɪrər/","鏡子","She checked her hair in the mirror before leaving.","她出門前照鏡子檢查頭髮。",1],
            ["borrow","verb","/ˈbɑroʊ/","借用","Can I borrow your phone charger for a minute?","我可以借一下你的手機充電器嗎？",1],
            ["soap","noun","/soʊp/","肥皂","Use soap to clean your hands.","用肥皂把手洗乾淨。",1],
            ["comb","noun","/koʊm/","梳子","She keeps a pink comb in her bag.","她的包包裡放著一把粉紅色的梳子。",1],
            ["bucket","noun","/ˈbʌkɪt/","水桶","Fill the bucket with water.","把水桶裝滿水。",1],
            ["kettle","noun","/ˈkɛtəl/","熱水壺","Put the kettle on for some tea.","把熱水壺拿去燒水泡茶吧。",1],
            ["fold","verb","/foʊld/","摺疊","Please fold your clothes.","請把你的衣服摺好。",1],
        ],
        food: [
            ["apple","noun","/ˈæpəl/","蘋果","I eat an apple every day.","我每天吃一顆蘋果。",1],
            ["bread","noun","/brɛd/","麵包","We have bread for breakfast.","我們早餐吃麵包。",1],
            ["egg","noun","/ɛɡ/","蛋","Can I have an egg, please?","可以給我一顆蛋嗎？",1],
            ["rice","noun","/raɪs/","米飯","I want a bowl of rice.","我想要一碗白飯。",1],
            ["milk","noun","/mɪlk/","牛奶","The children drink milk every morning.","孩子們每天早上喝牛奶。",1],
            ["juice","noun","/dʒus/","果汁","Would you like some orange juice?","你想喝點柳橙汁嗎？",1],
            ["chicken","noun","/ˈtʃɪkɪn/","雞肉","We are having chicken for dinner.","我們晚餐吃雞肉。",1],
            ["cake","noun","/keɪk/","蛋糕","Mom made a cake for my birthday.","媽媽為我的生日做了一個蛋糕。",1],
            ["soup","noun","/sup/","湯","This soup is very hot.","這碗湯很燙。",1],
            ["hungry","adjective","/ˈhʌŋɡri/","餓的","I am hungry. Let's eat.","我餓了，我們去吃東西吧。",1],
            ["menu","noun","/ˈmɛnju/","菜單","Could we see the menu, please?","可以給我們看一下菜單嗎？",1],
            ["dessert","noun","/dɪˈzɝt/","甜點","Let's save some room for dessert.","我們留點胃吃甜點吧。",1],
            ["spicy","adjective","/ˈspaɪsi/","辣的","This soup is too spicy for me.","這碗湯對我來說太辣了。",1],
            ["noodle","noun","/ˈnudəl/","麵條","This noodle shop is famous for its beef soup.","這家麵店以牛肉湯聞名。",1],
            ["recipe","noun","/ˈrɛsəpi/","食譜","My grandmother gave me her recipe for dumplings.","我奶奶把她包水餃的食譜給了我。",1],
            ["bitter","adjective","/ˈbɪtər/","苦的","This tea tastes a little bitter.","這杯茶喝起來有點苦。",1],
            ["snack","noun","/snæk/","零食","I usually have a small snack in the afternoon.","我通常下午會吃一點零食。",1],
            ["fridge","noun","/frɪdʒ/","冰箱","Put the milk back in the fridge.","把牛奶放回冰箱。",1],
            ["boil","verb","/bɔɪl/","煮沸","Boil the water before you add the pasta.","加義大利麵之前先把水煮沸。",1],
            ["waiter","noun","/ˈweɪtər/","服務生","The waiter brought us some extra napkins.","服務生多拿了一些餐巾紙給我們。",1],
            ["knife","noun","/naɪf/","刀子","Be careful with that knife.","用那把刀子要小心。",1],
            ["sauce","noun","/sɔs/","醬汁","Do you want some sauce on your noodles?","你的麵要加點醬汁嗎？",1],
            ["fry","verb","/fraɪ/","油炸；煎","My mom likes to fry eggs in the morning.","我媽媽喜歡在早上煎蛋。",1],
            ["delicious","adjective","/dɪˈlɪʃəs/","美味的","This beef noodle soup is delicious.","這碗牛肉麵很好吃。",1],
            ["bowl","noun","/boʊl/","碗","Put the salad in a big bowl.","把沙拉放進一個大碗裡。",1],
        ],
        travel: [
            ["map","noun","/mæp/","地圖","Let's look at the map.","我們來看一下地圖。",1],
            ["hotel","noun","/hoʊˈtɛl/","飯店","Our hotel is near the station.","我們的飯店在車站附近。",1],
            ["bus","noun","/bʌs/","公車","I go to school by bus.","我搭公車上學。",1],
            ["beach","noun","/bitʃ/","海灘","We played on the beach all day.","我們在海灘上玩了一整天。",1],
            ["trip","noun","/trɪp/","旅行","We had a great trip to Hualien.","我們的花蓮之旅很棒。",1],
            ["train","noun","/treɪn/","火車","The train leaves at nine.","火車九點開。",1],
            ["road","noun","/roʊd/","道路","Look both ways before you cross the road.","過馬路前要先看左右兩邊。",1],
            ["holiday","noun","/ˈhɑlədeɪ/","假期","Where will you go this holiday?","這個假期你要去哪裡？",1],
            ["city","noun","/ˈsɪti/","城市","Taipei is a big city.","台北是一座大城市。",1],
            ["visit","verb","/ˈvɪzɪt/","拜訪；參觀","I visit my grandma every Sunday.","我每個星期天都去看奶奶。",1],
            ["passport","noun","/ˈpæsˌpɔrt/","護照","Don't forget to bring your passport.","別忘了帶護照。",1],
            ["luggage","noun","/ˈlʌɡɪdʒ/","行李","My luggage is too heavy to carry upstairs.","我的行李太重，搬不上樓。",1],
            ["ticket","noun","/ˈtɪkɪt/","票券","I bought a train ticket to Tainan.","我買了一張去台南的火車票。",1],
            ["tourist","noun","/ˈtʊrɪst/","觀光客","Every tourist wants a photo in front of the temple.","每位觀光客都想在廟前拍照。",1],
            ["journey","noun","/ˈdʒɝni/","旅程","The journey from Taipei to Hualien takes about two hours.","從台北到花蓮的旅程大約要兩小時。",1],
            ["abroad","adverb","/əˈbrɔd/","到國外","She has never traveled abroad before.","她以前從沒出國旅行過。",1],
            ["souvenir","noun","/ˌsuvəˈnɪr/","紀念品","I bought a small souvenir for my sister.","我買了一個小紀念品給我妹妹。",1],
            ["platform","noun","/ˈplætˌfɔrm/","月台","The train to Kaohsiung leaves from platform three.","往高雄的火車從第三月台出發。",1],
            ["delay","noun","/dɪˈleɪ/","延誤","There is a two-hour delay because of the storm.","因為暴風雨，延誤了兩個小時。",1],
            ["backpack","noun","/ˈbækˌpæk/","背包","I packed snacks and water in my backpack.","我在背包裡裝了零食和水。",1],
            ["guide","noun","/ɡaɪd/","導遊","Our guide speaks good English.","我們的導遊英文說得很好。",1],
            ["tent","noun","/tɛnt/","帳篷","We slept in a tent by the lake.","我們在湖邊的帳篷裡睡覺。",1],
            ["suitcase","noun","/ˈsutkeɪs/","行李箱","My suitcase is too heavy.","我的行李箱太重了。",1],
            ["arrive","verb","/əˈraɪv/","抵達","We will arrive in Tainan at noon.","我們會在中午抵達台南。",1],
            ["bridge","noun","/brɪdʒ/","橋","We walked across the old bridge.","我們走過那座老橋。",1],
        ],
        shop: [
            ["buy","verb","/baɪ/","買","I want to buy a new pen.","我想買一支新的筆。",1],
            ["bag","noun","/bæɡ/","袋子；包包","Do you need a bag?","你需要袋子嗎？",1],
            ["market","noun","/ˈmɑrkɪt/","市場","My mom goes to the market every morning.","我媽媽每天早上去市場。",1],
            ["expensive","adjective","/ɪkˈspɛnsɪv/","昂貴的","This watch is too expensive.","這支手錶太貴了。",1],
            ["dollar","noun","/ˈdɑlər/","元","This pencil costs one dollar.","這支鉛筆要一塊錢。",1],
            ["sell","verb","/sɛl/","賣","They sell fresh fruit here.","他們這裡賣新鮮水果。",1],
            ["gift","noun","/ɡɪft/","禮物","This gift is for you.","這份禮物是給你的。",1],
            ["shoe","noun","/ʃu/","鞋子","I lost one shoe at the park.","我在公園弄丟了一隻鞋子。",1],
            ["pay","verb","/peɪ/","付錢","Can I pay by card?","我可以刷卡付錢嗎？",1],
            ["toy","noun","/tɔɪ/","玩具","The boy wants a new toy car.","那個男孩想要一台新的玩具車。",1],
            ["cashier","noun","/kæˈʃɪr/","收銀員","Please pay the cashier at the front.","請到前面向收銀員付款。",1],
            ["discount","noun","/ˈdɪskaʊnt/","折扣","Students get a ten percent discount here.","學生在這裡可以打九折。",1],
            ["receipt","noun","/rɪˈsit/","收據","Can I have a receipt, please?","可以給我收據嗎？",1],
            ["coupon","noun","/ˈkupɑn/","折價券","Use this coupon to save fifty dollars.","用這張折價券可以省五十元。",1],
            ["aisle","noun","/aɪl/","貨架走道","You can find the rice in aisle five.","你可以在第五排走道找到米。",1],
            ["brand","noun","/brænd/","品牌","Which brand of shampoo do you use?","你用哪個牌子的洗髮精？",1],
            ["basket","noun","/ˈbæskɪt/","購物籃","Grab a basket at the entrance.","在入口拿一個購物籃。",1],
            ["afford","verb","/əˈfɔrd/","負擔得起","I can't afford a new phone right now.","我現在買不起新手機。",1],
            ["shelf","noun","/ʃɛlf/","貨架","The cereal is on the top shelf.","麥片在最上層的貨架上。",1],
            ["pricey","adjective","/ˈpraɪsi/","價格偏高的","That store is nice but a bit pricey.","那家店很不錯，但有點貴。",1],
            ["mall","noun","/mɔl/","購物中心","Let's go to the mall on Saturday.","我們星期六去購物中心吧。",1],
            ["cost","verb","/kɔst/","花費；價錢是","How much does this shirt cost?","這件襯衫多少錢？",1],
            ["sale","noun","/seɪl/","特價","These shoes are on sale today.","這些鞋子今天特價。",1],
            ["wrap","verb","/ræp/","包裝","Can you wrap this present for me?","你可以幫我把這份禮物包起來嗎？",1],
            ["bakery","noun","/ˈbeɪkəri/","麵包店","I buy bread at the bakery near my home.","我在家附近的麵包店買麵包。",1],
        ],
        school: [
            ["teacher","noun","/ˈtitʃər/","老師","Our teacher is very kind.","我們的老師人很好。",1],
            ["pen","noun","/pɛn/","筆","Can I borrow your pen?","我可以借你的筆嗎？",1],
            ["desk","noun","/dɛsk/","書桌","Put your books on your desk.","把你的書放在桌上。",1],
            ["read","verb","/rid/","閱讀","I like to read before bed.","我喜歡在睡前看書。",1],
            ["class","noun","/klæs/","課；班級","Our English class starts at eight.","我們的英文課八點開始。",1],
            ["student","noun","/ˈstudənt/","學生","She is a new student here.","她是這裡的新學生。",1],
            ["pencil","noun","/ˈpɛnsəl/","鉛筆","Please write your name with a pencil.","請用鉛筆寫上你的名字。",1],
            ["write","verb","/raɪt/","寫","Please write your answer on the board.","請把你的答案寫在黑板上。",1],
            ["test","noun","/tɛst/","考試","We have a math test tomorrow.","我們明天有數學考試。",1],
            ["library","noun","/ˈlaɪbrɛri/","圖書館","I study in the library after school.","我放學後在圖書館讀書。",1],
            ["classmate","noun","/ˈklæsˌmeɪt/","同學","My classmate lent me her notes.","我同學把她的筆記借給我。",1],
            ["eraser","noun","/ɪˈreɪsər/","橡皮擦","Can I use your eraser for a second?","我可以用一下你的橡皮擦嗎？",1],
            ["uniform","noun","/ˈjunəˌfɔrm/","制服","Students must wear a uniform on Mondays.","學生星期一必須穿制服。",1],
            ["textbook","noun","/ˈtɛkstˌbʊk/","課本","Please open your textbook to page twenty.","請把課本翻到第二十頁。",1],
            ["recess","noun","/ˈrisɛs/","下課時間","The kids play basketball during recess.","孩子們下課時間打籃球。",1],
            ["semester","noun","/səˈmɛstər/","學期","The new semester starts in September.","新學期九月開始。",1],
            ["quiz","noun","/kwɪz/","小考","We have a math quiz tomorrow.","我們明天有數學小考。",1],
            ["absent","adjective","/ˈæbsənt/","缺席的","Tom was absent from class today.","湯姆今天沒來上課。",1],
            ["principal","noun","/ˈprɪnsəpəl/","校長","The principal gave a speech at the ceremony.","校長在典禮上致詞。",1],
            ["dictionary","noun","/ˈdɪkʃəˌnɛri/","字典","Look up the word in your dictionary.","用你的字典查這個字。",1],
            ["subject","noun","/ˈsʌbdʒɪkt/","科目","What is your favorite subject?","你最喜歡的科目是什麼？",1],
            ["grade","noun","/ɡreɪd/","成績；年級","I got a good grade in English.","我的英文拿到好成績。",1],
            ["notebook","noun","/ˈnoʊtbʊk/","筆記本","Write the new words in your notebook.","把新單字寫在你的筆記本裡。",1],
            ["spell","verb","/spɛl/","拼字","How do you spell your name?","你的名字怎麼拼？",1],
            ["history","noun","/ˈhɪstəri/","歷史","We learn about Taiwan in history class.","我們在歷史課學習台灣的事。",1],
        ],
        work: [
            ["job","noun","/dʒɑb/","工作","My dad has a new job.","我爸爸有了一份新工作。",1],
            ["money","noun","/ˈmʌni/","錢","I save money every month.","我每個月都存錢。",1],
            ["busy","adjective","/ˈbɪzi/","忙碌的","I am very busy this week.","我這個星期非常忙。",1],
            ["farmer","noun","/ˈfɑrmər/","農夫","The farmer grows rice and vegetables.","那位農夫種稻米和蔬菜。",1],
            ["team","noun","/tim/","團隊","Our team works well together.","我們的團隊合作得很好。",1],
            ["boss","noun","/bɔs/","老闆","My boss is from Japan.","我的老闆來自日本。",1],
            ["nurse","noun","/nɜrs/","護理師","My sister is a nurse at a big hospital.","我姊姊是一家大醫院的護理師。",1],
            ["call","verb","/kɔl/","打電話","Please call me after work.","下班後請打電話給我。",1],
            ["paper","noun","/ˈpeɪpər/","紙","I need some paper to write on.","我需要一些紙來寫字。",1],
            ["late","adjective","/leɪt/","遲到的","Don't be late for work.","上班不要遲到。",1],
            ["salary","noun","/ˈsæləri/","薪水","Her salary is paid at the end of each month.","她的薪水在每個月月底發放。",1],
            ["meeting","noun","/ˈmitɪŋ/","會議","We have a meeting with the team at ten.","我們十點要和團隊開會。",1],
            ["office","noun","/ˈɔfɪs/","辦公室","My office is on the fifth floor.","我的辦公室在五樓。",1],
            ["manager","noun","/ˈmænɪdʒɚ/","經理","The manager approved my vacation request.","經理批准了我的休假申請。",1],
            ["employee","noun","/ɪmˈplɔɪi/","員工","The company gave every employee a holiday bonus.","公司發給每位員工一筆節日獎金。",1],
            ["schedule","noun","/ˈskɛdʒul/","行程表","Let me check my schedule for next week.","讓我看一下我下週的行程。",1],
            ["interview","noun","/ˈɪntɚˌvju/","面試","I have a job interview tomorrow morning.","我明天早上有一場工作面試。",1],
            ["contract","noun","/ˈkɑntrækt/","合約","Please read the contract before you sign it.","簽名之前請先讀過合約。",1],
            ["colleague","noun","/ˈkɑliɡ/","同事","My colleague helped me finish the slides.","我的同事幫我完成了簡報。",1],
            ["career","noun","/kəˈrɪr/","職業生涯","She started her career as a sales assistant.","她以業務助理的身分開始她的職業生涯。",1],
            ["company","noun","/ˈkʌmpəni/","公司","She works for a small company.","她在一家小公司上班。",1],
            ["factory","noun","/ˈfæktəri/","工廠","This factory makes bikes.","這家工廠生產腳踏車。",1],
            ["project","noun","/ˈprɑdʒɛkt/","專案；計畫","We finished the project on time.","我們準時完成了這個專案。",1],
            ["report","noun","/rɪˈpɔrt/","報告","I have to write a report today.","我今天必須寫一份報告。",1],
            ["engineer","noun","/ˌɛndʒɪˈnɪr/","工程師","My uncle is an engineer.","我叔叔是一位工程師。",1],
        ],
        health: [
            ["head","noun","/hɛd/","頭","My head feels hot.","我的頭感覺很燙。",1],
            ["eye","noun","/aɪ/","眼睛","Something is in my eye.","有東西跑進我的眼睛裡。",1],
            ["sick","adjective","/sɪk/","生病的","I am sick, so I will stay home.","我生病了，所以我會待在家。",1],
            ["leg","noun","/lɛɡ/","腿","He broke his leg last year.","他去年摔斷了腿。",1],
            ["hospital","noun","/ˈhɑspɪtəl/","醫院","Grandpa is in the hospital.","爺爺正在住院。",1],
            ["hand","noun","/hænd/","手","Raise your hand if you know the answer.","知道答案的話就舉手。",1],
            ["ear","noun","/ɪr/","耳朵","My left ear hurts a little.","我的左耳有點痛。",1],
            ["tooth","noun","/tuθ/","牙齒","My little brother lost a tooth today.","我弟弟今天掉了一顆牙。",1],
            ["tired","adjective","/taɪərd/","疲累的","I am tired after a long day.","忙了一整天後我很累。",1],
            ["hurt","verb","/hɜrt/","痛；受傷","Does your arm hurt?","你的手臂會痛嗎？",1],
            ["fever","noun","/ˈfivɚ/","發燒","The child has a high fever tonight.","這孩子今晚發高燒。",1],
            ["cough","noun","/kɔf/","咳嗽","Drink warm water to ease your cough.","喝溫水可以舒緩你的咳嗽。",1],
            ["headache","noun","/ˈhɛdˌeɪk/","頭痛","Too much screen time gives me a headache.","看太久螢幕會讓我頭痛。",1],
            ["medicine","noun","/ˈmɛdəsən/","藥","Take this medicine twice a day after meals.","這個藥一天吃兩次，飯後服用。",1],
            ["dentist","noun","/ˈdɛntɪst/","牙醫","I visit the dentist every six months.","我每六個月去看一次牙醫。",1],
            ["injury","noun","/ˈɪndʒəri/","受傷","He missed the game because of a knee injury.","他因為膝蓋受傷而錯過比賽。",1],
            ["muscle","noun","/ˈmʌsəl/","肌肉","Swimming builds muscle without hurting your joints.","游泳能鍛鍊肌肉，又不會傷到關節。",1],
            ["stomach","noun","/ˈstʌmək/","胃","My stomach hurts after spicy food.","吃了辣的東西後我胃痛。",1],
            ["vitamin","noun","/ˈvaɪtəmɪn/","維他命","Oranges are full of vitamin C.","柳橙富含維他命C。",1],
            ["pharmacy","noun","/ˈfɑrməsi/","藥局","You can buy cold medicine at the pharmacy.","你可以在藥局買感冒藥。",1],
            ["knee","noun","/ni/","膝蓋","I hit my knee on the table.","我的膝蓋撞到桌子。",1],
            ["blood","noun","/blʌd/","血","There is blood on his finger.","他的手指上有血。",1],
            ["pain","noun","/peɪn/","疼痛","I have a pain in my back.","我的背在痛。",1],
            ["healthy","adjective","/ˈhɛlθi/","健康的","Eat vegetables to stay healthy.","多吃蔬菜來保持健康。",1],
            ["sneeze","verb","/sniz/","打噴嚏","Cats make me sneeze.","貓會讓我一直打噴嚏。",1],
        ],
        tech: [
            ["computer","noun","/kəmˈpjutər/","電腦","I use the computer to do my homework.","我用電腦寫作業。",1],
            ["email","noun","/ˈimeɪl/","電子郵件","I got an email from my teacher.","我收到老師寄來的電子郵件。",1],
            ["camera","noun","/ˈkæmərə/","相機","This camera takes great pictures.","這台相機拍的照片很漂亮。",1],
            ["radio","noun","/ˈreɪdioʊ/","收音機","My grandpa listens to the radio every day.","我爺爺每天聽收音機。",1],
            ["robot","noun","/ˈroʊbɑt/","機器人","The robot can clean the floor.","這個機器人會打掃地板。",1],
            ["phone","noun","/foʊn/","手機；電話","My phone is on the table.","我的手機在桌上。",1],
            ["internet","noun","/ˈɪntərnɛt/","網路","The internet is very slow today.","今天的網路非常慢。",1],
            ["photo","noun","/ˈfoʊtoʊ/","照片","Can you take a photo of us?","你可以幫我們拍張照片嗎？",1],
            ["television","noun","/ˈtɛləvɪʒən/","電視","We watch television after dinner.","我們晚餐後看電視。",1],
            ["send","verb","/sɛnd/","傳送；寄","I will send you a message later.","我等一下會傳訊息給你。",1],
            ["password","noun","/ˈpæsˌwɝd/","密碼","Never share your password with anyone.","絕對不要把你的密碼告訴任何人。",1],
            ["download","verb","/ˈdaʊnˌloʊd/","下載","You can download the app for free.","你可以免費下載這個應用程式。",1],
            ["website","noun","/ˈwɛbˌsaɪt/","網站","Our school has a new website.","我們學校有一個新網站。",1],
            ["battery","noun","/ˈbætəri/","電池","My phone battery is almost dead.","我的手機電池快沒電了。",1],
            ["keyboard","noun","/ˈkiˌbɔrd/","鍵盤","I spilled coffee on my keyboard.","我把咖啡灑在鍵盤上了。",1],
            ["update","verb","/ʌpˈdeɪt/","更新","Remember to update your phone tonight.","記得今晚更新你的手機。",1],
            ["printer","noun","/ˈprɪntɚ/","印表機","The printer in our office is out of paper.","我們辦公室的印表機沒紙了。",1],
            ["charger","noun","/ˈtʃɑrdʒɚ/","充電器","Did you bring your laptop charger?","你有帶筆電的充電器嗎？",1],
            ["delete","verb","/dɪˈlit/","刪除","Please delete the old photos to save space.","請刪除舊照片以節省空間。",1],
            ["wireless","adjective","/ˈwaɪɚlɪs/","無線的","I bought a pair of wireless earphones.","我買了一副無線耳機。",1],
            ["screen","noun","/skrin/","螢幕","The screen on my phone is broken.","我的手機螢幕破了。",1],
            ["click","verb","/klɪk/","點擊","Click the blue button to start.","點擊藍色按鈕開始。",1],
            ["laptop","noun","/ˈlæptɑp/","筆記型電腦","I bring my laptop to school.","我帶筆電去學校。",1],
            ["print","verb","/prɪnt/","列印","Can you print this page for me?","你可以幫我印這一頁嗎？",1],
            ["save","verb","/seɪv/","儲存","Don't forget to save your file.","別忘了儲存你的檔案。",1],
        ],
        feel: [
            ["happy","adjective","/ˈhæpi/","快樂的","I am happy to see you.","我很高興見到你。",1],
            ["angry","adjective","/ˈæŋɡri/","生氣的","Dad was angry about the broken window.","爸爸對破掉的窗戶很生氣。",1],
            ["kind","adjective","/kaɪnd/","親切的","She is kind to everyone.","她對每個人都很親切。",1],
            ["smile","verb","/smaɪl/","微笑","Please smile for the photo.","拍照時請微笑。",1],
            ["funny","adjective","/ˈfʌni/","好笑的","My brother tells funny stories.","我哥哥會說好笑的故事。",1],
            ["sad","adjective","/sæd/","難過的","I feel sad when it rains.","下雨的時候我會覺得難過。",1],
            ["friendly","adjective","/ˈfrɛndli/","友善的","The people here are very friendly.","這裡的人很友善。",1],
            ["cry","verb","/kraɪ/","哭","Babies often cry when they are hungry.","嬰兒肚子餓時常常會哭。",1],
            ["love","verb","/lʌv/","愛","I love my family.","我愛我的家人。",1],
            ["quiet","adjective","/ˈkwaɪət/","安靜的","He is a quiet boy.","他是個安靜的男孩。",1],
            ["nervous","adjective","/ˈnɝvəs/","緊張的","I always feel nervous before a speech.","演講前我總是很緊張。",1],
            ["lonely","adjective","/ˈloʊnli/","寂寞的","She felt lonely after moving to a new city.","搬到新城市後她覺得很寂寞。",1],
            ["proud","adjective","/praʊd/","自豪的","My parents are proud of my grades.","我的父母以我的成績為榮。",1],
            ["bored","adjective","/bɔrd/","感到無聊的","The kids got bored during the long drive.","長途開車時孩子們覺得很無聊。",1],
            ["excited","adjective","/ɪkˈsaɪtɪd/","興奮的","We are excited about the trip to Japan.","我們對日本之旅感到很興奮。",1],
            ["shy","adjective","/ʃaɪ/","害羞的","He is too shy to talk to strangers.","他太害羞，不敢和陌生人說話。",1],
            ["curious","adjective","/ˈkjʊriəs/","好奇的","Cats are curious about everything.","貓對什麼都很好奇。",1],
            ["lazy","adjective","/ˈleɪzi/","懶惰的","I feel lazy on rainy Sundays.","下雨的星期天我總覺得很懶。",1],
            ["polite","adjective","/pəˈlaɪt/","有禮貌的","It is polite to say thank you.","說謝謝是有禮貌的表現。",1],
            ["worried","adjective","/ˈwɝid/","擔心的","Mom was worried when I came home late.","我很晚回家時，媽媽很擔心。",1],
            ["afraid","adjective","/əˈfreɪd/","害怕的","I am afraid of dogs.","我怕狗。",1],
            ["brave","adjective","/breɪv/","勇敢的","The brave girl saved the cat.","那個勇敢的女孩救了那隻貓。",1],
            ["calm","adjective","/kɑm/","冷靜的","Stay calm and listen to me.","保持冷靜，聽我說。",1],
            ["surprised","adjective","/sərˈpraɪzd/","驚訝的","I was surprised by the news.","這個消息讓我很驚訝。",1],
            ["rude","adjective","/rud/","沒禮貌的","It is rude to talk with food in your mouth.","嘴裡有食物時說話很沒禮貌。",1],
        ],
        nature: [
            ["tree","noun","/tri/","樹","There is a big tree in our school.","我們學校有一棵大樹。",1],
            ["river","noun","/ˈrɪvər/","河","The river is very clean.","這條河非常乾淨。",1],
            ["sun","noun","/sʌn/","太陽","The sun is very hot today.","今天的太陽很大。",1],
            ["bird","noun","/bɜrd/","鳥","A bird is singing in the tree.","一隻鳥在樹上唱歌。",1],
            ["snow","noun","/snoʊ/","雪","I want to see snow in Japan.","我想去日本看雪。",1],
            ["flower","noun","/ˈflaʊər/","花","This flower smells nice.","這朵花聞起來很香。",1],
            ["mountain","noun","/ˈmaʊntən/","山","We climbed a mountain last weekend.","我們上週末去爬山。",1],
            ["rain","noun","/reɪn/","雨","Take an umbrella. The rain is heavy.","帶把傘，雨下得很大。",1],
            ["animal","noun","/ˈænəməl/","動物","What is your favorite animal?","你最喜歡的動物是什麼？",1],
            ["sky","noun","/skaɪ/","天空","The sky is blue today.","今天的天空很藍。",1],
            ["forest","noun","/ˈfɔrɪst/","森林","We walked through the forest to the lake.","我們穿過森林走到湖邊。",1],
            ["desert","noun","/ˈdɛzɚt/","沙漠","It rarely rains in the desert.","沙漠裡很少下雨。",1],
            ["island","noun","/ˈaɪlənd/","島嶼","Taiwan is an island in East Asia.","台灣是東亞的一座島嶼。",1],
            ["valley","noun","/ˈvæli/","山谷","A river runs through the valley.","一條河流過山谷。",1],
            ["waterfall","noun","/ˈwɔtɚˌfɔl/","瀑布","We took photos in front of the waterfall.","我們在瀑布前拍照。",1],
            ["storm","noun","/stɔrm/","暴風雨","The storm knocked down many trees.","暴風雨吹倒了許多樹。",1],
            ["insect","noun","/ˈɪnsɛkt/","昆蟲","An ant is a small insect.","螞蟻是一種小昆蟲。",1],
            ["volcano","noun","/vɑlˈkeɪnoʊ/","火山","The volcano has not erupted for years.","這座火山已經多年沒有噴發。",1],
            ["earthquake","noun","/ˈɝθˌkweɪk/","地震","The earthquake shook our building last night.","昨晚的地震讓我們的大樓搖晃。",1],
            ["pond","noun","/pɑnd/","池塘","Frogs live in the pond behind our school.","青蛙住在我們學校後面的池塘裡。",1],
            ["leaf","noun","/lif/","葉子","A yellow leaf fell on my head.","一片黃色的葉子掉到我頭上。",1],
            ["rock","noun","/rɑk/","岩石","We sat on a big rock by the sea.","我們坐在海邊的一塊大石頭上。",1],
            ["moon","noun","/mun/","月亮","The moon is bright tonight.","今晚的月亮很亮。",1],
            ["wild","adjective","/waɪld/","野生的","Wild monkeys live in these mountains.","野生猴子住在這些山裡。",1],
            ["cloud","noun","/klaʊd/","雲","That cloud looks like a rabbit.","那朵雲看起來像一隻兔子。",1],
        ],
        home: [
            ["kitchen","noun","/ˈkɪtʃən/","廚房","Mom is cooking in the kitchen.","媽媽正在廚房煮飯。",1],
            ["house","noun","/haʊs/","房子","They live in a big house.","他們住在一棟大房子裡。",1],
            ["window","noun","/ˈwɪndoʊ/","窗戶","I can see the park from my window.","我從窗戶可以看到公園。",1],
            ["floor","noun","/flɔr/","地板","The kids are sitting on the floor.","孩子們坐在地板上。",1],
            ["table","noun","/ˈteɪbəl/","桌子","Put the cups on the table.","把杯子放在桌上。",1],
            ["toilet","noun","/ˈtɔɪlət/","馬桶；廁所","Where is the toilet?","廁所在哪裡？",1],
            ["wall","noun","/wɔl/","牆壁","There is a big clock on the wall.","牆上有一個大時鐘。",1],
            ["roof","noun","/ruf/","屋頂","A bird is sitting on our roof.","有一隻鳥停在我們的屋頂上。",1],
            ["garden","noun","/ˈɡɑrdən/","花園","We have a small garden behind the house.","我們家後面有一個小花園。",1],
            ["room","noun","/rum/","房間","This room is too small for two beds.","這個房間放兩張床太小了。",1],
            ["quilt","noun","/kwɪlt/","棉被","My grandma made this warm quilt by hand.","這條溫暖的棉被是我奶奶親手做的。",1],
            ["pillow","noun","/ˈpɪloʊ/","枕頭","This pillow is too soft for me.","這個枕頭對我來說太軟了。",1],
            ["drawer","noun","/drɔr/","抽屜","The spoons are in the top drawer.","湯匙在最上面的抽屜裡。",1],
            ["ceiling","noun","/ˈsilɪŋ/","天花板","There is a big fan on the ceiling.","天花板上有一台大電扇。",1],
            ["doorbell","noun","/ˈdɔrbɛl/","門鈴","Someone is ringing the doorbell.","有人在按門鈴。",1],
            ["curtain","noun","/ˈkɝtn/","窗簾","Please close the curtain before you sleep.","睡覺前請把窗簾拉上。",1],
            ["carpet","noun","/ˈkɑrpɪt/","地毯","The cat is sleeping on the carpet.","貓咪正睡在地毯上。",1],
            ["sink","noun","/sɪŋk/","水槽","Put the dirty dishes in the sink.","把髒碗盤放進水槽。",1],
            ["broom","noun","/brum/","掃把","Use the broom to sweep the floor.","用掃把把地板掃一掃。",1],
            ["balcony","noun","/ˈbælkəni/","陽台","We dry our clothes on the balcony.","我們在陽台晾衣服。",1],
            ["garage","noun","/ɡəˈrɑʒ/","車庫","Dad keeps his car in the garage.","爸爸把車停在車庫裡。",1],
            ["basement","noun","/ˈbeɪsmənt/","地下室","We keep old boxes in the basement.","我們把舊箱子放在地下室。",1],
            ["closet","noun","/ˈklɑzɪt/","衣櫥","My clothes are in the closet.","我的衣服在衣櫥裡。",1],
            ["fence","noun","/fɛns/","圍籬","Our dog jumped over the fence.","我們的狗跳過了圍籬。",1],
            ["upstairs","adverb","/ˌʌpˈstɛrz/","在樓上","My room is upstairs.","我的房間在樓上。",1],
        ],
        transit: [
            ["ride","verb","/raɪd/","搭乘；騎","We ride the subway to school.","我們搭捷運去上學。",1],
            ["street","noun","/strit/","街道","Look both ways before you cross the street.","過馬路前要先左右看。",1],
            ["bike","noun","/baɪk/","腳踏車","I ride my bike to the park.","我騎腳踏車去公園。",1],
            ["boat","noun","/boʊt/","小船","We went across the lake by boat.","我們搭小船渡過湖面。",1],
            ["fast","adjective","/fæst/","快的","The high-speed train is very fast.","高鐵非常快。",1],
            ["car","noun","/kɑr/","汽車","My uncle has a red car.","我叔叔有一輛紅色的汽車。",1],
            ["plane","noun","/pleɪn/","飛機","The plane is flying over the sea.","飛機正飛過海面。",1],
            ["drive","verb","/draɪv/","開車","Can you drive a car?","你會開車嗎？",1],
            ["wheel","noun","/wil/","輪子","The front wheel of my bike is broken.","我腳踏車的前輪壞了。",1],
            ["slow","adjective","/sloʊ/","慢的","This old bus is very slow.","這台老公車非常慢。",1],
            ["seatbelt","noun","/ˈsitbɛlt/","安全帶","Please fasten your seatbelt.","請繫好你的安全帶。",1],
            ["station","noun","/ˈsteɪʃən/","車站","Let's meet at the train station.","我們在火車站碰面吧。",1],
            ["driver","noun","/ˈdraɪvər/","司機","The bus driver said good morning to everyone.","公車司機跟大家說早安。",1],
            ["helmet","noun","/ˈhɛlmɪt/","安全帽","Always wear a helmet on a scooter.","騎機車一定要戴安全帽。",1],
            ["subway","noun","/ˈsʌbweɪ/","地鐵","The subway is the fastest way to get downtown.","搭地鐵是到市中心最快的方法。",1],
            ["airport","noun","/ˈɛrpɔrt/","機場","We arrived at the airport two hours early.","我們提早兩個小時到機場。",1],
            ["traffic","noun","/ˈtræfɪk/","交通","The traffic is terrible after work.","下班後的交通很糟糕。",1],
            ["taxi","noun","/ˈtæksi/","計程車","It's raining, so let's take a taxi.","在下雨，我們搭計程車吧。",1],
            ["highway","noun","/ˈhaɪweɪ/","高速公路","The highway is busy during the holidays.","連假期間高速公路很塞。",1],
            ["scooter","noun","/ˈskutər/","機車","My brother rides a scooter to school.","我哥哥騎機車上學。",1],
            ["truck","noun","/trʌk/","卡車","A big truck is parked outside.","外面停著一輛大卡車。",1],
            ["motorcycle","noun","/ˈmoʊtərˌsaɪkəl/","機車","My brother rides a motorcycle to work.","我哥哥騎機車去上班。",1],
            ["engine","noun","/ˈɛndʒɪn/","引擎","The car engine is making a strange noise.","汽車引擎發出奇怪的聲音。",1],
            ["seat","noun","/sit/","座位","Is this seat free?","這個座位有人坐嗎？",1],
            ["crash","verb","/kræʃ/","撞車","Slow down, or you will crash!","開慢一點，不然你會撞車！",1],
        ],
        fun: [
            ["movie","noun","/ˈmuvi/","電影","Let's watch a movie tonight.","我們今晚來看電影吧。",1],
            ["song","noun","/sɔŋ/","歌曲","This is my favorite song.","這是我最喜歡的歌。",1],
            ["dance","verb","/dæns/","跳舞","The kids love to dance to music.","孩子們喜歡隨著音樂跳舞。",1],
            ["show","noun","/ʃoʊ/","節目；表演","My favorite show is on at eight.","我最喜歡的節目八點播出。",1],
            ["star","noun","/stɑr/","明星","She is a big movie star.","她是一位大牌電影明星。",1],
            ["watch","verb","/wɑtʃ/","觀看","We watch cartoons on Sunday morning.","我們星期天早上看卡通。",1],
            ["story","noun","/ˈstɔri/","故事","The movie tells a sad story.","這部電影講了一個悲傷的故事。",1],
            ["laugh","verb","/læf/","笑","His jokes always make me laugh.","他的笑話總是讓我發笑。",1],
            ["band","noun","/bænd/","樂團","The band played my favorite song.","樂團演奏了我最喜歡的歌。",1],
            ["sing","verb","/sɪŋ/","唱歌","Can you sing this song?","你會唱這首歌嗎？",1],
            ["cartoon","noun","/kɑrˈtun/","卡通","My little sister loves this cartoon.","我妹妹很喜歡這部卡通。",1],
            ["actor","noun","/ˈæktər/","演員","He is my favorite actor.","他是我最喜歡的演員。",1],
            ["concert","noun","/ˈkɑnsərt/","演唱會","We went to a concert last night.","我們昨晚去聽了一場演唱會。",1],
            ["popcorn","noun","/ˈpɑpkɔrn/","爆米花","Let's get some popcorn before the film starts.","電影開始前我們去買點爆米花吧。",1],
            ["hobby","noun","/ˈhɑbi/","嗜好","Playing the guitar is my hobby.","彈吉他是我的嗜好。",1],
            ["comedy","noun","/ˈkɑmədi/","喜劇","This comedy made everyone laugh.","這部喜劇讓大家都笑了。",1],
            ["theater","noun","/ˈθiətər/","劇院","The theater was full on Friday night.","星期五晚上劇院客滿了。",1],
            ["singer","noun","/ˈsɪŋər/","歌手","She wants to be a singer one day.","她希望有一天能成為歌手。",1],
            ["hero","noun","/ˈhɪroʊ/","英雄","The hero saves the city at the end.","英雄在最後拯救了城市。",1],
            ["audience","noun","/ˈɔdiəns/","觀眾","The audience clapped loudly after the show.","表演結束後觀眾熱烈鼓掌。",1],
            ["fan","noun","/fæn/","粉絲","I am a big fan of this band.","我是這個樂團的忠實粉絲。",1],
            ["stage","noun","/steɪdʒ/","舞台","The singer walked onto the stage.","歌手走上了舞台。",1],
            ["cinema","noun","/ˈsɪnəmə/","電影院","Let's meet at the cinema at seven.","我們七點在電影院見吧。",1],
            ["ending","noun","/ˈɛndɪŋ/","結局","The movie has a happy ending.","這部電影有個快樂的結局。",1],
            ["romantic","adjective","/roʊˈmæntɪk/","浪漫的","My mom likes romantic movies.","我媽媽喜歡浪漫的電影。",1],
        ],
        fashion: [
            ["shirt","noun","/ʃɜrt/","襯衫","He is wearing a white shirt.","他穿著一件白襯衫。",1],
            ["dress","noun","/drɛs/","洋裝","She bought a blue dress for the party.","她買了一件藍色洋裝去參加派對。",1],
            ["hat","noun","/hæt/","帽子","Put on your hat. It's sunny.","戴上你的帽子，外面太陽很大。",1],
            ["tie","noun","/taɪ/","領帶","Dad wears a tie to parties.","爸爸參加派對時會打領帶。",1],
            ["wear","verb","/wɛr/","穿；戴","I wear glasses every day.","我每天都戴眼鏡。",1],
            ["coat","noun","/koʊt/","外套","It's cold, so wear a warm coat.","天氣很冷，穿件保暖的外套吧。",1],
            ["skirt","noun","/skɜrt/","裙子","Her skirt is very short.","她的裙子很短。",1],
            ["sock","noun","/sɑk/","襪子","I can only find one sock.","我只找得到一隻襪子。",1],
            ["pants","noun","/pænts/","長褲","These pants are too long for me.","這條長褲對我來說太長了。",1],
            ["pretty","adjective","/ˈprɪti/","漂亮的","That is a very pretty dress.","那是一件非常漂亮的洋裝。",1],
            ["jacket","noun","/ˈdʒækɪt/","夾克","Bring a jacket because it gets cold at night.","帶件夾克，因為晚上會變冷。",1],
            ["sweater","noun","/ˈswɛtər/","毛衣","My grandma knitted this sweater for me.","這件毛衣是我奶奶幫我織的。",1],
            ["jeans","noun","/dʒinz/","牛仔褲","These jeans are too long for me.","這條牛仔褲對我來說太長了。",1],
            ["scarf","noun","/skɑrf/","圍巾","She wore a red scarf in winter.","她冬天圍了一條紅色圍巾。",1],
            ["sneakers","noun","/ˈsnikərz/","運動鞋","These sneakers are great for running.","這雙運動鞋很適合跑步。",1],
            ["pocket","noun","/ˈpɑkɪt/","口袋","I put my phone in my pocket.","我把手機放進口袋。",1],
            ["belt","noun","/bɛlt/","皮帶","These pants are loose, so I need a belt.","這條褲子太鬆，所以我需要皮帶。",1],
            ["button","noun","/ˈbʌtn/","鈕扣","A button fell off my coat.","我外套上的一顆鈕扣掉了。",1],
            ["earring","noun","/ˈɪrɪŋ/","耳環","She lost an earring at the party.","她在派對上弄丟了一只耳環。",1],
            ["glove","noun","/ɡlʌv/","手套","I dropped a glove on the way home.","我在回家路上掉了一隻手套。",1],
            ["necklace","noun","/ˈnɛkləs/","項鍊","She wears a gold necklace.","她戴著一條金項鍊。",1],
            ["boot","noun","/but/","靴子","There is a hole in my left boot.","我的左腳靴子破了一個洞。",1],
            ["size","noun","/saɪz/","尺寸","Do you have this shirt in a bigger size?","這件襯衫有大一點的尺寸嗎？",1],
            ["cotton","noun","/ˈkɑtən/","棉","This T-shirt is made of cotton.","這件T恤是棉做的。",1],
            ["model","noun","/ˈmɑdəl/","模特兒","The model is walking down the runway.","模特兒正走在伸展台上。",1],
        ],
        art: [
            ["draw","verb","/drɔ/","畫（圖）","I like to draw animals.","我喜歡畫動物。",1],
            ["color","noun","/ˈkʌlər/","顏色","What is your favorite color?","你最喜歡什麼顏色？",1],
            ["piano","noun","/piˈænoʊ/","鋼琴","My sister plays the piano.","我姊姊會彈鋼琴。",1],
            ["beautiful","adjective","/ˈbjutəfəl/","美麗的","This painting is very beautiful.","這幅畫非常美。",1],
            ["art","noun","/ɑrt/","藝術","I love modern art.","我喜愛現代藝術。",1],
            ["paint","verb","/peɪnt/","畫（顏料）","She likes to paint flowers.","她喜歡畫花。",1],
            ["guitar","noun","/ɡɪˈtɑr/","吉他","He plays the guitar in a band.","他在樂團裡彈吉他。",1],
            ["shape","noun","/ʃeɪp/","形狀","A circle is a round shape.","圓形是一種圓的形狀。",1],
            ["famous","adjective","/ˈfeɪməs/","有名的","This is a famous song.","這是一首有名的歌。",1],
            ["castle","noun","/ˈkæsəl/","城堡","We visited an old castle.","我們參觀了一座古老的城堡。",1],
            ["painting","noun","/ˈpeɪntɪŋ/","畫作","This painting shows a quiet village.","這幅畫描繪一個寧靜的村莊。",1],
            ["museum","noun","/mjuˈziəm/","博物館","We visited the museum on Sunday.","我們星期天去參觀博物館。",1],
            ["artist","noun","/ˈɑrtɪst/","藝術家","The artist painted the wall by hand.","那位藝術家手繪了這面牆。",1],
            ["poem","noun","/ˈpoʊəm/","詩","She wrote a poem about the sea.","她寫了一首關於大海的詩。",1],
            ["statue","noun","/ˈstætʃu/","雕像","There is a bronze statue in the park.","公園裡有一座銅像。",1],
            ["festival","noun","/ˈfɛstəvəl/","節慶","The Lantern Festival is very colorful.","元宵節非常繽紛熱鬧。",1],
            ["dancer","noun","/ˈdænsər/","舞者","The dancer moved like a bird.","那位舞者的動作像鳥一樣輕盈。",1],
            ["tradition","noun","/trəˈdɪʃən/","傳統","Eating mooncakes is a family tradition.","吃月餅是我們家的傳統。",1],
            ["gallery","noun","/ˈɡæləri/","畫廊","The gallery shows works by young artists.","這間畫廊展出年輕藝術家的作品。",1],
            ["drum","noun","/drʌm/","鼓","He plays the drum in a band.","他在樂團裡打鼓。",1],
            ["brush","noun","/brʌʃ/","畫筆","Clean the brush after you paint.","畫完後要把畫筆洗乾淨。",1],
            ["culture","noun","/ˈkʌltʃər/","文化","I want to learn about Japanese culture.","我想認識日本文化。",1],
            ["palace","noun","/ˈpæləs/","宮殿","The king lived in a big palace.","國王住在一座大宮殿裡。",1],
            ["ancient","adjective","/ˈeɪnʃənt/","古代的","We saw ancient art in Greece.","我們在希臘看到了古代藝術。",1],
            ["violin","noun","/ˌvaɪəˈlɪn/","小提琴","She practices the violin every day.","她每天練習小提琴。",1],
        ],
        social: [
            ["video","noun","/ˈvɪdioʊ/","影片","I watched a funny video last night.","我昨晚看了一支好笑的影片。",1],
            ["chat","verb","/tʃæt/","聊天","I chat with my friends online.","我在網路上和朋友聊天。",1],
            ["friend","noun","/frɛnd/","朋友","She added me as a friend.","她把我加為好友。",1],
            ["text","verb","/tɛkst/","傳訊息","I will text you after dinner.","我晚餐後再傳訊息給你。",1],
            ["picture","noun","/ˈpɪktʃər/","照片；圖片","She put a new picture on her page.","她在她的頁面上放了一張新照片。",1],
            ["post","noun","/poʊst/","貼文","Her new post got many likes.","她的新貼文得到很多讚。",1],
            ["like","verb","/laɪk/","按讚","Please like my new video!","請幫我的新影片按讚！",1],
            ["news","noun","/nuz/","新聞；消息","I read the news on my phone every morning.","我每天早上用手機看新聞。",1],
            ["page","noun","/peɪdʒ/","網頁","Click on the next page.","點進下一頁。",1],
            ["join","verb","/dʒɔɪn/","加入","Do you want to join our chat group?","你想加入我們的聊天群組嗎？",1],
            ["username","noun","/ˈjuzɚˌneɪm/","使用者名稱","Type your username in the first box.","在第一個欄位輸入你的使用者名稱。",1],
            ["link","noun","/lɪŋk/","連結","Click the link to watch the video.","點這個連結就能看影片。",1],
            ["message","noun","/ˈmɛsɪdʒ/","訊息","I sent her a message last night.","我昨晚傳了一則訊息給她。",1],
            ["screenshot","noun","/ˈskrinˌʃɑt/","截圖","She sent me a screenshot of the chat.","她傳了一張聊天截圖給我。",1],
            ["online","adjective","/ˌɑnˈlaɪn/","線上的","She takes an online English class.","她在上線上英文課。",1],
            ["comment","noun","/ˈkɑmɛnt/","留言","He left a funny comment under my photo.","他在我的照片下面留了一則好笑的留言。",1],
            ["profile","noun","/ˈproʊfaɪl/","個人檔案","Please update your profile picture.","請更新你的個人檔案照片。",1],
            ["share","verb","/ʃɛr/","分享","I want to share this video with my friends.","我想把這部影片分享給朋友。",1],
            ["upload","verb","/ʌpˈloʊd/","上傳","It takes a minute to upload the file.","上傳這個檔案要花一分鐘。",1],
            ["follower","noun","/ˈfɑloʊɚ/","追蹤者","Every new follower makes him happy.","每多一位新追蹤者都讓他很開心。",1],
            ["blog","noun","/blɑɡ/","部落格","She writes a blog about her life.","她寫部落格記錄自己的生活。",1],
            ["reply","verb","/rɪˈplaɪ/","回覆","Please reply to my message soon.","請盡快回覆我的訊息。",1],
            ["search","verb","/sɜrtʃ/","搜尋","I search for songs on my phone.","我用手機搜尋歌曲。",1],
            ["group","noun","/ɡrup/","群組","Our class has a chat group.","我們班有一個聊天群組。",1],
            ["app","noun","/æp/","應用程式","This app is free to use.","這個應用程式可以免費使用。",1],
        ],
        game: [
            ["win","verb","/wɪn/","贏","I want to win this game.","我想贏得這場比賽。",1],
            ["play","verb","/pleɪ/","玩","Let's play a video game together.","我們一起玩電玩吧。",1],
            ["card","noun","/kɑrd/","卡牌","It's your turn to pick a card.","輪到你抽一張牌了。",1],
            ["easy","adjective","/ˈizi/","簡單的","The first level is easy.","第一關很簡單。",1],
            ["start","verb","/stɑrt/","開始","Press the button to start.","按下按鈕就開始。",1],
            ["lose","verb","/luz/","輸","Don't be sad if you lose.","如果輸了也別難過。",1],
            ["ball","noun","/bɔl/","球","Kick the ball to me!","把球踢給我！",1],
            ["point","noun","/pɔɪnt/","分數","You get one point for each coin.","每拿到一枚金幣就得一分。",1],
            ["hard","adjective","/hɑrd/","困難的","This game is too hard for me.","這款遊戲對我來說太難了。",1],
            ["jump","verb","/dʒʌmp/","跳","Press A to jump over the wall.","按A鍵跳過牆。",1],
            ["player","noun","/ˈpleɪɚ/","玩家","Each player starts with three lives.","每位玩家一開始都有三條命。",1],
            ["level","noun","/ˈlɛvəl/","關卡","I finally passed the last level.","我終於過了最後一關。",1],
            ["score","noun","/skɔr/","分數","Her score was the highest in the class.","她的分數是全班最高的。",1],
            ["winner","noun","/ˈwɪnɚ/","贏家","The winner gets a gold trophy.","贏家可以得到一座金獎盃。",1],
            ["controller","noun","/kənˈtroʊlɚ/","手把","My controller needs new batteries.","我的手把需要換新電池了。",1],
            ["character","noun","/ˈkærəktɚ/","角色","You can choose a character before you start.","開始之前你可以選一個角色。",1],
            ["reward","noun","/rɪˈwɔrd/","獎勵","You get a reward for every mission.","每完成一個任務都能拿到獎勵。",1],
            ["match","noun","/mætʃ/","比賽","We won the match in ten minutes.","我們十分鐘就贏了那場比賽。",1],
            ["enemy","noun","/ˈɛnəmi/","敵人","Watch out for the enemy behind the wall.","小心牆後面的敵人。",1],
            ["treasure","noun","/ˈtrɛʒɚ/","寶藏","The map shows where the treasure is hidden.","這張地圖標出寶藏藏在哪裡。",1],
            ["puzzle","noun","/ˈpʌzəl/","拼圖；謎題","Can you solve this puzzle?","你能解開這個謎題嗎？",1],
            ["chess","noun","/tʃɛs/","西洋棋","My grandpa taught me chess.","我爺爺教我下西洋棋。",1],
            ["coach","noun","/koʊtʃ/","教練","Our coach is very strict.","我們的教練非常嚴格。",1],
            ["prize","noun","/praɪz/","獎品","The winner gets a big prize.","贏家可以得到一份大獎。",1],
            ["beat","verb","/bit/","打敗","I finally beat the last boss!","我終於打敗最後的大魔王了！",1],
        ],
        money: [
            ["gold","noun","/ɡoʊld/","黃金","Gold is very expensive.","黃金非常貴。",1],
            ["bank","noun","/bæŋk/","銀行","The bank opens at nine.","銀行九點開門。",1],
            ["change","noun","/tʃeɪndʒ/","零錢","Here is your change.","這是找您的零錢。",1],
            ["rich","adjective","/rɪtʃ/","有錢的","He wants to be rich one day.","他希望有一天能變得有錢。",1],
            ["count","verb","/kaʊnt/","數（數）","Let's count the coins together.","我們一起來數硬幣吧。",1],
            ["million","noun","/ˈmɪljən/","百萬","He won a million dollars.","他贏了一百萬元。",1],
            ["value","noun","/ˈvælju/","價值","The value of this old coin is high.","這枚舊硬幣的價值很高。",1],
            ["poor","adjective","/pʊr/","貧窮的","The family was very poor.","那個家庭非常貧窮。",1],
            ["purse","noun","/pɜrs/","錢包","She keeps her money in a red purse.","她把錢放在一個紅色錢包裡。",1],
            ["free","adjective","/fri/","免費的","The museum is free on Sundays.","這間博物館星期天免費。",1],
            ["earn","verb","/ɝn/","賺錢","How much do you earn in a month?","你一個月賺多少錢？",1],
            ["cash","noun","/kæʃ/","現金","Do you want to pay in cash or by card?","你要付現金還是刷卡？",1],
            ["price","noun","/praɪs/","價格","The price of eggs went up again.","雞蛋的價格又漲了。",1],
            ["spend","verb","/spɛnd/","花費","I spend too much on snacks.","我在零食上花太多錢了。",1],
            ["cheap","adjective","/tʃip/","便宜的","These shoes were really cheap.","這雙鞋真的很便宜。",1],
            ["coin","noun","/kɔɪn/","硬幣","He found a coin under the sofa.","他在沙發底下找到一枚硬幣。",1],
            ["bill","noun","/bɪl/","帳單","Can we have the bill, please?","麻煩給我們帳單好嗎？",1],
            ["lend","verb","/lɛnd/","借出","Could you lend me fifty dollars?","你可以借我五十元嗎？",1],
            ["tax","noun","/tæks/","稅金","We pay tax on almost everything we buy.","我們買的東西幾乎都要繳稅。",1],
            ["deposit","noun","/dɪˈpɑzɪt/","存款","I made a deposit this morning.","我今天早上存了一筆錢。",1],
            ["cent","noun","/sɛnt/","分（錢）","I don't have a cent in my pocket.","我口袋裡一毛錢都沒有。",1],
            ["owe","verb","/oʊ/","欠（錢）","I owe my brother ten dollars.","我欠我哥哥十元。",1],
            ["credit","noun","/ˈkrɛdɪt/","信用；賒帳","Can I buy this on credit?","我可以用賒帳的方式買這個嗎？",1],
            ["total","noun","/ˈtoʊtəl/","總額","The total is fifty dollars.","總共是五十元。",1],
            ["waste","verb","/weɪst/","浪費","Don't waste your money on toys.","別把錢浪費在玩具上。",1],
        ],
        science: [
            ["water","noun","/ˈwɔtər/","水","Water boils at one hundred degrees.","水在一百度時會沸騰。",1],
            ["sound","noun","/saʊnd/","聲音","Sound travels through the air.","聲音透過空氣傳播。",1],
            ["idea","noun","/aɪˈdiə/","點子","That is a great idea!","那真是個好點子！",1],
            ["heavy","adjective","/ˈhɛvi/","重的","This rock is very heavy.","這塊石頭非常重。",1],
            ["ice","noun","/aɪs/","冰","Water turns into ice at zero degrees.","水在零度時會結成冰。",1],
            ["air","noun","/ɛr/","空氣","Plants need air and light.","植物需要空氣和光。",1],
            ["light","noun","/laɪt/","光","Light travels very fast.","光行進得非常快。",1],
            ["glass","noun","/ɡlæs/","玻璃","The window is made of glass.","窗戶是用玻璃做的。",1],
            ["check","verb","/tʃɛk/","檢查","Please check your answer again.","請再檢查一次你的答案。",1],
            ["space","noun","/speɪs/","太空","Astronauts live in space for months.","太空人會在太空中生活好幾個月。",1],
            ["experiment","noun","/ɪkˈspɛrəmənt/","實驗","We did an experiment with ice and salt.","我們用冰塊和鹽做了一個實驗。",1],
            ["planet","noun","/ˈplænɪt/","行星","Mars is the fourth planet from the sun.","火星是離太陽第四近的行星。",1],
            ["energy","noun","/ˈɛnɚdʒi/","能量","Plants get energy from sunlight.","植物從陽光中獲得能量。",1],
            ["result","noun","/rɪˈzʌlt/","結果","The result surprised everyone.","這個結果讓大家都很驚訝。",1],
            ["microscope","noun","/ˈmaɪkrəˌskoʊp/","顯微鏡","Look at the leaf under the microscope.","用顯微鏡觀察這片葉子。",1],
            ["scientist","noun","/ˈsaɪəntɪst/","科學家","My aunt is a scientist at a university.","我阿姨是大學裡的科學家。",1],
            ["laboratory","noun","/ˈlæbrəˌtɔri/","實驗室","Wear safety glasses in the laboratory.","在實驗室裡要戴護目鏡。",1],
            ["temperature","noun","/ˈtɛmprətʃɚ/","溫度","Check the temperature of the water.","檢查一下水的溫度。",1],
            ["measure","verb","/ˈmɛʒɚ/","測量","Use a ruler to measure the line.","用尺來測量這條線。",1],
            ["oxygen","noun","/ˈɑksɪdʒən/","氧氣","Fish take oxygen from the water.","魚從水中獲取氧氣。",1],
            ["metal","noun","/ˈmɛtəl/","金屬","Iron is a strong metal.","鐵是一種堅硬的金屬。",1],
            ["machine","noun","/məˈʃin/","機器","This machine makes paper.","這台機器會造紙。",1],
            ["invent","verb","/ɪnˈvɛnt/","發明","I want to invent a new robot.","我想發明一個新的機器人。",1],
            ["fact","noun","/fækt/","事實","It is a fact that the Earth is round.","地球是圓的，這是事實。",1],
            ["mix","verb","/mɪks/","混合","Mix the blue and yellow paint.","把藍色和黃色的顏料混在一起。",1],
        ],
        law: [
            ["rule","noun","/rul/","規則","You must follow the rule.","你必須遵守規則。",1],
            ["king","noun","/kɪŋ/","國王","The king lives in a palace.","國王住在宮殿裡。",1],
            ["country","noun","/ˈkʌntri/","國家","Taiwan is my country.","台灣是我的國家。",1],
            ["safe","adjective","/seɪf/","安全的","The streets here are safe at night.","這裡的街道晚上很安全。",1],
            ["agree","verb","/əˈɡri/","同意","Do you agree with the new rule?","你同意這條新規定嗎？",1],
            ["law","noun","/lɔ/","法律","Stealing is against the law.","偷竊是違法的。",1],
            ["queen","noun","/kwin/","女王","The queen gave a speech to the people.","女王對人民發表了演說。",1],
            ["wrong","adjective","/rɔŋ/","錯的","It is wrong to hit people.","打人是不對的。",1],
            ["leader","noun","/ˈlidər/","領導者","She is the leader of our town.","她是我們鎮上的領導者。",1],
            ["flag","noun","/flæɡ/","旗子","The flag has three colors.","這面旗子有三種顏色。",1],
            ["police","noun","/pəˈlis/","警察","Call the police if you see something strange.","如果看到奇怪的事就報警。",1],
            ["judge","noun","/dʒʌdʒ/","法官","The judge listened to both sides.","法官聽取了雙方的說法。",1],
            ["vote","verb","/voʊt/","投票","You can vote when you turn eighteen.","滿十八歲就可以投票。",1],
            ["crime","noun","/kraɪm/","犯罪","Crime has fallen in this city.","這個城市的犯罪率下降了。",1],
            ["government","noun","/ˈɡʌvɚnmənt/","政府","The government built a new hospital.","政府蓋了一間新醫院。",1],
            ["president","noun","/ˈprɛzɪdənt/","總統","The president gave a speech on TV.","總統在電視上發表演說。",1],
            ["prison","noun","/ˈprɪzən/","監獄","He spent two years in prison.","他在監獄裡待了兩年。",1],
            ["election","noun","/ɪˈlɛkʃən/","選舉","The election is held every four years.","選舉每四年舉行一次。",1],
            ["citizen","noun","/ˈsɪtəzən/","公民","Every citizen has the right to speak freely.","每位公民都有言論自由的權利。",1],
            ["illegal","adjective","/ɪˈliɡəl/","違法的","It is illegal to drive without a license.","無照駕駛是違法的。",1],
            ["thief","noun","/θif/","小偷","The thief took my bag.","小偷拿走了我的包包。",1],
            ["army","noun","/ˈɑrmi/","軍隊","My cousin joined the army.","我表哥加入了軍隊。",1],
            ["peace","noun","/pis/","和平","Everyone wants peace.","每個人都想要和平。",1],
            ["power","noun","/ˈpaʊər/","權力","The president has a lot of power.","總統擁有很大的權力。",1],
            ["sign","verb","/saɪn/","簽名","Please sign your name here.","請在這裡簽上你的名字。",1],
        ],
        },
        mid: {
        daily: [
            ["chore","noun","/tʃɔr/","家務事","Washing the dishes is my least favorite chore.","洗碗是我最不喜歡的家務事。",2],
            ["commute","noun","/kəˈmjut/","通勤","My daily commute takes about forty minutes.","我每天通勤大約要四十分鐘。",2],
            ["appointment","noun","/əˈpɔɪntmənt/","預約","I have a dentist appointment at three o'clock.","我三點有牙醫的預約。",2],
            ["errand","noun","/ˈɛrənd/","跑腿辦事","I need to run one more errand before dinner.","晚餐前我還得再去辦一件事。",2],
            ["habit","noun","/ˈhæbɪt/","習慣","Drinking water every morning is a good habit.","每天早上喝水是個好習慣。",2],
            ["routine","noun","/ruˈtin/","日常作息","Exercise is part of my morning routine.","運動是我早上日常作息的一部分。",2],
            ["oversleep","verb","/ˌoʊvərˈslip/","睡過頭","Set two alarms so you don't oversleep.","設兩個鬧鐘，你才不會睡過頭。",2],
            ["exhausted","adjective","/ɪɡˈzɔstɪd/","筋疲力盡的","After moving house, we were completely exhausted.","搬完家後，我們完全筋疲力盡。",2],
            ["landlord","noun","/ˈlændˌlɔrd/","房東","Our landlord fixed the leaking sink yesterday.","我們的房東昨天修好了漏水的水槽。",2],
            ["recycle","verb","/riˈsaɪkəl/","回收","We recycle bottles and paper every Tuesday.","我們每週二回收瓶子和紙類。",2],
            ["nap","noun","/næp/","小睡","I usually take a short nap after lunch.","我通常午餐後會小睡一下。",2],
            ["hurry","verb","/ˈhɜri/","趕快","We need to hurry or we'll miss the bus.","我們得趕快，不然會錯過公車。",2],
            ["remind","verb","/rɪˈmaɪnd/","提醒","Please remind me to call my mom tonight.","請提醒我今晚打電話給我媽。",2],
            ["household","adjective","/ˈhaʊsˌhoʊld/","家庭的","We share the household bills equally.","我們平均分攤家裡的帳單。",2],
            ["convenient","adjective","/kənˈvinjənt/","方便的","The store is open all night, which is very convenient.","那家店整晚營業，非常方便。",2],
            ["procrastinate","verb","/proʊˈkræstəˌneɪt/","拖延","If you procrastinate, the work will only pile up.","如果你拖延，工作只會越積越多。",3],
            ["declutter","verb","/diˈklʌtər/","清理雜物","I want to declutter my closet this weekend.","我這個週末想清理衣櫃裡的雜物。",3],
            ["hygiene","noun","/ˈhaɪdʒin/","衛生","Good hygiene helps prevent the spread of illness.","良好的衛生習慣有助於防止疾病傳播。",3],
            ["insomnia","noun","/ɪnˈsɑmniə/","失眠","Drinking coffee late at night can cause insomnia.","深夜喝咖啡可能會導致失眠。",3],
            ["mundane","adjective","/mʌnˈdeɪn/","平淡乏味的","Even mundane tasks feel better with good music.","即使是平淡乏味的工作，配上好音樂也會感覺好一點。",3],
            ["punctual","adjective","/ˈpʌŋktʃuəl/","準時的","She is always punctual, so we never wait for her.","她總是很準時，所以我們從來不用等她。",3],
            ["hassle","noun","/ˈhæsəl/","麻煩事","Finding parking downtown is a real hassle.","在市中心找停車位真的很麻煩。",3],
            ["reschedule","verb","/riˈskɛdʒul/","改期","Can we reschedule our dinner to Friday?","我們可以把晚餐改到星期五嗎？",3],
            ["utility","noun","/juˈtɪləti/","水電瓦斯","The rent doesn't include the utility bills.","房租不包含水電瓦斯費。",3],
            ["multitask","verb","/ˌmʌltiˈtæsk/","一心多用","It's hard to multitask when the kids are at home.","孩子在家時很難一心多用。",3],
        ],
        food: [
            ["ingredient","noun","/ɪnˈɡridiənt/","食材","Garlic is the key ingredient in this sauce.","大蒜是這道醬汁的關鍵食材。",2],
            ["flavor","noun","/ˈfleɪvər/","口味","Which ice cream flavor do you like best?","你最喜歡哪種口味的冰淇淋？",2],
            ["beverage","noun","/ˈbɛvərɪdʒ/","飲料","Every meal comes with a free beverage.","每份餐點都附一杯免費飲料。",2],
            ["vegetarian","adjective","/ˌvɛdʒəˈtɛriən/","素食的","Do you have any vegetarian dishes?","你們有素食的菜嗎？",2],
            ["leftover","adjective","/ˈlɛftˌoʊvər/","吃剩的","I'm having leftover pizza for lunch.","我午餐要吃剩下的披薩。",2],
            ["appetite","noun","/ˈæpəˌtaɪt/","食慾","Walking in the park gave me a big appetite.","在公園散步讓我胃口大開。",2],
            ["crispy","adjective","/ˈkrɪspi/","酥脆的","The fried chicken is crispy on the outside.","這炸雞外皮很酥脆。",2],
            ["portion","noun","/ˈpɔrʃən/","份量","The portion here is big enough for two people.","這裡的份量夠兩個人吃。",2],
            ["nutrition","noun","/nuˈtrɪʃən/","營養","Good nutrition is important for growing kids.","良好的營養對成長中的孩子很重要。",2],
            ["takeout","noun","/ˈteɪkˌaʊt/","外帶餐點","Let's just order takeout tonight.","我們今晚就叫外帶吧。",2],
            ["bake","verb","/beɪk/","烘焙","My sister likes to bake cookies on weekends.","我姊姊週末喜歡烤餅乾。",2],
            ["raw","adjective","/rɔ/","生的","Some people enjoy eating raw fish.","有些人喜歡吃生魚。",2],
            ["slice","noun","/slaɪs/","一片","Would you like a slice of cake?","你想要來一片蛋糕嗎？",2],
            ["napkin","noun","/ˈnæpkɪn/","餐巾紙","Could I have another napkin, please?","可以再給我一張餐巾紙嗎？",2],
            ["tip","noun","/tɪp/","小費","We left a tip for the friendly waiter.","我們留了小費給那位親切的服務生。",2],
            ["cuisine","noun","/kwɪˈzin/","料理風格","Taiwanese cuisine is famous for its night market snacks.","台灣料理以夜市小吃聞名。",3],
            ["savory","adjective","/ˈseɪvəri/","鹹香的","I prefer savory breakfasts to sweet ones.","比起甜的早餐，我比較喜歡鹹的。",3],
            ["ferment","verb","/fərˈmɛnt/","發酵","Kimchi needs a few days to ferment.","泡菜需要幾天時間發酵。",3],
            ["gourmet","adjective","/ɡʊrˈmeɪ/","高級美食的","They opened a gourmet burger restaurant downtown.","他們在市中心開了一家高級漢堡餐廳。",3],
            ["condiment","noun","/ˈkɑndəmənt/","調味料","Soy sauce is the most common condiment on our table.","醬油是我們餐桌上最常見的調味料。",3],
            ["catering","noun","/ˈkeɪtərɪŋ/","外燴服務","The company hired a catering service for the party.","公司為派對請了外燴服務。",3],
            ["perishable","adjective","/ˈpɛrɪʃəbəl/","易腐壞的","Keep perishable food in the fridge.","易腐壞的食物要放冰箱。",3],
            ["bland","adjective","/blænd/","清淡無味的","The soup was a little bland, so I added some salt.","湯有點淡，所以我加了一點鹽。",3],
            ["garnish","verb","/ˈɡɑrnɪʃ/","裝飾菜餚","The chef likes to garnish each plate with fresh herbs.","主廚喜歡用新鮮香草裝飾每一盤菜。",3],
            ["buffet","noun","/bəˈfeɪ/","自助餐","The hotel offers a breakfast buffet every morning.","飯店每天早上提供自助式早餐。",3],
        ],
        travel: [
            ["destination","noun","/ˌdɛstəˈneɪʃən/","目的地","Kyoto is a popular destination in autumn.","京都是秋天熱門的旅遊目的地。",2],
            ["reservation","noun","/ˌrɛzərˈveɪʃən/","預訂","I made a reservation for two nights.","我訂了兩晚的房間。",2],
            ["departure","noun","/dɪˈpɑrtʃər/","出發","Please arrive an hour before departure.","請在出發前一小時抵達。",2],
            ["sightseeing","noun","/ˈsaɪtˌsiɪŋ/","遊覽景點","We spent the whole day sightseeing in the old town.","我們整天都在老城區遊覽景點。",2],
            ["accommodation","noun","/əˌkɑməˈdeɪʃən/","住宿","The price includes flights and accommodation.","價格包含機票和住宿。",2],
            ["customs","noun","/ˈkʌstəmz/","海關","We waited in line at customs for an hour.","我們在海關排隊排了一小時。",2],
            ["currency","noun","/ˈkɝənsi/","貨幣","What currency do they use in Thailand?","泰國使用什麼貨幣？",2],
            ["landmark","noun","/ˈlændˌmɑrk/","地標","Taipei 101 is the city's most famous landmark.","台北101是這座城市最有名的地標。",2],
            ["layover","noun","/ˈleɪˌoʊvər/","轉機停留","We have a three-hour layover in Hong Kong.","我們在香港有三小時的轉機停留。",2],
            ["scenery","noun","/ˈsinəri/","風景","The mountain scenery was breathtaking.","山上的風景令人嘆為觀止。",2],
            ["brochure","noun","/broʊˈʃʊr/","旅遊手冊","I picked up a free brochure at the visitor center.","我在遊客中心拿了一份免費的旅遊手冊。",2],
            ["visa","noun","/ˈvizə/","簽證","You need a visa to visit that country.","你需要簽證才能去那個國家。",2],
            ["pack","verb","/pæk/","打包","I always pack the night before a trip.","我總是在出發前一晚打包行李。",2],
            ["flight","noun","/flaɪt/","航班","Our flight leaves at eight in the morning.","我們的班機早上八點起飛。",2],
            ["explore","verb","/ɪkˈsplɔr/","探索","We want to explore the old streets of Tainan.","我們想去探索台南的老街。",2],
            ["itinerary","noun","/aɪˈtɪnəˌrɛri/","行程表","Let me check our itinerary for tomorrow.","我來看一下我們明天的行程表。",3],
            ["excursion","noun","/ɪkˈskɝʒən/","短程旅遊","We joined a boat excursion to the island.","我們參加了搭船到小島的短程旅遊。",3],
            ["embark","verb","/ɪmˈbɑrk/","登船","Passengers may embark after ten o'clock.","乘客十點後可以登船。",3],
            ["picturesque","adjective","/ˌpɪktʃəˈrɛsk/","風景如畫的","Jiufen is a picturesque mountain town.","九份是一座風景如畫的山城。",3],
            ["detour","noun","/ˈdiˌtʊr/","繞道","The road was closed, so we took a detour.","道路封閉了，所以我們繞道而行。",3],
            ["boarding","noun","/ˈbɔrdɪŋ/","登機","Boarding begins thirty minutes before the flight leaves.","登機在班機起飛前三十分鐘開始。",3],
            ["concierge","noun","/ˌkɑnsiˈɛrʒ/","飯店禮賓員","Ask the concierge to recommend a good restaurant.","請飯店禮賓員推薦一家好餐廳。",3],
            ["remote","adjective","/rɪˈmoʊt/","偏遠的","They hiked to a remote village in the mountains.","他們徒步走到山裡一個偏遠的村莊。",3],
            ["cancellation","noun","/ˌkænsəˈleɪʃən/","取消","The airline charged a fee for the cancellation.","航空公司對取消訂位收取了手續費。",3],
            ["vacancy","noun","/ˈveɪkənsi/","空房","The sign outside the hotel said there was no vacancy.","飯店外的牌子寫著客滿沒有空房。",3],
        ],
        shop: [
            ["refund","noun","/ˈriˌfʌnd/","退款","I'd like a refund for these shoes.","我想要退這雙鞋的錢。",2],
            ["warranty","noun","/ˈwɔrənti/","保固","The laptop comes with a two-year warranty.","這台筆電有兩年保固。",2],
            ["checkout","noun","/ˈtʃɛkˌaʊt/","結帳處","There's a long line at the checkout.","結帳處排了很長的隊。",2],
            ["purchase","verb","/ˈpɝtʃəs/","購買","You can purchase tickets online.","你可以在網路上購買票券。",2],
            ["customer","noun","/ˈkʌstəmər/","顧客","The customer asked for a smaller size.","那位顧客要了小一號的尺寸。",2],
            ["browse","verb","/braʊz/","隨便逛逛","I'm just going to browse for a while.","我只是隨便逛逛看看。",2],
            ["delivery","noun","/dɪˈlɪvəri/","配送","Delivery is free for orders over 500 dollars.","訂單滿五百元免運費。",2],
            ["membership","noun","/ˈmɛmbərˌʃɪp/","會員資格","With a membership card, you earn points every time you shop.","有會員卡的話，每次購物都能累積點數。",2],
            ["secondhand","adjective","/ˈsɛkəndˌhænd/","二手的","I bought a secondhand bike for half the price.","我用半價買了一台二手腳踏車。",2],
            ["markdown","noun","/ˈmɑrkˌdaʊn/","降價","There's a big markdown on winter coats this week.","這週冬季外套大降價。",2],
            ["bargain","noun","/ˈbɑrɡən/","划算的東西","These shoes were a real bargain.","這雙鞋真的很划算。",2],
            ["exchange","verb","/ɪksˈtʃeɪndʒ/","換貨","Can I exchange this shirt for a bigger size?","我可以把這件襯衫換成大一號的嗎？",2],
            ["stall","noun","/stɔl/","攤位","My aunt runs a fruit stall at the market.","我阿姨在市場經營一個水果攤。",2],
            ["label","noun","/ˈleɪbəl/","標籤","Check the label for the washing instructions.","看一下標籤上的洗滌說明。",2],
            ["available","adjective","/əˈveɪləbəl/","有貨的","Is this jacket available in black?","這件外套有黑色的嗎？",2],
            ["counterfeit","adjective","/ˈkaʊntərˌfɪt/","仿冒的","Be careful not to buy counterfeit handbags.","小心別買到仿冒的包包。",3],
            ["splurge","verb","/splɝdʒ/","大肆花錢","I decided to splurge on a nice watch.","我決定花大錢買一支好錶。",3],
            ["merchandise","noun","/ˈmɝtʃənˌdaɪs/","商品","The store sells official band merchandise.","這家店販售樂團的官方周邊商品。",3],
            ["impulsive","adjective","/ɪmˈpʌlsɪv/","衝動的","Online sales make it easy to be impulsive.","網路特賣很容易讓人變得衝動。",3],
            ["installment","noun","/ɪnˈstɔlmənt/","分期付款","You can pay the first installment next month.","你可以下個月再付第一期款項。",3],
            ["retail","adjective","/ˈriteɪl/","零售的","She works for a large retail company.","她在一家大型零售公司工作。",3],
            ["outlet","noun","/ˈaʊtlɛt/","暢貨中心","We bought cheap sneakers at the outlet near the airport.","我們在機場附近的暢貨中心買了便宜的球鞋。",3],
            ["haggle","verb","/ˈhæɡəl/","討價還價","Tourists often haggle with sellers at the night market.","觀光客常在夜市跟攤販討價還價。",3],
            ["defective","adjective","/dɪˈfɛktɪv/","有瑕疵的","We will replace any defective product for free.","任何有瑕疵的產品我們都會免費更換。",3],
            ["complimentary","adjective","/ˌkɑmpləˈmɛntəri/","免費贈送的","Each shopper receives a complimentary tote bag.","每位購物者都會獲贈一個免費托特包。",3],
        ],
        school: [
            ["assignment","noun","/əˈsaɪnmənt/","作業","The assignment is due on Friday.","這份作業星期五要交。",2],
            ["graduate","verb","/ˈɡrædʒuˌeɪt/","畢業","She will graduate from college next year.","她明年將從大學畢業。",2],
            ["scholarship","noun","/ˈskɑlərˌʃɪp/","獎學金","He won a scholarship to study in Japan.","他獲得獎學金去日本念書。",2],
            ["tuition","noun","/tuˈɪʃən/","學費","Tuition at private schools can be very high.","私立學校的學費可能很高。",2],
            ["deadline","noun","/ˈdɛdˌlaɪn/","截止期限","The deadline for the report is next Monday.","報告的截止期限是下星期一。",2],
            ["lecture","noun","/ˈlɛktʃər/","講課","The history lecture lasted two hours.","那堂歷史課講了兩個小時。",2],
            ["campus","noun","/ˈkæmpəs/","校園","There is a coffee shop on campus.","校園裡有一家咖啡店。",2],
            ["diploma","noun","/dɪˈploʊmə/","畢業證書","She proudly held up her diploma.","她驕傲地舉起她的畢業證書。",2],
            ["revise","verb","/rɪˈvaɪz/","修改","Please revise your essay and hand it in again.","請修改你的作文再交一次。",2],
            ["attendance","noun","/əˈtɛndəns/","出席率","Attendance counts for ten percent of your grade.","出席率占你成績的百分之十。",2],
            ["timetable","noun","/ˈtaɪmˌteɪbəl/","課表","Check the timetable to see when your English class starts.","查一下課表看看你的英文課幾點開始。",2],
            ["essay","noun","/ˈɛseɪ/","短文","Our teacher asked us to write an essay about our hometown.","老師要我們寫一篇關於家鄉的短文。",2],
            ["memorize","verb","/ˈmɛməˌraɪz/","背誦","I need to memorize twenty new words today.","我今天需要背二十個新單字。",2],
            ["tutor","noun","/ˈtutər/","家教","My parents found me an English tutor.","我爸媽幫我找了一位英文家教。",2],
            ["presentation","noun","/ˌprɛzənˈteɪʃən/","上台報告","I'm nervous about my presentation tomorrow.","我對明天的上台報告感到緊張。",2],
            ["curriculum","noun","/kəˈrɪkjələm/","課程規劃","The school updated its science curriculum.","學校更新了自然科的課程規劃。",3],
            ["plagiarism","noun","/ˈpleɪdʒəˌrɪzəm/","抄襲","Plagiarism can get you expelled from university.","抄襲可能會讓你被大學退學。",3],
            ["thesis","noun","/ˈθisɪs/","論文","He is writing his master's thesis on climate change.","他正在寫關於氣候變遷的碩士論文。",3],
            ["academic","adjective","/ˌækəˈdɛmɪk/","學業的","Her academic performance improved this year.","她今年的學業表現進步了。",3],
            ["enroll","verb","/ɪnˈroʊl/","註冊入學","You need to enroll before the end of August.","你需要在八月底前完成註冊。",3],
            ["dormitory","noun","/ˈdɔrmɪˌtɔri/","宿舍","Most first-year students live in the dormitory.","大部分大一新生都住在宿舍。",3],
            ["seminar","noun","/ˈsɛməˌnɑr/","研討會","I attended a seminar on online marketing.","我參加了一場網路行銷的研討會。",3],
            ["comprehension","noun","/ˌkɑmprɪˈhɛnʃən/","理解力","This test checks your reading comprehension.","這個測驗檢查你的閱讀理解能力。",3],
            ["evaluate","verb","/ɪˈvæljuˌeɪt/","評估","Teachers evaluate students in many different ways.","老師用許多不同方式評量學生。",3],
            ["faculty","noun","/ˈfækəlti/","全體教職員","The faculty meets every Monday afternoon.","全體教職員每週一下午開會。",3],
        ],
        work: [
            ["budget","noun","/ˈbʌdʒɪt/","預算","Our team has a small budget this year.","我們團隊今年的預算很少。",2],
            ["profit","noun","/ˈprɑfɪt/","利潤","The shop made a profit in its first year.","這家店第一年就有獲利。",2],
            ["invoice","noun","/ˈɪnvɔɪs/","請款單","Please send the invoice to our accounting department.","請把請款單寄到我們的會計部門。",2],
            ["promote","verb","/prəˈmoʊt/","使升職","They decided to promote her to team leader.","他們決定把她升為組長。",2],
            ["negotiate","verb","/nɪˈɡoʊʃiˌeɪt/","協商","We need to negotiate a better price.","我們需要談出一個更好的價格。",2],
            ["resign","verb","/rɪˈzaɪn/","辭職","He plans to resign after the project ends.","他打算在專案結束後辭職。",2],
            ["proposal","noun","/prəˈpoʊzəl/","提案","The boss liked our proposal for the new app.","老闆很喜歡我們新應用程式的提案。",2],
            ["overtime","noun","/ˈoʊvɚˌtaɪm/","加班","I worked two hours of overtime yesterday.","我昨天加班了兩個小時。",2],
            ["agenda","noun","/əˈdʒɛndə/","議程","The first item on the agenda is the budget.","議程上的第一項是預算。",2],
            ["recruit","verb","/rɪˈkrut/","招募","The company wants to recruit more engineers.","公司想招募更多工程師。",2],
            ["client","noun","/ˈklaɪənt/","客戶","I have lunch with a new client today.","我今天要和一位新客戶吃午餐。",2],
            ["task","noun","/tæsk/","任務","My first task this morning is to answer emails.","我今天早上的第一個任務是回覆電子郵件。",2],
            ["department","noun","/dɪˈpɑrtmənt/","部門","She works in the sales department.","她在業務部門工作。",2],
            ["retire","verb","/rɪˈtaɪər/","退休","My father plans to retire next year.","我爸爸打算明年退休。",2],
            ["shift","noun","/ʃɪft/","輪班","I work the night shift at the hospital.","我在醫院上夜班。",2],
            ["entrepreneur","noun","/ˌɑntrəprəˈnɝ/","創業家","She became a successful entrepreneur at thirty.","她三十歲時成為一位成功的創業家。",3],
            ["outsource","verb","/ˈaʊtˌsɔrs/","外包","Many firms outsource their customer service.","許多公司把客服外包出去。",3],
            ["merger","noun","/ˈmɝdʒɚ/","企業合併","The merger created the largest bank in the country.","這次合併造就了國內最大的銀行。",3],
            ["revenue","noun","/ˈrɛvəˌnu/","營收","Online sales now make up half of our revenue.","線上銷售現在占我們營收的一半。",3],
            ["incentive","noun","/ɪnˈsɛntɪv/","誘因","A bonus is a good incentive for hard work.","獎金是鼓勵努力工作的好誘因。",3],
            ["quarterly","adjective","/ˈkwɔrtərli/","每季的","The quarterly report is due next Friday.","季報下週五要交。",3],
            ["delegate","verb","/ˈdɛləˌɡeɪt/","分派工作","A good leader knows how to delegate work.","好的領導者懂得分派工作。",3],
            ["reimburse","verb","/ˌriɪmˈbɜrs/","核銷費用","The company will reimburse your travel costs.","公司會核銷你的差旅費用。",3],
            ["headquarters","noun","/ˈhɛdˌkwɔrtərz/","總部","Our headquarters is located in Taipei.","我們的總部位於台北。",3],
            ["productivity","noun","/ˌproʊdʌkˈtɪvəti/","生產力","Short breaks can improve your productivity.","短暫休息可以提升你的生產力。",3],
        ],
        health: [
            ["symptom","noun","/ˈsɪmptəm/","症狀","A sore throat is a common symptom of a cold.","喉嚨痛是感冒的常見症狀。",2],
            ["allergy","noun","/ˈælɚdʒi/","過敏","I have an allergy to peanuts.","我對花生過敏。",2],
            ["recover","verb","/rɪˈkʌvɚ/","康復","It took her two weeks to recover from the flu.","她花了兩週才從流感中康復。",2],
            ["prescription","noun","/prɪˈskrɪpʃən/","處方箋","The doctor wrote me a prescription for antibiotics.","醫生幫我開了抗生素的處方箋。",2],
            ["surgery","noun","/ˈsɝdʒəri/","手術","My grandfather needs surgery on his heart.","我爺爺的心臟需要動手術。",2],
            ["fatigue","noun","/fəˈtiɡ/","疲勞","Long hours at the desk can cause fatigue.","長時間坐在桌前可能會造成疲勞。",2],
            ["posture","noun","/ˈpɑstʃɚ/","姿勢","Good posture helps prevent back pain.","良好的姿勢有助於預防背痛。",2],
            ["bruise","noun","/bruz/","瘀青","She got a bruise on her arm from the fall.","她跌倒後手臂上有一塊瘀青。",2],
            ["infection","noun","/ɪnˈfɛkʃən/","感染","Keep the cut clean to prevent infection.","保持傷口清潔以防感染。",2],
            ["swallow","verb","/ˈswɑloʊ/","吞嚥","It hurts when I swallow.","我吞東西的時候會痛。",2],
            ["bandage","noun","/ˈbændɪdʒ/","繃帶","The nurse put a bandage on my knee.","護理師在我的膝蓋上包了繃帶。",2],
            ["diet","noun","/ˈdaɪət/","飲食","A healthy diet includes plenty of vegetables.","健康的飲食包含大量蔬菜。",2],
            ["sore","adjective","/sɔr/","痠痛的","My legs are sore after the long hike.","長途健行後我的腿很痠痛。",2],
            ["clinic","noun","/ˈklɪnɪk/","診所","I went to the clinic near my home.","我去了我家附近的診所。",2],
            ["weight","noun","/weɪt/","體重","He lost weight by walking every day.","他靠每天走路減輕了體重。",2],
            ["immune","adjective","/ɪˈmjun/","免疫的","Sleep keeps your immune system strong.","睡眠能讓你的免疫系統保持強健。",3],
            ["chronic","adjective","/ˈkrɑnɪk/","慢性的","He suffers from chronic back pain.","他飽受慢性背痛之苦。",3],
            ["diagnose","verb","/ˌdaɪəɡˈnoʊs/","診斷","Doctors used a blood test to diagnose the disease.","醫生用驗血來診斷這種疾病。",3],
            ["hydrate","verb","/ˈhaɪˌdreɪt/","補充水分","Runners need to hydrate before a race.","跑者在比賽前需要補充水分。",3],
            ["therapy","noun","/ˈθɛrəpi/","療法","She goes to physical therapy every Tuesday.","她每週二去做物理治療。",3],
            ["vaccine","noun","/vækˈsin/","疫苗","Many people got the flu vaccine this winter.","今年冬天很多人打了流感疫苗。",3],
            ["dosage","noun","/ˈdoʊsɪdʒ/","劑量","Always follow the dosage on the label.","一定要遵照標籤上的劑量。",3],
            ["stamina","noun","/ˈstæmənə/","耐力","Swimming helps you build stamina.","游泳能幫助你培養耐力。",3],
            ["metabolism","noun","/məˈtæbəˌlɪzəm/","新陳代謝","Regular exercise can speed up your metabolism.","規律運動可以加快你的新陳代謝。",3],
            ["checkup","noun","/ˈtʃɛkˌʌp/","健康檢查","I have my annual checkup next week.","我下週要做年度健康檢查。",3],
        ],
        tech: [
            ["device","noun","/dɪˈvaɪs/","裝置","Turn off every device before the exam.","考試前請關掉所有電子裝置。",2],
            ["software","noun","/ˈsɔftˌwɛr/","軟體","This software helps you edit videos.","這套軟體能幫你剪輯影片。",2],
            ["install","verb","/ɪnˈstɔl/","安裝","It takes five minutes to install the game.","安裝這款遊戲要五分鐘。",2],
            ["browser","noun","/ˈbraʊzɚ/","瀏覽器","Open the link in a different browser.","用另一個瀏覽器打開這個連結。",2],
            ["network","noun","/ˈnɛtˌwɝk/","網路","The office network is down again.","辦公室的網路又斷了。",2],
            ["database","noun","/ˈdeɪtəˌbeɪs/","資料庫","All customer records are kept in a database.","所有客戶資料都存放在資料庫裡。",2],
            ["digital","adjective","/ˈdɪdʒɪtəl/","數位的","Most people take digital photos now.","現在大多數人都拍數位照片。",2],
            ["storage","noun","/ˈstɔrɪdʒ/","儲存空間","This phone has a lot of storage.","這支手機有很大的儲存空間。",2],
            ["privacy","noun","/ˈpraɪvəsi/","隱私","Social media apps should respect user privacy.","社群媒體應用程式應該尊重使用者隱私。",2],
            ["virtual","adjective","/ˈvɝtʃuəl/","虛擬的","We toured the museum in virtual reality.","我們用虛擬實境參觀了博物館。",2],
            ["folder","noun","/ˈfoʊldər/","資料夾","I saved all the photos in one folder.","我把所有照片存在同一個資料夾裡。",2],
            ["attach","verb","/əˈtætʃ/","附加","Please attach the file to your email.","請把檔案附加在你的電子郵件裡。",2],
            ["tablet","noun","/ˈtæblət/","平板電腦","My grandma reads the news on her tablet.","我奶奶用平板電腦看新聞。",2],
            ["scroll","verb","/skroʊl/","捲動","Scroll down to see the rest of the page.","往下捲動就能看到頁面其他部分。",2],
            ["backup","noun","/ˈbækˌʌp/","備份","Always make a backup of your important files.","重要的檔案一定要備份。",2],
            ["algorithm","noun","/ˈælɡəˌrɪðəm/","演算法","The algorithm decides which videos you see.","演算法決定你會看到哪些影片。",3],
            ["encrypt","verb","/ɪnˈkrɪpt/","加密","Banks encrypt your data to keep it safe.","銀行會將你的資料加密以確保安全。",3],
            ["bandwidth","noun","/ˈbændˌwɪdθ/","頻寬","Video calls use a lot of bandwidth.","視訊通話會占用大量頻寬。",3],
            ["compatible","adjective","/kəmˈpætəbəl/","相容的","This charger is not compatible with my phone.","這個充電器和我的手機不相容。",3],
            ["automation","noun","/ˌɔtəˈmeɪʃən/","自動化","Automation has changed how factories work.","自動化改變了工廠的運作方式。",3],
            ["troubleshoot","verb","/ˈtrʌbəlˌʃut/","排除故障","The technician helped me troubleshoot the problem.","技術人員幫我排除了這個故障。",3],
            ["interface","noun","/ˈɪntərˌfeɪs/","介面","The new app has a simple interface.","這個新應用程式的介面很簡單。",3],
            ["malware","noun","/ˈmælˌwɛr/","惡意軟體","Don't open that file; it may contain malware.","別打開那個檔案，裡面可能有惡意軟體。",3],
            ["innovation","noun","/ˌɪnəˈveɪʃən/","創新","The company is famous for its innovation.","這家公司以創新聞名。",3],
            ["obsolete","adjective","/ˌɑbsəˈlit/","過時的","This phone model is already obsolete.","這款手機已經過時了。",3],
        ],
        feel: [
            ["confident","adjective","/ˈkɑnfədənt/","有自信的","Practice made her more confident on stage.","練習讓她在台上更有自信。",2],
            ["jealous","adjective","/ˈdʒɛləs/","嫉妒的","He was jealous of his brother's new bike.","他嫉妒哥哥的新腳踏車。",2],
            ["grateful","adjective","/ˈɡreɪtfəl/","感激的","I am grateful for your help.","我很感激你的幫忙。",2],
            ["stubborn","adjective","/ˈstʌbɚn/","固執的","My grandpa is too stubborn to see a doctor.","我爺爺太固執，不肯去看醫生。",2],
            ["generous","adjective","/ˈdʒɛnərəs/","慷慨的","It was generous of you to pay for lunch.","你請大家吃午餐真是太慷慨了。",2],
            ["patient","adjective","/ˈpeɪʃənt/","有耐心的","A good teacher is patient with slow learners.","好老師對學得慢的學生很有耐心。",2],
            ["embarrassed","adjective","/ɪmˈbærəst/","尷尬的","I was embarrassed when I fell in the hallway.","我在走廊跌倒時覺得很尷尬。",2],
            ["honest","adjective","/ˈɑnɪst/","誠實的","Please be honest with me.","請對我誠實。",2],
            ["frustrated","adjective","/ˈfrʌˌstreɪtɪd/","感到挫折的","He got frustrated when the app kept crashing.","應用程式一直當掉，讓他很挫折。",2],
            ["cheerful","adjective","/ˈtʃɪrfəl/","開朗的","Our cheerful waiter made everyone smile.","我們那位開朗的服務生逗得大家都笑了。",2],
            ["upset","adjective","/ʌpˈsɛt/","難過的","She was upset when she lost her keys.","她弄丟鑰匙時很難過。",2],
            ["moody","adjective","/ˈmudi/","情緒化的","He gets moody when he's hungry.","他肚子餓的時候就會變得情緒化。",2],
            ["scared","adjective","/skɛrd/","害怕的","My little brother is scared of the dark.","我弟弟怕黑。",2],
            ["relieved","adjective","/rɪˈlivd/","鬆了一口氣的","I was relieved to hear the good news.","聽到好消息我鬆了一口氣。",2],
            ["selfish","adjective","/ˈsɛlfɪʃ/","自私的","It's selfish to eat all the cookies yourself.","自己把餅乾全吃光很自私。",2],
            ["ambitious","adjective","/æmˈbɪʃəs/","有抱負的","She is ambitious and wants to run her own company.","她很有抱負，想經營自己的公司。",3],
            ["pessimistic","adjective","/ˌpɛsəˈmɪstɪk/","悲觀的","Don't be so pessimistic about the test.","別對考試這麼悲觀。",3],
            ["humble","adjective","/ˈhʌmbəl/","謙虛的","Even after winning, he stayed humble.","即使贏了，他依然很謙虛。",3],
            ["nostalgic","adjective","/nɑˈstældʒɪk/","懷舊的","Old songs make me feel nostalgic.","老歌讓我很懷念過去。",3],
            ["considerate","adjective","/kənˈsɪdərət/","體貼的","It was considerate of you to call first.","你先打電話來，真是體貼。",3],
            ["sensitive","adjective","/ˈsɛnsətɪv/","敏感的","He is very sensitive to criticism.","他對批評非常敏感。",3],
            ["reliable","adjective","/rɪˈlaɪəbəl/","可靠的","She is a reliable friend who always keeps her promises.","她是個總是信守承諾的可靠朋友。",3],
            ["furious","adjective","/ˈfjʊriəs/","狂怒的","My dad was furious when he saw the broken window.","我爸看到破掉的窗戶時氣炸了。",3],
            ["indifferent","adjective","/ɪnˈdɪfərənt/","漠不關心的","He seemed indifferent to the final result.","他似乎對最後的結果漠不關心。",3],
            ["decisive","adjective","/dɪˈsaɪsɪv/","果斷的","A good leader needs to be decisive.","好的領導者必須果斷。",3],
        ],
        nature: [
            ["pollution","noun","/pəˈluʃən/","汙染","Air pollution is bad in big cities.","大城市的空氣汙染很嚴重。",2],
            ["climate","noun","/ˈklaɪmət/","氣候","The climate here is warm and wet.","這裡的氣候溫暖潮濕。",2],
            ["wildlife","noun","/ˈwaɪldˌlaɪf/","野生動物","The park protects local wildlife.","這座公園保護當地的野生動物。",2],
            ["drought","noun","/draʊt/","乾旱","The farmers lost their crops in the drought.","農夫們在乾旱中失去了作物。",2],
            ["glacier","noun","/ˈɡleɪʃɚ/","冰河","The glacier is melting faster every year.","冰河每年融化得越來越快。",2],
            ["environment","noun","/ɪnˈvaɪrənmənt/","環境","We should protect the environment.","我們應該保護環境。",2],
            ["endangered","adjective","/ɪnˈdeɪndʒɚd/","瀕臨絕種的","The tiger is an endangered animal.","老虎是瀕臨絕種的動物。",2],
            ["coral","noun","/ˈkɔrəl/","珊瑚","Warm water is killing the coral near the coast.","溫暖的海水正在殺死沿岸的珊瑚。",2],
            ["harvest","noun","/ˈhɑrvɪst/","收成","The rice harvest was good this year.","今年稻米收成很好。",2],
            ["habitat","noun","/ˈhæbəˌtæt/","棲息地","Cutting trees destroys the habitat of many birds.","砍樹破壞了許多鳥類的棲息地。",2],
            ["cliff","noun","/klɪf/","懸崖","Don't stand too close to the edge of the cliff.","別站得太靠近懸崖邊。",2],
            ["flood","noun","/flʌd/","洪水","The heavy rain caused a flood in the village.","大雨讓村莊淹水了。",2],
            ["soil","noun","/sɔɪl/","土壤","These plants grow best in wet soil.","這些植物在潮濕的土壤中長得最好。",2],
            ["branch","noun","/bræntʃ/","樹枝","A small bird is sitting on the branch.","一隻小鳥停在樹枝上。",2],
            ["sunset","noun","/ˈsʌnˌsɛt/","夕陽","We watched the sunset from the beach.","我們在海灘上看夕陽。",2],
            ["ecosystem","noun","/ˈikoʊˌsɪstəm/","生態系","Every animal plays a role in the ecosystem.","每種動物在生態系中都扮演著一個角色。",3],
            ["sustainable","adjective","/səˈsteɪnəbəl/","永續的","We need more sustainable ways to produce energy.","我們需要更多永續的能源生產方式。",3],
            ["biodiversity","noun","/ˌbaɪoʊdaɪˈvɝsəti/","生物多樣性","Rainforests have amazing biodiversity.","雨林擁有驚人的生物多樣性。",3],
            ["deforestation","noun","/diˌfɔrɪˈsteɪʃən/","森林砍伐","Deforestation leads to floods and soil loss.","森林砍伐會導致水災和土壤流失。",3],
            ["emission","noun","/ɪˈmɪʃən/","排放","Cars are a major source of carbon emission.","汽車是碳排放的主要來源。",3],
            ["erosion","noun","/ɪˈroʊʒən/","侵蝕","Trees help prevent soil erosion.","樹木有助於防止土壤流失。",3],
            ["conserve","verb","/kənˈsɜrv/","節約","We should conserve water during the dry season.","乾季時我們應該節約用水。",3],
            ["fossil","noun","/ˈfɑsəl/","化石","Scientists found a dinosaur fossil in the rock.","科學家在岩石中發現了恐龍化石。",3],
            ["predator","noun","/ˈprɛdətər/","掠食者","The eagle is a natural predator of small animals.","老鷹是小動物的天敵。",3],
            ["hibernate","verb","/ˈhaɪbərˌneɪt/","冬眠","Some bears hibernate during the winter.","有些熊會在冬天冬眠。",3],
        ],
        home: [
            ["furniture","noun","/ˈfɝnɪtʃər/","家具","We bought new furniture for the living room.","我們幫客廳買了新家具。",2],
            ["faucet","noun","/ˈfɔsɪt/","水龍頭","Turn off the faucet when you brush your teeth.","刷牙時要把水龍頭關掉。",2],
            ["rent","noun","/rɛnt/","租金","My rent goes up a little every year.","我的房租每年都漲一點。",2],
            ["vacuum","verb","/ˈvækjum/","用吸塵器吸","I vacuum the living room every Sunday.","我每個星期天用吸塵器吸客廳。",2],
            ["tidy","adjective","/ˈtaɪdi/","整齊的","Please keep your room tidy.","請保持你的房間整齊。",2],
            ["roommate","noun","/ˈrummeɪt/","室友","My roommate cooks dinner on weekends.","我的室友週末會煮晚餐。",2],
            ["appliance","noun","/əˈplaɪəns/","家電","The rice cooker is my favorite kitchen appliance.","電鍋是我最愛的廚房家電。",2],
            ["cupboard","noun","/ˈkʌbərd/","櫥櫃","The bowls are in the cupboard above the sink.","碗放在水槽上方的櫥櫃裡。",2],
            ["decorate","verb","/ˈdɛkəreɪt/","裝飾","Let's decorate the room with lights.","我們用燈飾來裝飾房間吧。",2],
            ["leak","noun","/lik/","漏水處","There is a leak under the kitchen sink.","廚房水槽下面有地方在漏水。",2],
            ["mattress","noun","/ˈmætrəs/","床墊","This old mattress is too soft for my back.","這張舊床墊對我的背來說太軟了。",2],
            ["attic","noun","/ˈætɪk/","閣樓","We keep our holiday decorations in the attic.","我們把節日裝飾品放在閣樓。",2],
            ["plumber","noun","/ˈplʌmər/","水電工","We called a plumber to fix the broken pipe.","我們打電話請水電工來修破掉的水管。",2],
            ["unpack","verb","/ʌnˈpæk/","拆箱整理","It took us a week to unpack after we moved.","我們搬家後花了一個星期才把東西拆箱整理好。",2],
            ["hallway","noun","/ˈhɔlˌweɪ/","走廊","Please leave your shoes in the hallway.","請把鞋子留在走廊。",2],
            ["renovate","verb","/ˈrɛnəveɪt/","翻修","They plan to renovate the old apartment.","他們打算翻修那間老公寓。",3],
            ["cozy","adjective","/ˈkoʊzi/","溫馨舒適的","The small cafe feels warm and cozy.","那間小咖啡廳感覺溫暖又舒適。",3],
            ["clutter","noun","/ˈklʌtər/","雜亂物品","I need to clear the clutter on my desk.","我得清掉書桌上的雜物。",3],
            ["insulation","noun","/ˌɪnsəˈleɪʃən/","隔熱材料","Good insulation keeps the house cool in summer.","良好的隔熱讓房子夏天保持涼爽。",3],
            ["ventilation","noun","/ˌvɛntəˈleɪʃən/","通風","The bathroom needs better ventilation.","浴室需要更好的通風。",3],
            ["tenant","noun","/ˈtɛnənt/","房客","The new tenant will move in next month.","新房客下個月會搬進來。",3],
            ["spacious","adjective","/ˈspeɪʃəs/","寬敞的","The apartment has a spacious living room.","這間公寓有寬敞的客廳。",3],
            ["furnished","adjective","/ˈfɜrnɪʃt/","附家具的","We're looking for a furnished apartment near the office.","我們在找公司附近附家具的公寓。",3],
            ["dehumidifier","noun","/ˌdihjuˈmɪdəˌfaɪər/","除濕機","During the rainy season, we run the dehumidifier every day.","梅雨季時，我們每天都開除濕機。",3],
            ["relocate","verb","/ˌriˈloʊkeɪt/","搬遷","Our family plans to relocate to Taichung next spring.","我們全家打算明年春天搬到台中。",3],
        ],
        transit: [
            ["passenger","noun","/ˈpæsɪndʒər/","乘客","Every passenger must wear a seat belt.","每位乘客都必須繫安全帶。",2],
            ["terminal","noun","/ˈtɝmənl/","航廈","Our flight leaves from Terminal 2.","我們的班機從第二航廈出發。",2],
            ["tunnel","noun","/ˈtʌnl/","隧道","The train went through a long tunnel.","火車穿過一條很長的隧道。",2],
            ["crosswalk","noun","/ˈkrɔswɔk/","斑馬線","Cross the street at the crosswalk.","要走斑馬線過馬路。",2],
            ["transfer","verb","/trænsˈfɝ/","轉乘","You need to transfer to the blue line.","你需要轉乘藍線。",2],
            ["fare","noun","/fɛr/","車資","The taxi fare was higher than I expected.","計程車資比我預期的還高。",2],
            ["vehicle","noun","/ˈviəkəl/","車輛","No vehicle may park in front of the gate.","任何車輛都不得停在大門前。",2],
            ["brake","noun","/breɪk/","煞車","He hit the brake just in time.","他及時踩下煞車。",2],
            ["intersection","noun","/ˌɪntərˈsɛkʃən/","十字路口","Turn left at the next intersection.","在下一個十字路口左轉。",2],
            ["sidewalk","noun","/ˈsaɪdwɔk/","人行道","Don't ride your bike on the sidewalk.","不要在人行道上騎腳踏車。",2],
            ["ferry","noun","/ˈfɛri/","渡輪","We took a ferry from Tamsui to Bali.","我們從淡水搭渡輪到八里。",2],
            ["lane","noun","/leɪn/","車道","Buses use a special lane during rush hour.","尖峰時段公車使用專用車道。",2],
            ["fuel","noun","/ˈfjuəl/","燃料","We need to stop for fuel before we get on the highway.","上高速公路前我們得停下來加油。",2],
            ["cyclist","noun","/ˈsaɪklɪst/","自行車騎士","The driver slowed down to let a cyclist pass.","駕駛放慢速度讓自行車騎士通過。",2],
            ["parking","noun","/ˈpɑrkɪŋ/","停車","Parking near the night market is hard to find.","夜市附近很難找到停車位。",2],
            ["congestion","noun","/kənˈdʒɛstʃən/","交通壅塞","The new MRT line should reduce congestion.","新的捷運線應該能減少交通壅塞。",3],
            ["navigation","noun","/ˌnævəˈɡeɪʃən/","導航","The navigation app found a faster route.","導航 App 找到一條更快的路線。",3],
            ["pedestrian","noun","/pəˈdɛstriən/","行人","The driver stopped to let a pedestrian cross.","司機停下來讓一位行人通過。",3],
            ["collision","noun","/kəˈlɪʒən/","碰撞事故","Nobody was hurt in the collision.","這起碰撞事故中沒有人受傷。",3],
            ["accelerate","verb","/əkˈsɛləreɪt/","加速","The train began to accelerate after the tunnel.","火車出了隧道後開始加速。",3],
            ["shuttle","noun","/ˈʃʌtl/","接駁車","A free shuttle runs between the hotel and the airport.","飯店和機場之間有免費接駁車。",3],
            ["toll","noun","/toʊl/","通行費","The highway toll is charged automatically by eTag.","高速公路通行費會透過 eTag 自動扣款。",3],
            ["freight","noun","/freɪt/","貨運","Most of the freight is shipped by train.","大部分的貨物都是用火車運送。",3],
            ["turnstile","noun","/ˈtɜrnˌstaɪl/","進站閘門","Tap your card at the turnstile to enter the MRT station.","在閘門感應你的卡片就能進入捷運站。",3],
            ["overpass","noun","/ˈoʊvərˌpæs/","天橋","Use the overpass to cross this busy road.","請走天橋穿越這條繁忙的馬路。",3],
        ],
        fun: [
            ["trailer","noun","/ˈtreɪlər/","預告片","The new trailer looks really exciting.","新的預告片看起來非常精彩。",2],
            ["sequel","noun","/ˈsikwəl/","續集","The sequel is even better than the first film.","續集甚至比第一集還好看。",2],
            ["director","noun","/dəˈrɛktər/","導演","The director won an award for this film.","這位導演以這部片得了獎。",2],
            ["villain","noun","/ˈvɪlən/","反派","The villain wants to rule the world.","反派想要統治世界。",2],
            ["subtitle","noun","/ˈsʌbˌtaɪtl/","字幕","Can you turn on the Chinese subtitle?","你可以打開中文字幕嗎？",2],
            ["episode","noun","/ˈɛpəsoʊd/","一集","I watched one episode before bed.","我睡前看了一集。",2],
            ["script","noun","/skrɪpt/","劇本","The actors read the script together.","演員們一起讀劇本。",2],
            ["scene","noun","/sin/","場景","The final scene made me cry.","最後一幕讓我哭了。",2],
            ["thrilling","adjective","/ˈθrɪlɪŋ/","驚險刺激的","The car chase was thrilling.","那段飛車追逐驚險刺激。",2],
            ["celebrity","noun","/səˈlɛbrəti/","名人","A famous celebrity visited our night market.","一位知名藝人來逛我們的夜市。",2],
            ["plot","noun","/plɑt/","情節","The plot of the movie was hard to follow.","這部電影的情節很難跟上。",2],
            ["horror","noun","/ˈhɔrər/","恐怖類型","I can't watch horror movies alone at night.","我晚上不敢一個人看恐怖片。",2],
            ["documentary","noun","/ˌdɑkjəˈmɛntəri/","紀錄片","We watched a documentary about ocean life.","我們看了一部關於海洋生物的紀錄片。",2],
            ["karaoke","noun","/ˌkɛriˈoʊki/","卡拉OK","Let's go to karaoke after dinner.","晚餐後我們去唱KTV吧。",2],
            ["magician","noun","/məˈdʒɪʃən/","魔術師","The magician pulled a coin out of my ear.","魔術師從我的耳朵變出一枚硬幣。",2],
            ["premiere","noun","/prɪˈmɪr/","首映","Many stars came to the premiere.","很多明星出席了首映會。",3],
            ["blockbuster","noun","/ˈblɑkˌbʌstər/","賣座大片","That blockbuster earned millions in one weekend.","那部賣座大片一個週末就賺了好幾百萬。",3],
            ["suspense","noun","/səˈspɛns/","懸疑感","The suspense kept me on the edge of my seat.","懸疑的氣氛讓我緊張得坐不住。",3],
            ["binge","verb","/bɪndʒ/","追劇狂看","I like to binge a whole series on weekends.","我喜歡在週末一口氣把整部劇看完。",3],
            ["critic","noun","/ˈkrɪtɪk/","評論家","The critic gave the film five stars.","那位影評人給這部片五顆星。",3],
            ["genre","noun","/ˈʒɑnrə/","類型","Science fiction is my favorite genre.","科幻是我最喜歡的類型。",3],
            ["soundtrack","noun","/ˈsaʊndˌtræk/","原聲帶","The soundtrack of this film won an award.","這部電影的原聲帶得了獎。",3],
            ["spoiler","noun","/ˈspɔɪlər/","爆雷","Warning: this review contains a major spoiler.","注意：這篇影評有嚴重爆雷。",3],
            ["rehearsal","noun","/rɪˈhɜrsəl/","彩排","The cast has a final rehearsal tonight.","演員們今晚有最後一次彩排。",3],
            ["franchise","noun","/ˈfrænˌtʃaɪz/","系列作品","The superhero franchise has made billions of dollars.","這個超級英雄系列作品已經賺進數十億美元。",3],
        ],
        fashion: [
            ["outfit","noun","/ˈaʊtfɪt/","整套服裝","I love your outfit today!","我好喜歡你今天的穿搭！",2],
            ["fabric","noun","/ˈfæbrɪk/","布料","This fabric is soft and light.","這種布料又軟又輕。",2],
            ["sleeve","noun","/sliv/","袖子","There is a coffee stain on my sleeve.","我的袖子上有咖啡漬。",2],
            ["stylish","adjective","/ˈstaɪlɪʃ/","時髦的","He always looks stylish at work.","他上班時總是很時髦。",2],
            ["collar","noun","/ˈkɑlər/","衣領","Your collar is not straight.","你的衣領沒有翻好。",2],
            ["casual","adjective","/ˈkæʒuəl/","休閒的","We can wear casual clothes on Fridays.","星期五我們可以穿休閒服。",2],
            ["tight","adjective","/taɪt/","緊身的","These shoes are too tight for my feet.","這雙鞋對我的腳來說太緊了。",2],
            ["accessory","noun","/əkˈsɛsəri/","配件","A watch is a useful accessory.","手錶是很實用的配件。",2],
            ["wardrobe","noun","/ˈwɔrdroʊb/","衣櫃","My wardrobe is full of black clothes.","我的衣櫃裡全是黑色衣服。",2],
            ["zipper","noun","/ˈzɪpər/","拉鍊","The zipper on my bag is broken.","我包包的拉鍊壞了。",2],
            ["blouse","noun","/blaʊs/","女用襯衫","She wore a white blouse with a long skirt.","她穿了一件白色女用襯衫搭配長裙。",2],
            ["hoodie","noun","/ˈhʊdi/","連帽上衣","I always wear a hoodie on chilly mornings.","在涼涼的早晨我總是穿連帽上衣。",2],
            ["wool","noun","/wʊl/","羊毛","This winter coat is made of warm wool.","這件冬季大衣是用保暖的羊毛做的。",2],
            ["loose","adjective","/lus/","寬鬆的","These pants are too loose around the waist.","這件褲子的腰部太鬆了。",2],
            ["pattern","noun","/ˈpætərn/","花紋","I love the flower pattern on your dress.","我很喜歡你洋裝上的花朵圖案。",2],
            ["tailor","noun","/ˈteɪlər/","裁縫師","The tailor made my suit shorter.","裁縫師幫我把西裝改短了。",3],
            ["elegant","adjective","/ˈɛləɡənt/","優雅的","She looked elegant in her long dress.","她穿著長洋裝看起來很優雅。",3],
            ["vintage","adjective","/ˈvɪntɪdʒ/","復古的","I found a vintage jacket at the market.","我在市集找到一件復古夾克。",3],
            ["garment","noun","/ˈɡɑrmənt/","衣物","Wash this garment in cold water.","這件衣物要用冷水洗。",3],
            ["embroidery","noun","/ɪmˈbrɔɪdəri/","刺繡","The dress has beautiful flower embroidery.","這件洋裝上有漂亮的花朵刺繡。",3],
            ["boutique","noun","/buˈtik/","精品店","She bought the bag at a small boutique in Taipei.","她在台北一家小精品店買了這個包包。",3],
            ["mannequin","noun","/ˈmænɪkɪn/","假人模特兒","The dress on the mannequin caught my eye.","假人模特兒身上的洋裝吸引了我的目光。",3],
            ["alteration","noun","/ˌɔltəˈreɪʃən/","修改衣服","The tailor said the alteration will take three days.","裁縫師說修改衣服需要三天。",3],
            ["runway","noun","/ˈrʌnˌweɪ/","伸展台","The models walked down the runway in bold colors.","模特兒們穿著大膽配色的服裝走過伸展台。",3],
            ["wrinkle","verb","/ˈrɪŋkəl/","起皺","Linen shirts wrinkle easily.","亞麻襯衫很容易起皺。",3],
        ],
        art: [
            ["pottery","noun","/ˈpɑtəri/","陶藝","I took a pottery class in Yingge.","我在鶯歌上了一堂陶藝課。",2],
            ["exhibition","noun","/ˌɛksəˈbɪʃən/","展覽","The exhibition ends next month.","這個展覽下個月結束。",2],
            ["heritage","noun","/ˈhɛrətɪdʒ/","文化遺產","This old street is part of our heritage.","這條老街是我們文化遺產的一部分。",2],
            ["portrait","noun","/ˈpɔrtrət/","肖像畫","She painted a portrait of her mother.","她畫了一幅母親的肖像畫。",2],
            ["temple","noun","/ˈtɛmpəl/","廟宇","The temple has beautiful roof decorations.","這座廟的屋頂裝飾很漂亮。",2],
            ["sketch","noun","/skɛtʃ/","素描","He made a quick sketch of the bridge.","他快速畫了一張橋的素描。",2],
            ["orchestra","noun","/ˈɔrkɪstrə/","管弦樂團","The orchestra played music by Mozart.","管弦樂團演奏了莫札特的音樂。",2],
            ["calligraphy","noun","/kəˈlɪɡrəfi/","書法","My grandfather practices calligraphy every morning.","我爺爺每天早上練書法。",2],
            ["novel","noun","/ˈnɑvəl/","小說","This novel was made into a film.","這本小說被拍成了電影。",2],
            ["masterpiece","noun","/ˈmæstərˌpis/","傑作","Many people think this is his masterpiece.","很多人認為這是他的傑作。",2],
            ["melody","noun","/ˈmɛlədi/","旋律","I can't stop humming the melody of that song.","我忍不住一直哼那首歌的旋律。",2],
            ["lantern","noun","/ˈlæntərn/","燈籠","Children carry a paper lantern during the Lantern Festival.","元宵節時孩子們會提著紙燈籠。",2],
            ["puppet","noun","/ˈpʌpɪt/","戲偶","Glove puppet shows are a famous local tradition in Taiwan.","布袋戲是台灣著名的在地傳統。",2],
            ["opera","noun","/ˈɑprə/","歌劇","We saw an opera at the National Theater last night.","我們昨晚在國家戲劇院看了一齣歌劇。",2],
            ["canvas","noun","/ˈkænvəs/","畫布","The artist painted a sunset on a large canvas.","畫家在一大塊畫布上畫了夕陽。",2],
            ["abstract","adjective","/æbˈstrækt/","抽象的","I don't understand abstract art very well.","我不太看得懂抽象藝術。",3],
            ["architecture","noun","/ˈɑrkəˌtɛktʃər/","建築風格","The architecture of this church is Gothic.","這座教堂的建築是哥德式的。",3],
            ["symbolize","verb","/ˈsɪmbəlaɪz/","象徵","Red can symbolize luck in Taiwan.","在台灣，紅色可以象徵好運。",3],
            ["indigenous","adjective","/ɪnˈdɪdʒənəs/","原住民的","We learned about indigenous music in class.","我們在課堂上認識了原住民音樂。",3],
            ["craftsmanship","noun","/ˈkræftsmənˌʃɪp/","工藝技術","The craftsmanship of this bamboo chair is amazing.","這張竹椅的工藝技術令人驚嘆。",3],
            ["aesthetic","adjective","/ɛsˈθɛtɪk/","美學的","The old building has great aesthetic value.","這棟老建築有很高的美學價值。",3],
            ["curator","noun","/ˈkjʊrˌeɪtər/","策展人","The curator explained the story behind each painting.","策展人解說了每幅畫背後的故事。",3],
            ["ritual","noun","/ˈrɪtʃuəl/","儀式","Burning incense is a common ritual at Taiwanese temples.","燒香是台灣廟宇常見的儀式。",3],
            ["mural","noun","/ˈmjʊrəl/","壁畫","A colorful mural covers the wall of the old train station.","一幅色彩繽紛的壁畫布滿了舊火車站的牆面。",3],
            ["folklore","noun","/ˈfoʊkˌlɔr/","民間傳說","The story of the Moon Goddess comes from Chinese folklore.","嫦娥的故事來自中國民間傳說。",3],
        ],
        social: [
            ["account","noun","/əˈkaʊnt/","帳號","I created a new account yesterday.","我昨天註冊了一個新帳號。",1],
            ["emoji","noun","/ɪˈmoʊdʒi/","表情符號","She replied with a smiling emoji.","她回了一個微笑的表情符號。",1],
            ["hashtag","noun","/ˈhæʃˌtæɡ/","主題標籤","Add a hashtag so more people can find your post.","加上主題標籤，讓更多人找到你的貼文。",2],
            ["avatar","noun","/ˈævəˌtɑr/","大頭貼","He changed his avatar to a cute cat.","他把大頭貼換成一隻可愛的貓。",2],
            ["subscribe","verb","/səbˈskraɪb/","訂閱","Please subscribe to my channel.","請訂閱我的頻道。",2],
            ["trending","adjective","/ˈtrɛndɪŋ/","熱門的","This song is trending on social media.","這首歌正在社群媒體上爆紅。",2],
            ["notification","noun","/ˌnoʊtəfəˈkeɪʃən/","通知","I turned off every notification on my phone.","我把手機上的每個通知都關掉了。",2],
            ["unfollow","verb","/ʌnˈfɑloʊ/","取消追蹤","I decided to unfollow that noisy account.","我決定取消追蹤那個很吵的帳號。",2],
            ["influencer","noun","/ˈɪnfluənsɚ/","網紅","The influencer posts a new video every day.","那位網紅每天都發一部新影片。",2],
            ["livestream","noun","/ˈlaɪvˌstrim/","直播","Thousands watched her livestream last night.","昨晚有好幾千人看她的直播。",2],
            ["selfie","noun","/ˈsɛlfi/","自拍照","We took a selfie in front of Taipei 101.","我們在台北101前拍了一張自拍照。",2],
            ["tag","verb","/tæɡ/","標記","Don't forget to tag me in the group photo.","別忘了在團體照裡標記我。",2],
            ["forum","noun","/ˈfɔrəm/","論壇","I asked the question on an online forum.","我在一個網路論壇上問了這個問題。",2],
            ["filter","noun","/ˈfɪltər/","濾鏡","She used a filter to make the photo look brighter.","她用濾鏡讓照片看起來更亮。",2],
            ["meme","noun","/mim/","迷因","That funny meme was shared thousands of times.","那個好笑的迷因被分享了好幾千次。",2],
            ["anonymous","adjective","/əˈnɑnəməs/","匿名的","She received an anonymous comment last week.","她上週收到一則匿名留言。",3],
            ["viral","adjective","/ˈvaɪrəl/","爆紅的","His dance video went viral overnight.","他的跳舞影片一夜之間爆紅。",2],
            ["cyberbullying","noun","/ˈsaɪbɚˌbʊliɪŋ/","網路霸凌","Schools are working hard to stop cyberbullying.","學校正在努力阻止網路霸凌。",3],
            ["clickbait","noun","/ˈklɪkˌbeɪt/","釣魚標題","Don't trust that headline; it's just clickbait.","別相信那個標題，那只是釣魚標題。",3],
            ["misinformation","noun","/ˌmɪsɪnfɚˈmeɪʃən/","錯誤資訊","Misinformation spreads quickly on the internet.","錯誤資訊在網路上傳得很快。",3],
            ["engagement","noun","/ɪnˈɡeɪdʒmənt/","互動率","Short videos usually get higher engagement than text posts.","短影音通常比文字貼文有更高的互動率。",3],
            ["moderator","noun","/ˈmɑdəˌreɪtər/","版主","The moderator removed the rude comments.","版主刪除了那些無禮的留言。",3],
            ["troll","noun","/troʊl/","酸民","Just ignore that troll and don't reply.","別理那個酸民，也別回覆。",3],
            ["netizen","noun","/ˈnɛtɪzən/","網友","One netizen praised the ad as very creative.","一位網友稱讚這則廣告很有創意。",3],
            ["monetize","verb","/ˈmɑnəˌtaɪz/","變現","Many creators monetize their channels through ads.","許多創作者透過廣告讓頻道變現。",3],
        ],
        game: [
            ["tournament","noun","/ˈtɝnəmənt/","錦標賽","Our team entered a national tournament.","我們的隊伍參加了全國錦標賽。",2],
            ["strategy","noun","/ˈstrætədʒi/","策略","You need a good strategy to beat the boss.","你需要好的策略才能打敗魔王。",2],
            ["opponent","noun","/əˈpoʊnənt/","對手","My opponent was faster than me.","我的對手比我快。",2],
            ["upgrade","verb","/ˌʌpˈɡreɪd/","升級","Upgrade your weapon before the final battle.","最終決戰前先把武器升級。",2],
            ["respawn","verb","/riˈspɔn/","重生","You will respawn near the river.","你會在河邊重生。",2],
            ["checkpoint","noun","/ˈtʃɛkˌpɔɪnt/","存檔點","Save your progress at each checkpoint.","在每個存檔點儲存你的進度。",2],
            ["inventory","noun","/ˈɪnvənˌtɔri/","道具欄","My inventory is full of potions.","我的道具欄裝滿了藥水。",2],
            ["multiplayer","adjective","/ˌmʌltiˈpleɪɚ/","多人的","We love multiplayer games on weekends.","我們週末很愛玩多人遊戲。",2],
            ["spectator","noun","/ˈspɛkˌteɪtɚ/","觀眾","Every spectator cheered when she won.","她獲勝時每位觀眾都在歡呼。",2],
            ["glitch","noun","/ɡlɪtʃ/","程式錯誤","A glitch made my character fly.","一個程式錯誤讓我的角色飛了起來。",2],
            ["arcade","noun","/ɑrˈkeɪd/","電玩遊樂場","We played racing games at the arcade after school.","放學後我們去電玩遊樂場玩賽車遊戲。",2],
            ["quest","noun","/kwɛst/","任務","I finished the main quest in just ten hours.","我只花了十個小時就完成主線任務。",2],
            ["dice","noun","/daɪs/","骰子","Roll the dice to see how many steps you move.","擲骰子看看你能走幾步。",2],
            ["cheat","verb","/tʃit/","作弊","Players who cheat will be banned from the server.","作弊的玩家會被伺服器封鎖。",2],
            ["teammate","noun","/ˈtimˌmeɪt/","隊友","My teammate saved me at the last second.","我的隊友在最後一秒救了我。",2],
            ["sponsor","noun","/ˈspɑnsɚ/","贊助商","The team found a new sponsor this year.","這支隊伍今年找到了新的贊助商。",2],
            ["leaderboard","noun","/ˈlidɚˌbɔrd/","排行榜","Her name is at the top of the leaderboard.","她的名字在排行榜的第一名。",2],
            ["latency","noun","/ˈleɪtənsi/","網路延遲","High latency makes fast games hard to play.","網路延遲太高，快節奏的遊戲就很難玩。",3],
            ["immersive","adjective","/ɪˈmɝsɪv/","沉浸式的","The game offers an immersive world.","這款遊戲提供一個沉浸式的世界。",3],
            ["matchmaking","noun","/ˈmætʃˌmeɪkɪŋ/","配對系統","The new matchmaking system is much fairer.","新的配對系統公平多了。",3],
            ["esports","noun","/ˈiˌspɔrts/","電競","Esports has become a popular career choice for young people.","電競已成為年輕人熱門的職業選擇。",3],
            ["patch","noun","/pætʃ/","修正檔","The latest patch fixed several bugs.","最新的修正檔修復了好幾個錯誤。",3],
            ["loot","noun","/lut/","戰利品","We split the loot after defeating the boss.","打敗魔王後我們平分了戰利品。",3],
            ["streamer","noun","/ˈstrimər/","實況主","The streamer plays games live for five hours a day.","這位實況主每天直播玩遊戲五個小時。",3],
            ["veteran","noun","/ˈvɛtərən/","老手","As a veteran, he gave the new players useful tips.","身為老手，他給新玩家很實用的建議。",3],
        ],
        money: [
            ["loan","noun","/loʊn/","貸款","She took out a loan to buy a car.","她申請了一筆貸款來買車。",2],
            ["interest","noun","/ˈɪntrəst/","利息","The bank pays interest on your savings.","銀行會給你的存款利息。",2],
            ["fee","noun","/fi/","手續費","The bank charges a small fee for this service.","銀行這項服務會收一點手續費。",2],
            ["withdraw","verb","/wɪðˈdrɔ/","提款","I need to withdraw cash from the ATM.","我需要去提款機領現金。",2],
            ["income","noun","/ˈɪnˌkʌm/","收入","Her income doubled after she changed jobs.","她換工作後收入翻倍了。",2],
            ["debt","noun","/dɛt/","債務","He finally paid off his debt.","他終於還清了債務。",2],
            ["investment","noun","/ɪnˈvɛstmənt/","投資","Buying a house is a big investment.","買房子是一筆很大的投資。",2],
            ["economy","noun","/ɪˈkɑnəmi/","經濟","The economy grew slowly this year.","今年經濟成長緩慢。",2],
            ["expense","noun","/ɪkˈspɛns/","開銷","Rent is my biggest expense.","房租是我最大的開銷。",2],
            ["insurance","noun","/ɪnˈʃʊrəns/","保險","Travel insurance can save you a lot of trouble.","旅遊保險能幫你省掉很多麻煩。",2],
            ["banknote","noun","/ˈbæŋkˌnoʊt/","紙鈔","The machine does not accept this old banknote.","這台機器不收這張舊紙鈔。",2],
            ["balance","noun","/ˈbæləns/","餘額","Check your account balance before you go shopping.","購物前先查一下你的帳戶餘額。",2],
            ["wealthy","adjective","/ˈwɛlθi/","富有的","He became wealthy by running a small business.","他靠經營小生意變得富有。",2],
            ["allowance","noun","/əˈlaʊəns/","零用錢","My parents give me a weekly allowance.","我爸媽每週給我零用錢。",2],
            ["teller","noun","/ˈtɛlər/","銀行櫃員","The teller helped me open a new savings account.","銀行櫃員幫我開了一個新的存款帳戶。",2],
            ["inflation","noun","/ɪnˈfleɪʃən/","通貨膨脹","Inflation makes everyday goods more expensive.","通貨膨脹讓日常用品變得更貴。",3],
            ["audit","noun","/ˈɔdɪt/","審計","The company passed its yearly audit.","這家公司通過了年度審計。",3],
            ["dividend","noun","/ˈdɪvɪˌdɛnd/","股息","The company pays a dividend twice a year.","這家公司一年發兩次股息。",3],
            ["bankrupt","adjective","/ˈbæŋkrʌpt/","破產的","The shop went bankrupt last year.","那家店去年破產了。",3],
            ["transaction","noun","/trænˈzækʃən/","交易","Every transaction is recorded by the system.","每一筆交易都會被系統記錄下來。",2],
            ["mortgage","noun","/ˈmɔrɡɪdʒ/","房貸","They will pay off their mortgage in twenty years.","他們會在二十年內還清房貸。",3],
            ["asset","noun","/ˈæsɛt/","資產","The company's biggest asset is its land.","這家公司最大的資產是它的土地。",3],
            ["fiscal","adjective","/ˈfɪskəl/","財政的","Our fiscal year ends in December.","我們的會計年度在十二月結束。",3],
            ["shareholder","noun","/ˈʃɛrˌhoʊldər/","股東","Every shareholder received the annual report.","每位股東都收到了年度報告。",3],
            ["remittance","noun","/rɪˈmɪtns/","匯款","The overseas remittance will arrive in two business days.","這筆海外匯款會在兩個工作天內入帳。",3],
        ],
        science: [
            ["theory","noun","/ˈθiəri/","理論","Darwin's theory changed biology forever.","達爾文的理論永遠改變了生物學。",2],
            ["discovery","noun","/dɪˈskʌvəri/","發現","The discovery of penicillin saved many lives.","盤尼西林的發現拯救了許多生命。",2],
            ["data","noun","/ˈdeɪtə/","數據","We collected data for three months.","我們收集了三個月的數據。",2],
            ["gravity","noun","/ˈɡrævəti/","重力","Gravity keeps us on the ground.","重力讓我們待在地面上。",2],
            ["molecule","noun","/ˈmɑləˌkjul/","分子","A water molecule has three atoms.","一個水分子有三個原子。",2],
            ["species","noun","/ˈspiʃiz/","物種","Scientists found a new species of frog.","科學家發現了一種新的青蛙物種。",2],
            ["analyze","verb","/ˈænəˌlaɪz/","分析","They will analyze the samples next week.","他們下週會分析這些樣本。",2],
            ["observe","verb","/əbˈzɝv/","觀察","We observe the stars every Friday night.","我們每週五晚上觀察星星。",2],
            ["bacteria","noun","/bækˈtɪriə/","細菌","Some bacteria are good for your stomach.","有些細菌對腸胃有益。",2],
            ["telescope","noun","/ˈtɛləˌskoʊp/","望遠鏡","She bought a telescope to watch the moon.","她買了一台望遠鏡來看月亮。",2],
            ["chemical","noun","/ˈkɛmɪkəl/","化學物質","Wear gloves when you handle this chemical.","處理這種化學物質時要戴手套。",2],
            ["atom","noun","/ˈætəm/","原子","A water molecule has one oxygen atom and two hydrogen atoms.","一個水分子有一個氧原子和兩個氫原子。",2],
            ["magnet","noun","/ˈmæɡnət/","磁鐵","A magnet can pick up small iron nails.","磁鐵可以吸起小鐵釘。",2],
            ["sample","noun","/ˈsæmpəl/","樣本","The team collected a water sample from the river.","研究團隊從河裡採集了水樣本。",2],
            ["physics","noun","/ˈfɪzɪks/","物理學","Physics helps us understand how things move.","物理學幫助我們了解物體如何運動。",2],
            ["hypothesis","noun","/haɪˈpɑθəsɪs/","假說","Our hypothesis was proven wrong.","我們的假說被證明是錯的。",3],
            ["variable","noun","/ˈvɛriəbəl/","變因","Change only one variable at a time.","一次只改變一個變因。",3],
            ["genome","noun","/ˈdʒiˌnoʊm/","基因組","Scientists have mapped the human genome.","科學家已經繪製出人類基因組圖譜。",3],
            ["replicate","verb","/ˈrɛplɪˌkeɪt/","重現實驗","Other teams could not replicate the study.","其他團隊無法重現這項研究的結果。",3],
            ["catalyst","noun","/ˈkætəlɪst/","催化劑","This metal acts as a catalyst in the reaction.","這種金屬在反應中扮演催化劑。",3],
            ["empirical","adjective","/ɪmˈpɪrɪkəl/","實證的","The theory still needs more empirical evidence.","這個理論還需要更多實證資料支持。",3],
            ["evolution","noun","/ˌɛvəˈluʃən/","演化","Darwin's theory of evolution changed biology forever.","達爾文的演化論永遠改變了生物學。",3],
            ["radiation","noun","/ˌreɪdiˈeɪʃən/","輻射","The lab measures radiation levels every day.","實驗室每天測量輻射值。",3],
            ["correlation","noun","/ˌkɔrəˈleɪʃən/","相關性","The study found a strong correlation between sleep and memory.","這項研究發現睡眠和記憶之間有很強的相關性。",3],
            ["methodology","noun","/ˌmɛθəˈdɑlədʒi/","研究方法","Reviewers questioned the methodology of the study.","審查人員質疑這項研究的研究方法。",3],
        ],
        law: [
            ["lawyer","noun","/ˈlɔjɚ/","律師","You should talk to a lawyer first.","你應該先找律師談談。",2],
            ["evidence","noun","/ˈɛvɪdəns/","證據","The detectives found new evidence.","警探找到了新的證據。",2],
            ["witness","noun","/ˈwɪtnəs/","證人","The witness saw the whole accident.","證人目睹了整起事故。",2],
            ["policy","noun","/ˈpɑləsi/","政策","The new policy helps small businesses.","新政策幫助了小型企業。",2],
            ["parliament","noun","/ˈpɑrləmənt/","國會","Parliament passed the bill yesterday.","國會昨天通過了這項法案。",2],
            ["arrest","verb","/əˈrɛst/","逮捕","The officers will arrest the thief.","警員會逮捕那個小偷。",2],
            ["candidate","noun","/ˈkændɪˌdeɪt/","候選人","Each candidate gave a short speech.","每位候選人都發表了簡短的演說。",2],
            ["guilty","adjective","/ˈɡɪlti/","有罪的","The jury found him guilty.","陪審團判定他有罪。",2],
            ["protest","noun","/ˈproʊtɛst/","抗議","Thousands joined the protest downtown.","數千人參加了市中心的抗議活動。",2],
            ["fine","noun","/faɪn/","罰款","He had to pay a fine for speeding.","他因為超速必須繳罰款。",2],
            ["court","noun","/kɔrt/","法院","The case will go to court next month.","這個案子下個月會進法院審理。",2],
            ["victim","noun","/ˈvɪktɪm/","受害者","The victim told the police what happened.","受害者把發生的事告訴了警察。",2],
            ["suspect","noun","/ˈsʌspɛkt/","嫌疑犯","The police arrested a suspect near the bank.","警方在銀行附近逮捕了一名嫌疑犯。",2],
            ["mayor","noun","/ˈmeɪər/","市長","The mayor promised to build more parks.","市長承諾要蓋更多公園。",2],
            ["ban","verb","/bæn/","禁止","The city plans to ban smoking in all parks.","市政府打算在所有公園禁菸。",2],
            ["legislation","noun","/ˌlɛdʒɪsˈleɪʃən/","立法","New legislation protects personal data.","新的立法保護個人資料。",3],
            ["verdict","noun","/ˈvɝdɪkt/","判決","The verdict will be announced tomorrow.","判決將在明天宣布。",3],
            ["democracy","noun","/dɪˈmɑkrəsi/","民主","Taiwan is a lively democracy.","台灣是一個充滿活力的民主國家。",2],
            ["constitution","noun","/ˌkɑnstɪˈtuʃən/","憲法","The constitution protects free speech.","憲法保障言論自由。",3],
            ["lawsuit","noun","/ˈlɔˌsut/","訴訟","She filed a lawsuit against the company.","她對那家公司提起訴訟。",3],
            ["regulation","noun","/ˌrɛɡjəˈleɪʃən/","法規","The new regulation limits the use of plastic bags.","新法規限制塑膠袋的使用。",3],
            ["compliance","noun","/kəmˈplaɪəns/","法令遵循","All staff must complete compliance training.","所有員工都必須完成法遵訓練。",3],
            ["defendant","noun","/dɪˈfɛndənt/","被告","The defendant denied all the charges.","被告否認所有指控。",3],
            ["referendum","noun","/ˌrɛfəˈrɛndəm/","公投","Citizens will vote on the issue in a referendum.","公民將透過公投對這個議題表決。",3],
            ["corruption","noun","/kəˈrʌpʃən/","貪汙","The official was arrested for corruption.","這名官員因貪汙被逮捕。",3],
        ],
        },
        adv: {
        daily: [
            ["meticulous","adjective","/məˈtɪkjələs/","一絲不苟的","She keeps meticulous notes of every expense.","她把每一筆開銷都記得一絲不苟。",2],
            ["frugal","adjective","/ˈfruɡəl/","節儉的","My grandmother lived a frugal life and never wasted food.","我祖母過著節儉的生活，從不浪費食物。",2],
            ["dwelling","noun","/ˈdwɛlɪŋ/","住所","The old dwelling had no running water.","那間老房子沒有自來水。",2],
            ["upkeep","noun","/ˈʌpˌkɛp/","維護保養","The upkeep of an old house can be expensive.","老房子的維護保養費用可能很高。",2],
            ["hectic","adjective","/ˈhɛktɪk/","忙亂的","Mornings are hectic when the kids have to get ready for school.","孩子們要準備上學時，早上總是一團忙亂。",2],
            ["nuisance","noun","/ˈnusəns/","討厭的事","The barking dog next door is a real nuisance.","隔壁一直叫的狗真的很擾人。",2],
            ["replenish","verb","/rɪˈplɛnɪʃ/","補充","I need to replenish our supply of toilet paper.","我得補充家裡的衛生紙存量。",2],
            ["dilemma","noun","/dɪˈlɛmə/","兩難","Choosing between the two apartments was a real dilemma.","要在兩間公寓之間做選擇真的讓人左右為難。",2],
            ["sedentary","adjective","/ˈsɛdənˌtɛri/","久坐不動的","A sedentary lifestyle can lead to back problems.","久坐不動的生活方式可能會導致背痛。",2],
            ["spontaneous","adjective","/spɑnˈteɪniəs/","臨時起意的","We took a spontaneous trip to the beach on Sunday.","我們星期天臨時起意去了海邊。",2],
            ["inconvenience","noun","/ˌɪnkənˈvinjəns/","不便","The elevator repair caused some inconvenience for residents.","電梯維修給住戶帶來了一些不便。",2],
            ["tedious","adjective","/ˈtidiəs/","冗長乏味的","Ironing shirts is a tedious task.","燙襯衫是件冗長乏味的工作。",2],
            ["diligent","adjective","/ˈdɪlədʒənt/","勤奮的","She is diligent about cleaning the house every Saturday.","她每週六都很勤快地打掃家裡。",2],
            ["leisure","noun","/ˈliʒər/","閒暇","I like to read novels in my leisure time.","我喜歡在閒暇時間讀小說。",2],
            ["cherish","verb","/ˈtʃɛrɪʃ/","珍惜","I cherish the quiet evenings with my family.","我很珍惜和家人一起度過的寧靜夜晚。",2],
            ["quotidian","adjective","/kwoʊˈtɪdiən/","日常的","The film finds beauty in quotidian moments like washing dishes.","這部電影在洗碗這類日常片刻中發現美。",3],
            ["slovenly","adjective","/ˈslʌvənli/","邋遢的","His slovenly habits annoyed his tidy roommate.","他邋遢的習慣讓愛乾淨的室友很受不了。",3],
            ["sundry","adjective","/ˈsʌndri/","各式各樣的","The drawer was full of sundry items like keys and batteries.","抽屜裡塞滿了鑰匙、電池等各式雜物。",3],
            ["somnolent","adjective","/ˈsɑmnələnt/","昏昏欲睡的","The warm room and soft music made everyone somnolent.","溫暖的房間和輕柔的音樂讓大家昏昏欲睡。",3],
            ["fastidious","adjective","/fæˈstɪdiəs/","挑剔講究的","He is fastidious about folding his clothes perfectly.","他對衣服要摺得完美這件事非常講究。",3],
            ["penchant","noun","/ˈpɛntʃənt/","偏好","She has a penchant for long walks after dinner.","她特別喜歡在晚餐後散步很久。",3],
            ["ennui","noun","/ɑnˈwi/","倦怠","A sense of ennui crept in after weeks of staying home.","在家待了好幾週後，一股倦怠感悄悄襲來。",3],
            ["dawdle","verb","/ˈdɔdəl/","磨蹭","Don't dawdle, or we'll miss the bus.","別再磨蹭了，不然我們會錯過公車。",3],
            ["serendipity","noun","/ˌsɛrənˈdɪpəti/","意外的驚喜","By pure serendipity, I met my old friend at the market.","純屬巧合，我在市場遇到了老朋友。",3],
            ["insouciant","adjective","/ɪnˈsusiənt/","滿不在乎的","He gave an insouciant shrug when the rent was due.","房租到期時，他只是滿不在乎地聳聳肩。",3],
        ],
        food: [
            ["palatable","adjective","/ˈpælətəbəl/","可口的","The soup was barely palatable without salt.","這碗湯沒加鹽，勉強才吃得下去。",2],
            ["aroma","noun","/əˈroʊmə/","香氣","The aroma of fresh bread filled the kitchen.","剛出爐的麵包香氣瀰漫整個廚房。",2],
            ["marinate","verb","/ˈmærəˌneɪt/","醃漬","Marinate the chicken in soy sauce for two hours.","把雞肉用醬油醃兩個小時。",2],
            ["culinary","adjective","/ˈkʌləˌnɛri/","烹飪的","Taipei is famous for its culinary variety.","台北以多元的美食聞名。",2],
            ["pantry","noun","/ˈpæntri/","食物儲藏室","We keep canned food and rice in the pantry.","我們把罐頭和米放在食物儲藏室裡。",2],
            ["skewer","noun","/ˈskjuər/","烤肉串籤","Put the shrimp and peppers on a skewer before grilling.","烤之前先把蝦子和青椒串在籤上。",2],
            ["staple","noun","/ˈsteɪpəl/","主食","Rice is a staple in most Asian homes.","米飯是大多數亞洲家庭的主食。",2],
            ["wholesome","adjective","/ˈhoʊlsəm/","有益健康的","She cooks wholesome meals with lots of vegetables.","她會煮加了很多蔬菜、有益健康的餐點。",2],
            ["simmer","verb","/ˈsɪmər/","小火燉煮","Let the beef soup simmer for an hour.","讓牛肉湯用小火燉一個小時。",2],
            ["indulge","verb","/ɪnˈdʌldʒ/","盡情享受","On weekends I indulge in a big bowl of ice cream.","週末我會盡情享用一大碗冰淇淋。",2],
            ["tangy","adjective","/ˈtæŋi/","酸香濃郁的","This tangy plum juice is perfect on a hot day.","這杯酸香的酸梅汁最適合大熱天喝。",2],
            ["utensil","noun","/juˈtɛnsəl/","餐具","Chopsticks are the most common eating utensil in Taiwan.","筷子是台灣最常見的餐具。",2],
            ["calorie","noun","/ˈkæləri/","卡路里","When you are on a diet, every calorie counts.","節食的時候，每一卡熱量都很重要。",2],
            ["devour","verb","/dɪˈvaʊər/","狼吞虎嚥","The hungry boys devour a whole pizza in minutes.","那群餓壞的男孩幾分鐘就把一整個披薩吃光。",2],
            ["additive","noun","/ˈædətɪv/","添加物","This sauce contains no artificial additive.","這款醬料不含任何人工添加物。",2],
            ["gastronomy","noun","/ɡæˈstrɑnəmi/","美食學","The city is a center of French gastronomy.","這座城市是法國美食文化的重鎮。",3],
            ["succulent","adjective","/ˈsʌkjələnt/","鮮嫩多汁的","The roast pork was tender and succulent.","烤豬肉又嫩又多汁。",3],
            ["epicure","noun","/ˈɛpɪˌkjʊr/","美食家","As an epicure, he travels just to try new restaurants.","身為美食家，他專程旅行只為嘗試新餐廳。",3],
            ["abstemious","adjective","/æbˈstimiəs/","飲食節制的","She is abstemious and rarely drinks alcohol.","她飲食很節制，幾乎不喝酒。",3],
            ["piquant","adjective","/ˈpikənt/","辛辣開胃的","The salad has a piquant lemon and chili dressing.","這道沙拉淋上了辛辣開胃的檸檬辣椒醬。",3],
            ["gluttony","noun","/ˈɡlʌtəni/","暴飲暴食","The buffet turned our dinner into an act of gluttony.","吃到飽讓我們的晚餐變成一場暴飲暴食。",3],
            ["satiate","verb","/ˈseɪʃiˌeɪt/","使飽足","One small bowl of rice won't satiate him.","一小碗飯根本填不飽他。",3],
            ["delectable","adjective","/dɪˈlɛktəbəl/","美味可口的","The bakery sells delectable pineapple cakes.","這家烘焙坊賣美味可口的鳳梨酥。",3],
            ["decant","verb","/dɪˈkænt/","倒出醒酒","The waiter will decant the wine before serving it.","服務生會先把酒倒入醒酒瓶再上桌。",3],
            ["provenance","noun","/ˈprɑvənəns/","產地來源","The menu lists the provenance of every ingredient.","菜單列出了每樣食材的產地來源。",3],
        ],
        travel: [
            ["wanderlust","noun","/ˈwɑndərˌlʌst/","旅行癖","Her wanderlust has taken her to over thirty countries.","她對旅行的渴望帶她走過三十多個國家。",2],
            ["transit","noun","/ˈtrænzɪt/","大眾運輸","Public transit in Taipei is fast and cheap.","台北的大眾運輸既快速又便宜。",2],
            ["embassy","noun","/ˈɛmbəsi/","大使館","If you lose your passport abroad, contact your embassy.","如果在國外弄丟護照，要聯絡你們國家的大使館。",2],
            ["lodging","noun","/ˈlɑdʒɪŋ/","住宿","Lodging near the train station is usually more expensive.","火車站附近的住宿通常比較貴。",2],
            ["expedition","noun","/ˌɛkspəˈdɪʃən/","探險之旅","They joined an expedition to the South Pole.","他們參加了一趟南極探險之旅。",2],
            ["voyage","noun","/ˈvɔɪɪdʒ/","航行","The voyage from Keelung to Matsu takes about eight hours.","從基隆到馬祖的航程大約要八個小時。",2],
            ["scenic","adjective","/ˈsinɪk/","風景優美的","We took the scenic route along the east coast.","我們沿著東海岸走風景優美的路線。",2],
            ["hospitality","noun","/ˌhɑspəˈtæləti/","好客","We were moved by the warm hospitality of the locals.","當地人熱情好客，讓我們很感動。",2],
            ["venture","verb","/ˈvɛntʃər/","冒險前往","Few tourists venture beyond the city center.","很少有遊客敢冒險走出市中心。",2],
            ["compass","noun","/ˈkʌmpəs/","指南針","Bring a compass in case your phone loses signal.","帶個指南針，以防手機沒訊號。",2],
            ["immigration","noun","/ˌɪməˈɡreɪʃən/","入境審查","The line at immigration took almost an hour.","排隊通過入境審查花了將近一小時。",2],
            ["nomad","noun","/ˈnoʊmæd/","四處漂泊者","As a digital nomad, she works from a different city each month.","身為數位遊牧族，她每個月都在不同城市工作。",2],
            ["terrain","noun","/təˈreɪn/","地形","The rocky terrain made the hike very slow.","崎嶇的岩石地形讓健行進度很慢。",2],
            ["pilgrimage","noun","/ˈpɪlɡrəmɪdʒ/","朝聖之旅","Every year thousands join the pilgrimage to the temple.","每年都有成千上萬人參加前往那座廟的朝聖之旅。",2],
            ["exotic","adjective","/ɪɡˈzɑtɪk/","異國風情的","The market sells exotic fruits from Southeast Asia.","這個市場販售來自東南亞的異國水果。",2],
            ["peripatetic","adjective","/ˌpɛrəpəˈtɛtɪk/","四處遊歷的","The writer led a peripatetic life, never staying anywhere long.","那位作家四處遊歷，從不在一個地方久留。",3],
            ["sojourn","noun","/ˈsoʊdʒɜrn/","短暫停留","After a brief sojourn in Kyoto, we flew home.","在京都短暫停留後，我們就飛回家了。",3],
            ["odyssey","noun","/ˈɑdəsi/","漫長旅程","Getting to the island was an odyssey of buses and boats.","前往那座島是一趟換搭公車和船的漫長旅程。",3],
            ["cosmopolitan","adjective","/ˌkɑzməˈpɑlətən/","國際化的","Singapore is a cosmopolitan city with many cultures.","新加坡是個融合多元文化的國際都市。",3],
            ["hinterland","noun","/ˈhɪntərˌlænd/","內陸偏遠地區","The tour leaves the coast and heads into the hinterland.","這趟行程離開海岸，深入內陸偏遠地區。",3],
            ["traverse","verb","/trəˈvɜrs/","橫越","It takes five days to traverse the desert on foot.","徒步橫越這片沙漠需要五天。",3],
            ["xenophobia","noun","/ˌzɛnəˈfoʊbiə/","仇外心理","Travel can help people overcome xenophobia.","旅行能幫助人們克服排外心理。",3],
            ["vagabond","noun","/ˈvæɡəˌbɑnd/","流浪者","He spent his twenties as a vagabond in Europe.","他二十幾歲時在歐洲當個流浪者。",3],
            ["idyllic","adjective","/aɪˈdɪlɪk/","田園詩般的","We rented a cottage in an idyllic valley.","我們在一座如詩如畫的山谷租了一間小屋。",3],
            ["acclimatize","verb","/əˈklaɪməˌtaɪz/","適應水土","Climbers need a few days to acclimatize to the altitude.","登山者需要幾天來適應高海拔。",3],
        ],
        shop: [
            ["storefront","noun","/ˈstɔrˌfrʌnt/","店面","The bakery has a bright red storefront on the corner.","那家麵包店在街角有個亮紅色的店面。",2],
            ["consumer","noun","/kənˈsumər/","消費者","Every consumer has the right to a safe product.","每位消費者都有權買到安全的商品。",2],
            ["barcode","noun","/ˈbɑrˌkoʊd/","條碼","The cashier scanned the barcode on each item.","收銀員掃描了每件商品上的條碼。",2],
            ["rummage","verb","/ˈrʌmɪdʒ/","翻找","Shoppers rummage through the sale bins for good deals.","購物者在特價籃裡翻找划算的好物。",2],
            ["genuine","adjective","/ˈdʒɛnjuɪn/","真正的","Is this bag made of genuine leather?","這個包包是真皮的嗎？",2],
            ["bulk","noun","/bʌlk/","大量","Buying rice in bulk saves money.","大量購買米比較省錢。",2],
            ["voucher","noun","/ˈvaʊtʃər/","禮券","I got a gift voucher for the department store.","我拿到一張百貨公司的禮券。",2],
            ["overpriced","adjective","/ˌoʊvərˈpraɪst/","定價過高的","The snacks at the airport are overpriced.","機場的零食定價太高了。",2],
            ["durable","adjective","/ˈdʊrəbəl/","耐用的","These hiking boots are light but durable.","這雙登山鞋輕巧又耐用。",2],
            ["commodity","noun","/kəˈmɑdəti/","商品","Coffee is a major commodity traded around the world.","咖啡是全球大量交易的重要商品。",2],
            ["wholesale","noun","/ˈhoʊlˌseɪl/","批發","The shop buys its clothes at wholesale and sells them online.","這家店以批發價進貨，再上網販售。",2],
            ["affordable","adjective","/əˈfɔrdəbəl/","負擔得起的","The store offers stylish but affordable furniture.","這家店提供時尚又平價的家具。",2],
            ["vendor","noun","/ˈvɛndər/","攤販","The vendor gave me an extra fish ball for free.","攤販免費多送我一顆魚丸。",2],
            ["lavish","adjective","/ˈlævɪʃ/","奢華的","They threw a lavish party at a five-star hotel.","他們在五星級飯店辦了一場奢華派對。",2],
            ["endorse","verb","/ɪnˈdɔrs/","代言","Many athletes endorse sports drinks on TV.","許多運動員在電視上代言運動飲料。",2],
            ["extravagant","adjective","/ɪkˈstrævəɡənt/","揮霍的","Buying three new phones in a year is extravagant.","一年買三支新手機實在太揮霍了。",3],
            ["emporium","noun","/ɛmˈpɔriəm/","大商場","The old emporium sells everything from tea to toys.","這家老字號大商場從茶葉到玩具什麼都賣。",3],
            ["connoisseur","noun","/ˌkɑnəˈsɜr/","鑑賞家","He is a connoisseur of fine watches.","他是名錶鑑賞家。",3],
            ["caveat","noun","/ˈkæviˌɑt/","附帶警告","The deal is great, with one caveat: no returns.","這筆交易很划算，但有個但書：不能退貨。",3],
            ["frivolous","adjective","/ˈfrɪvələs/","無謂的","She stopped spending money on frivolous things.","她不再把錢花在無謂的東西上。",3],
            ["consumerism","noun","/kənˈsuməˌrɪzəm/","消費主義","The documentary criticizes modern consumerism.","這部紀錄片批判現代的消費主義。",3],
            ["spendthrift","noun","/ˈspɛndˌθrɪft/","揮金如土者","He was a spendthrift who never saved a dollar.","他是個揮金如土的人，從沒存過一塊錢。",3],
            ["pecuniary","adjective","/pɪˈkjuniˌɛri/","金錢上的","The store offered pecuniary compensation for the damaged goods.","店家針對損壞的商品提供金錢賠償。",3],
            ["hawker","noun","/ˈhɔkər/","沿街小販","A hawker was selling roasted sweet potatoes on the corner.","一位小販在街角賣烤地瓜。",3],
            ["exorbitant","adjective","/ɪɡˈzɔrbətənt/","過高的","The hotel charges exorbitant prices for minibar drinks.","這家飯店迷你吧的飲料價格貴得離譜。",3],
        ],
        school: [
            ["transcript","noun","/ˈtrænˌskrɪpt/","成績單","You need to send your transcript with the application.","你申請時需要附上成績單。",2],
            ["discipline","noun","/ˈdɪsəplɪn/","紀律","Good study habits require discipline.","良好的讀書習慣需要自律。",2],
            ["mentor","noun","/ˈmɛnˌtɔr/","導師","My mentor helped me choose a university.","我的導師幫我挑選大學。",2],
            ["literacy","noun","/ˈlɪtərəsi/","讀寫能力","The program aims to improve children's literacy.","這個計畫旨在提升兒童的讀寫能力。",2],
            ["elective","noun","/ɪˈlɛktɪv/","選修課","I took photography as an elective this semester.","我這學期選修了攝影課。",2],
            ["rubric","noun","/ˈrubrɪk/","評分標準","The teacher shared the rubric before we wrote the essay.","老師在我們寫作文前公布了評分標準。",2],
            ["articulate","adjective","/ɑrˈtɪkjələt/","表達清楚的","She is an articulate speaker who explains ideas clearly.","她口齒清晰，能把想法解釋得很清楚。",2],
            ["dropout","noun","/ˈdrɑpˌaʊt/","輟學生","The school offers support to every dropout who wants to return.","學校為每位想復學的輟學生提供協助。",2],
            ["compulsory","adjective","/kəmˈpʌlsəri/","義務的","Physical education is compulsory in high school.","體育課在高中是必修的。",2],
            ["peer","noun","/pɪr/","同儕","Each student gets feedback from a peer before revising.","每位學生在修改前都會先得到同學的回饋。",2],
            ["syllabus","noun","/ˈsɪləbəs/","課程大綱","Check the syllabus for the exam dates.","查看課程大綱裡的考試日期。",2],
            ["assessment","noun","/əˈsɛsmənt/","評量","The final assessment includes a presentation.","期末評量包含一場口頭報告。",2],
            ["cram","verb","/kræm/","臨時抱佛腳","Many students cram the night before the exam.","很多學生在考前一晚臨時抱佛腳。",2],
            ["commencement","noun","/kəˈmɛnsmənt/","畢業典禮","Our parents flew in to attend the commencement ceremony.","我們的父母搭飛機來參加畢業典禮。",2],
            ["alumnus","noun","/əˈlʌmnəs/","校友","He is a proud alumnus of National Taiwan University.","他是以台大為傲的校友。",2],
            ["pedagogy","noun","/ˈpɛdəˌɡoʊdʒi/","教學法","Modern pedagogy focuses on active learning.","現代教學法著重主動學習。",3],
            ["erudite","adjective","/ˈɛrjəˌdaɪt/","博學的","The erudite professor can quote poems in five languages.","那位博學的教授能用五種語言引述詩句。",3],
            ["truant","noun","/ˈtruənt/","逃學者","The truant was found playing games at an internet cafe.","那名逃學的學生被發現在網咖打電動。",3],
            ["matriculate","verb","/məˈtrɪkjəˌleɪt/","註冊入學","Students must matriculate before the semester begins.","學生必須在學期開始前完成註冊入學。",3],
            ["valedictorian","noun","/ˌvælədɪkˈtɔriən/","畢業生致詞代表","The valedictorian gave a moving speech at graduation.","畢業生致詞代表在畢業典禮上發表了感人的演說。",3],
            ["didactic","adjective","/daɪˈdæktɪk/","說教的","The story is too didactic for older readers.","這個故事對年紀較大的讀者來說太說教了。",3],
            ["rote","noun","/roʊt/","死記硬背","Learning by rote won't help you solve new problems.","死記硬背無法幫你解決新問題。",3],
            ["autodidact","noun","/ˌɔtoʊˈdaɪdækt/","自學者","As an autodidact, she learned coding from online videos.","身為自學者，她靠線上影片學會寫程式。",3],
            ["tenure","noun","/ˈtɛnjər/","終身職","The professor finally received tenure after ten years.","那位教授十年後終於取得終身職。",3],
            ["recalcitrant","adjective","/rɪˈkælsɪtrənt/","頑抗不聽話的","The teacher tried a new approach with recalcitrant students.","老師對那些不受教的學生嘗試了新方法。",3],
        ],
        work: [
            ["stakeholder","noun","/ˈsteɪkˌhoʊldər/","利害關係人","We need to consult every stakeholder before changing the plan.","改變計畫之前，我們需要諮詢每一位利害關係人。",2],
            ["benchmark","noun","/ˈbɛntʃˌmɑrk/","基準","Last year's sales figures serve as a benchmark for this year.","去年的銷售數字是今年的比較基準。",2],
            ["consensus","noun","/kənˈsɛnsəs/","共識","The board finally reached a consensus on the new budget.","董事會終於對新預算達成了共識。",2],
            ["liability","noun","/ˌlaɪəˈbɪləti/","法律責任","The company accepted liability for the damaged goods.","公司承擔了貨物損壞的責任。",2],
            ["quota","noun","/ˈkwoʊtə/","配額","Each salesperson has a monthly quota to meet.","每位業務員都有每月必須達成的業績配額。",2],
            ["procurement","noun","/proʊˈkjʊrmənt/","採購","The procurement team is comparing quotes from three suppliers.","採購團隊正在比較三家供應商的報價。",2],
            ["logistics","noun","/loʊˈdʒɪstɪks/","物流","Good logistics can cut delivery times in half.","良好的物流可以讓送貨時間減半。",2],
            ["turnover","noun","/ˈtɝnˌoʊvər/","人員流動率","High staff turnover is costly for small businesses.","員工流動率高對小公司來說代價很大。",2],
            ["workload","noun","/ˈwɝkˌloʊd/","工作量","My workload doubles every December.","我的工作量每年十二月都會加倍。",2],
            ["prioritize","verb","/praɪˈɔrəˌtaɪz/","排定優先順序","You should prioritize the tasks that affect customers most.","你應該優先處理對客戶影響最大的工作。",2],
            ["feasible","adjective","/ˈfizəbəl/","可行的","Is it feasible to finish the project by Friday?","在星期五前完成這個專案可行嗎？",2],
            ["collaborate","verb","/kəˈlæbəˌreɪt/","合作","Our designers collaborate closely with the engineers.","我們的設計師和工程師密切合作。",2],
            ["initiative","noun","/ɪˈnɪʃətɪv/","主動性","She took the initiative and organized the training herself.","她主動自己籌辦了這場訓練。",2],
            ["subsidiary","noun","/səbˈsɪdiˌɛri/","子公司","The firm opened a subsidiary in Vietnam last spring.","這家公司去年春天在越南成立了一家子公司。",2],
            ["appraisal","noun","/əˈpreɪzəl/","績效考核","My annual appraisal is scheduled for next Monday.","我的年度績效考核排在下星期一。",2],
            ["remuneration","noun","/rɪˌmjunəˈreɪʃən/","報酬","The job offers generous remuneration and flexible hours.","這份工作提供優渥的報酬和彈性工時。",3],
            ["synergy","noun","/ˈsɪnərdʒi/","綜效","The merger created real synergy between the two sales teams.","這次合併讓兩個業務團隊產生了真正的綜效。",3],
            ["acumen","noun","/əˈkjumən/","敏銳眼光","Her business acumen turned a tiny shop into a national chain.","她的商業敏銳度讓一間小店變成了全國連鎖。",3],
            ["bureaucracy","noun","/bjʊˈrɑkrəsi/","官僚體制","Endless bureaucracy slowed down the approval process.","沒完沒了的官僚程序拖慢了審核流程。",3],
            ["headhunt","verb","/ˈhɛdˌhʌnt/","挖角","A rival firm tried to headhunt our best engineer.","一家競爭對手公司試圖挖角我們最優秀的工程師。",3],
            ["conglomerate","noun","/kənˈɡlɑmərət/","企業集團","The conglomerate owns hotels, banks, and a shipping line.","這個企業集團擁有飯店、銀行和一家航運公司。",3],
            ["austerity","noun","/ɔˈstɛrəti/","緊縮政策","The company introduced austerity measures after the losses.","公司在虧損後推出了撙節措施。",3],
            ["lucrative","adjective","/ˈlukrətɪv/","獲利豐厚的","He left a lucrative job in finance to become a teacher.","他離開了金融業高薪的工作去當老師。",3],
            ["fiduciary","adjective","/fɪˈduʃiˌɛri/","受託的","Directors have a fiduciary duty to act in the shareholders' interest.","董事負有為股東利益行事的受託義務。",3],
            ["arbitrate","verb","/ˈɑrbəˌtreɪt/","仲裁","An independent expert was hired to arbitrate the dispute.","他們聘請了一位獨立專家來仲裁這場糾紛。",3],
        ],
        health: [
            ["cholesterol","noun","/kəˈlɛstəˌrɔl/","膽固醇","Fried food can raise your cholesterol levels.","油炸食物可能會提高你的膽固醇。",2],
            ["cardiovascular","adjective","/ˌkɑrdioʊˈvæskjələr/","心血管的","Swimming is excellent for cardiovascular health.","游泳對心血管健康非常有益。",2],
            ["inflammation","noun","/ˌɪnfləˈmeɪʃən/","發炎","Ice can reduce inflammation around a sprained ankle.","冰敷可以減輕扭傷腳踝周圍的發炎。",2],
            ["antibiotic","noun","/ˌæntibaɪˈɑtɪk/","抗生素","The doctor said an antibiotic won't help with a viral cold.","醫生說抗生素對病毒引起的感冒沒有幫助。",2],
            ["transplant","noun","/ˈtrænsˌplænt/","器官移植","He has been waiting two years for a kidney transplant.","他已經等腎臟移植等了兩年。",2],
            ["rehabilitation","noun","/ˌrihəˌbɪləˈteɪʃən/","復健","After knee surgery, he spent months in rehabilitation.","膝蓋手術後，他花了好幾個月做復健。",2],
            ["contagious","adjective","/kənˈteɪdʒəs/","有傳染性的","Stay home if you're still contagious.","如果你還有傳染力，就待在家裡。",2],
            ["fracture","noun","/ˈfræktʃər/","骨折","The X-ray showed a small fracture in her wrist.","X 光片顯示她的手腕有輕微骨折。",2],
            ["obesity","noun","/oʊˈbisəti/","肥胖症","Sugary drinks are a major cause of childhood obesity.","含糖飲料是兒童肥胖的主要原因之一。",2],
            ["diabetes","noun","/ˌdaɪəˈbitiz/","糖尿病","People with diabetes need to watch their sugar intake.","糖尿病患者需要注意糖分攝取。",2],
            ["placebo","noun","/pləˈsiboʊ/","安慰劑","Half the patients were given a placebo instead of the drug.","一半的病人拿到的是安慰劑而不是藥物。",2],
            ["relapse","noun","/ˈriˌlæps/","復發","Getting enough rest can help prevent a relapse.","充分休息有助於預防復發。",2],
            ["epidemic","noun","/ˌɛpəˈdɛmɪk/","流行病","The city struggled to control the flu epidemic.","這座城市努力控制流感疫情。",2],
            ["anatomy","noun","/əˈnætəmi/","人體構造","Medical students spend their first year studying anatomy.","醫學系學生第一年都在學習解剖學。",2],
            ["paralysis","noun","/pəˈræləsəs/","癱瘓","The accident left him with paralysis in both legs.","那場意外讓他雙腿癱瘓。",2],
            ["prognosis","noun","/prɑɡˈnoʊsɪs/","預後","Thanks to early treatment, her prognosis is very good.","多虧了及早治療，她的預後非常好。",3],
            ["benign","adjective","/bɪˈnaɪn/","良性的","Luckily, the lump turned out to be benign.","幸好那個腫塊結果是良性的。",3],
            ["lethargic","adjective","/ləˈθɑrdʒɪk/","無精打采的","The heat made everyone feel lethargic all afternoon.","炎熱的天氣讓大家整個下午都無精打采。",3],
            ["ailment","noun","/ˈeɪlmənt/","小病痛","Grandma has a remedy for every minor ailment.","奶奶對每一種小病痛都有偏方。",3],
            ["convalesce","verb","/ˌkɑnvəˈlɛs/","療養康復","She went to the countryside to convalesce after the operation.","手術後她到鄉下去休養康復。",3],
            ["malignant","adjective","/məˈlɪɡnənt/","惡性的","Doctors removed the malignant tumor before it could spread.","醫生在惡性腫瘤擴散之前把它切除了。",3],
            ["salubrious","adjective","/səˈlubriəs/","有益健康的","The mountain town is famous for its salubrious air.","這座山城以有益健康的空氣聞名。",3],
            ["pathogen","noun","/ˈpæθədʒən/","病原體","Scientists identified the pathogen responsible for the outbreak.","科學家找出了造成這次疫情爆發的病原體。",3],
            ["atrophy","verb","/ˈætrəfi/","萎縮","Muscles begin to atrophy if they aren't used for weeks.","肌肉如果好幾週不用就會開始萎縮。",3],
            ["hypochondriac","noun","/ˌhaɪpəˈkɑndriˌæk/","疑病症患者","He's such a hypochondriac that every cough worries him.","他是個疑病症患者，每次咳嗽都讓他擔心不已。",3],
        ],
        tech: [
            ["processor","noun","/ˈprɑˌsɛsər/","處理器","This laptop has a faster processor than my old one.","這台筆電的處理器比我舊的那台快。",2],
            ["firmware","noun","/ˈfɝmˌwɛr/","韌體","Update the router's firmware to fix the security flaw.","更新路由器的韌體來修補這個安全漏洞。",2],
            ["prototype","noun","/ˈproʊtəˌtaɪp/","原型","The team built a working prototype in just two weeks.","團隊只花兩週就做出了可運作的原型。",2],
            ["cybersecurity","noun","/ˌsaɪbərsɪˈkjʊrəti/","資訊安全","Banks spend millions on cybersecurity every year.","銀行每年在資訊安全上花費數百萬。",2],
            ["phishing","noun","/ˈfɪʃɪŋ/","網路釣魚","Never click links in phishing emails that ask for your password.","千萬別點網路釣魚信件中要你輸入密碼的連結。",2],
            ["intuitive","adjective","/ɪnˈtuətɪv/","直覺好用的","The new app has an intuitive design that needs no manual.","這款新應用程式設計直覺，不需要看說明書。",2],
            ["semiconductor","noun","/ˌsɛmikənˈdʌktər/","半導體","Taiwan is a world leader in semiconductor manufacturing.","台灣是全球半導體製造的領導者。",2],
            ["configure","verb","/kənˈfɪɡjər/","設定","It took an hour to configure the new server.","設定這台新伺服器花了一個小時。",2],
            ["redundant","adjective","/rɪˈdʌndənt/","多餘的","Delete any redundant files to free up space.","刪除所有多餘的檔案來騰出空間。",2],
            ["simulate","verb","/ˈsɪmjəˌleɪt/","模擬","Pilots use computers to simulate emergency landings.","飛行員用電腦模擬緊急降落。",2],
            ["integrate","verb","/ˈɪntəˌɡreɪt/","整合","We plan to integrate the payment system into our website.","我們打算把付款系統整合到網站裡。",2],
            ["scalable","adjective","/ˈskeɪləbəl/","可擴充的","Cloud services offer a scalable solution for growing startups.","雲端服務為成長中的新創公司提供可擴充的方案。",2],
            ["synchronize","verb","/ˈsɪŋkrəˌnaɪz/","同步","My phone and laptop synchronize my calendar automatically.","我的手機和筆電會自動同步行事曆。",2],
            ["interactive","adjective","/ˌɪntərˈæktɪv/","互動式的","The museum has an interactive map that kids love.","博物館有一張孩子們很喜歡的互動式地圖。",2],
            ["debug","verb","/diˈbʌɡ/","除錯","It took me all night to debug the program.","我花了一整晚替這支程式除錯。",2],
            ["ubiquitous","adjective","/juˈbɪkwətəs/","無所不在的","Smartphones have become ubiquitous in modern life.","智慧型手機在現代生活中已經無所不在。",3],
            ["proprietary","adjective","/prəˈpraɪəˌtɛri/","專有的","The company refuses to share its proprietary software.","這家公司拒絕分享它的專有軟體。",3],
            ["obfuscate","verb","/ˈɑbfəˌskeɪt/","混淆","Developers obfuscate their code to stop others from copying it.","開發者會混淆程式碼，以防止別人抄襲。",3],
            ["heuristic","noun","/hjʊˈrɪstɪk/","經驗法則","The search engine uses a simple heuristic to rank results.","這個搜尋引擎用一套簡單的經驗法則來排序結果。",3],
            ["iterate","verb","/ˈɪtəˌreɪt/","反覆改進","We release early and iterate based on user feedback.","我們提早發布，再根據使用者回饋反覆改進。",3],
            ["decentralized","adjective","/diˈsɛntrəˌlaɪzd/","去中心化的","A decentralized network has no single point of failure.","去中心化的網路沒有單一故障點。",3],
            ["extrapolate","verb","/ɪkˈstræpəˌleɪt/","推斷","It's risky to extrapolate long-term trends from one month of data.","只用一個月的資料推斷長期趨勢是有風險的。",3],
            ["cryptography","noun","/krɪpˈtɑɡrəfi/","密碼學","Online banking relies on strong cryptography.","網路銀行仰賴強大的密碼學技術。",3],
            ["disruptive","adjective","/dɪsˈrʌptɪv/","顛覆性的","Streaming was a disruptive technology for the music industry.","串流對音樂產業來說是一項顛覆性的技術。",3],
            ["deprecate","verb","/ˈdɛprəˌkeɪt/","棄用","The developers plan to deprecate the old version next year.","開發者計畫明年停用舊版本。",3],
        ],
        feel: [
            ["resilient","adjective","/rɪˈzɪljənt/","有韌性的","Children are often more resilient than adults expect.","孩子往往比大人想像的更有韌性。",2],
            ["empathy","noun","/ˈɛmpəθi/","同理心","Good nurses show empathy toward frightened patients.","好的護理師會對害怕的病人展現同理心。",2],
            ["arrogant","adjective","/ˈærəɡənt/","傲慢的","His arrogant attitude annoyed the whole team.","他傲慢的態度惹惱了整個團隊。",2],
            ["melancholy","noun","/ˈmɛlənˌkɑli/","憂鬱","A quiet melancholy came over her as autumn arrived.","秋天到來時，一股淡淡的憂鬱籠罩著她。",2],
            ["assertive","adjective","/əˈsɝtɪv/","果斷自信的","Being assertive helps you say no without feeling guilty.","態度果斷能幫你拒絕別人而不感到內疚。",2],
            ["sentimental","adjective","/ˌsɛntəˈmɛntəl/","多愁善感的","She gets sentimental whenever she looks at old photos.","她每次看舊照片都會變得多愁善感。",2],
            ["conscientious","adjective","/ˌkɑnʃiˈɛnʃəs/","認真負責的","She is a conscientious worker who never misses a detail.","她是個認真負責的員工，從不遺漏任何細節。",2],
            ["resentment","noun","/rɪˈzɛntmənt/","怨恨","Years of unfair treatment filled him with resentment.","多年的不公平待遇讓他心中充滿怨恨。",2],
            ["candid","adjective","/ˈkændɪd/","坦率的","Thank you for being so candid about your concerns.","謝謝你這麼坦率地說出你的顧慮。",2],
            ["introverted","adjective","/ˈɪntrəˌvɝtɪd/","內向的","Introverted people often recharge by spending time alone.","內向的人常靠獨處來恢復能量。",2],
            ["apprehensive","adjective","/ˌæprɪˈhɛnsɪv/","憂慮不安的","I felt apprehensive about my first day at the new job.","我對新工作的第一天感到忐忑不安。",2],
            ["gullible","adjective","/ˈɡʌləbəl/","容易受騙的","Scammers target gullible people with fake prizes.","詐騙集團用假獎品鎖定容易受騙的人。",2],
            ["tolerant","adjective","/ˈtɑlərənt/","寬容的","A tolerant society accepts people with different beliefs.","寬容的社會能接納不同信仰的人。",2],
            ["cynical","adjective","/ˈsɪnɪkəl/","憤世嫉俗的","After so many broken promises, voters have grown cynical.","在這麼多承諾跳票之後，選民變得憤世嫉俗。",2],
            ["euphoria","noun","/juˈfɔriə/","狂喜","The fans were in a state of euphoria after the victory.","勝利之後，球迷們陷入一片狂喜。",2],
            ["ambivalent","adjective","/æmˈbɪvələnt/","心情矛盾的","I'm ambivalent about moving abroad for work.","對於出國工作這件事，我的心情很矛盾。",3],
            ["magnanimous","adjective","/mæɡˈnænəməs/","寬宏大量的","She was magnanimous in victory and praised her opponent.","她勝而不驕，寬宏大量地稱讚對手。",3],
            ["petulant","adjective","/ˈpɛtʃələnt/","任性易怒的","The petulant child refused to eat anything green.","那個任性的孩子拒絕吃任何綠色的東西。",3],
            ["complacent","adjective","/kəmˈpleɪsənt/","自滿的","Don't become complacent just because you won once.","別因為贏了一次就自滿。",3],
            ["stoic","adjective","/ˈstoʊɪk/","堅忍不拔的","He remained stoic throughout the long, painful recovery.","在漫長又痛苦的復原期間，他始終堅忍不拔。",3],
            ["sanguine","adjective","/ˈsæŋɡwɪn/","樂觀自信的","The coach is sanguine about the team's chances this season.","教練對球隊這一季的勝算很樂觀。",3],
            ["obsequious","adjective","/əbˈsikwiəs/","阿諛奉承的","The obsequious assistant agreed with everything the boss said.","那個阿諛奉承的助理對老闆說的每句話都附和。",3],
            ["capricious","adjective","/kəˈprɪʃəs/","反覆無常的","Working for a capricious manager is exhausting.","替一位反覆無常的主管工作讓人筋疲力盡。",3],
            ["equanimity","noun","/ˌikwəˈnɪməti/","沉著鎮定","She faced the bad news with remarkable equanimity.","她以驚人的沉著面對這個壞消息。",3],
            ["diffident","adjective","/ˈdɪfədənt/","缺乏自信的","The diffident student rarely raised her hand in class.","那個缺乏自信的學生很少在課堂上舉手。",3],
        ],
        nature: [
            ["sediment","noun","/ˈsɛdəmənt/","沉積物","The river carries sediment down to the sea.","河流把沉積物帶到海裡。",2],
            ["monsoon","noun","/mɑnˈsun/","季風","The monsoon brings heavy rain to the region every summer.","季風每年夏天都為這個地區帶來豪雨。",2],
            ["migrate","verb","/ˈmaɪˌɡreɪt/","遷徙","Many birds migrate south for the winter.","許多鳥類冬天會往南遷徙。",2],
            ["fertile","adjective","/ˈfɝtəl/","肥沃的","Farmers grow rice in the fertile river plains.","農夫在肥沃的河川平原上種稻。",2],
            ["extinction","noun","/ɪkˈstɪŋkʃən/","滅絕","Hunting pushed the species to the edge of extinction.","獵捕讓這個物種瀕臨滅絕。",2],
            ["renewable","adjective","/rɪˈnuəbəl/","可再生的","Solar and wind are renewable sources of energy.","太陽能和風力是可再生的能源。",2],
            ["contaminate","verb","/kənˈtæməˌneɪt/","汙染","Factory waste can contaminate drinking water.","工廠廢棄物可能會汙染飲用水。",2],
            ["pollinate","verb","/ˈpɑləˌneɪt/","授粉","Bees pollinate many of the crops we eat.","蜜蜂替我們吃的許多農作物授粉。",2],
            ["reservoir","noun","/ˈrɛzərˌvwɑr/","水庫","The reservoir is almost empty after months without rain.","幾個月沒下雨，水庫幾乎見底了。",2],
            ["precipitation","noun","/prɪˌsɪpəˈteɪʃən/","降水量","The region gets very little precipitation in summer.","這個地區夏天的降水量非常少。",2],
            ["hemisphere","noun","/ˈhɛməˌsfɪr/","半球","Seasons are reversed in the Southern Hemisphere.","南半球的季節是相反的。",2],
            ["organism","noun","/ˈɔrɡəˌnɪzəm/","生物體","Every living organism needs water to survive.","每一種生物都需要水才能生存。",2],
            ["toxic","adjective","/ˈtɑksɪk/","有毒的","Some mushrooms are highly toxic to humans.","有些蘑菇對人類有劇毒。",2],
            ["irrigation","noun","/ˌɪrəˈɡeɪʃən/","灌溉","Ancient farmers built canals for irrigation.","古代農民建造運河來灌溉農田。",2],
            ["canopy","noun","/ˈkænəpi/","樹冠層","Monkeys live high up in the rainforest canopy.","猴子生活在雨林高處的樹冠層。",2],
            ["arid","adjective","/ˈærɪd/","乾旱的","Cacti can survive in arid regions with almost no rain.","仙人掌能在幾乎不下雨的乾旱地區生存。",3],
            ["estuary","noun","/ˈɛstʃuˌɛri/","河口","Fresh water meets the sea in the estuary.","淡水在河口與海水交會。",3],
            ["symbiosis","noun","/ˌsɪmbaɪˈoʊsɪs/","共生","Clownfish and sea anemones live in symbiosis.","小丑魚和海葵是共生關係。",3],
            ["deciduous","adjective","/dɪˈsɪdʒuəs/","落葉的","Deciduous trees lose their leaves every autumn.","落葉樹每年秋天都會掉葉子。",3],
            ["verdant","adjective","/ˈvɝdənt/","青翠的","After the rains, the hills turned verdant again.","下過雨後，山丘又變得一片青翠。",3],
            ["pristine","adjective","/ˈprɪˌstin/","原始純淨的","The island's pristine beaches attract divers from around the world.","這座島未受破壞的海灘吸引了世界各地的潛水客。",3],
            ["tundra","noun","/ˈtʌndrə/","凍原","Few trees can grow on the frozen tundra.","冰凍的凍原上幾乎長不出樹。",3],
            ["photosynthesis","noun","/ˌfoʊtoʊˈsɪnθəsɪs/","光合作用","Plants make their own food through photosynthesis.","植物透過光合作用自己製造養分。",3],
            ["inundate","verb","/ˈɪnənˌdeɪt/","淹沒","Heavy rains can inundate low-lying villages within hours.","大雨可能在幾小時內淹沒低窪的村莊。",3],
            ["biodegradable","adjective","/ˌbaɪoʊdɪˈɡreɪdəbəl/","可生物分解的","These biodegradable bags break down in a few months.","這些可生物分解的袋子幾個月內就會分解。",3],
        ],
        home: [
            ["lease","noun","/lis/","租約","We signed a one-year lease on the apartment.","我們簽了一年的公寓租約。",2],
            ["thermostat","noun","/ˈθɜrməˌstæt/","溫度調節器","Turn the thermostat down before you go to bed.","睡前把溫度調節器調低。",2],
            ["cramped","adjective","/kræmpt/","狹窄擁擠的","Our first apartment was dark and cramped.","我們的第一間公寓又暗又擠。",2],
            ["fixture","noun","/ˈfɪkstʃər/","固定設備","The light fixture in the hallway is broken.","走廊的燈具壞了。",2],
            ["housewarming","noun","/ˈhaʊsˌwɔrmɪŋ/","喬遷派對","We are having a housewarming party on Saturday.","我們週六要辦喬遷派對。",2],
            ["maintenance","noun","/ˈmeɪntənəns/","維修保養","The landlord is responsible for maintenance.","房東負責維修保養。",2],
            ["ergonomic","adjective","/ˌɜrɡəˈnɑmɪk/","人體工學的","I bought an ergonomic chair for my home office.","我為家裡的工作角落買了一張人體工學椅。",2],
            ["condominium","noun","/ˌkɑndəˈmɪniəm/","大樓公寓","They moved into a condominium near the park.","他們搬進公園附近的一棟大樓公寓。",2],
            ["domestic","adjective","/dəˈmɛstɪk/","家務的","She shares domestic duties with her husband.","她和丈夫一起分擔家務。",2],
            ["plumbing","noun","/ˈplʌmɪŋ/","水管系統","The plumbing in this old house needs repairs.","這棟老房子的水管需要修理。",2],
            ["residential","adjective","/ˌrɛzɪˈdɛnʃəl/","住宅的","We live in a quiet residential area.","我們住在一個安靜的住宅區。",2],
            ["furnish","verb","/ˈfɜrnɪʃ/","布置家具","It took us a month to furnish the new apartment.","我們花了一個月才把新公寓的家具布置好。",2],
            ["compact","adjective","/kəmˈpækt/","小巧的","The compact kitchen is perfect for one person.","這個小巧的廚房很適合一個人用。",2],
            ["sanitation","noun","/ˌsænɪˈteɪʃən/","衛生設施","Good sanitation helps prevent disease.","良好的衛生設施有助於預防疾病。",2],
            ["mildew","noun","/ˈmɪlˌdu/","黴菌","The bathroom walls were covered in mildew.","浴室的牆壁長滿了黴。",2],
            ["abode","noun","/əˈboʊd/","住處","Welcome to my humble abode.","歡迎光臨寒舍。",3],
            ["austere","adjective","/ɔˈstɪr/","簡樸的","The monk lived in an austere room with only a bed.","那位僧侶住在只有一張床的簡樸房間裡。",3],
            ["dilapidated","adjective","/dɪˈlæpɪˌdeɪtɪd/","破舊失修的","They bought a dilapidated farmhouse and restored it.","他們買下一棟破舊失修的農舍並加以整修。",3],
            ["hearth","noun","/hɑrθ/","爐邊","The family gathered around the hearth on winter nights.","冬夜裡，一家人圍坐在爐火旁。",3],
            ["sublet","verb","/ˈsʌbˌlɛt/","轉租","Can I sublet my room while I'm abroad?","我出國期間可以把房間轉租出去嗎？",3],
            ["heirloom","noun","/ˈɛrˌlum/","傳家寶","This wooden table is a family heirloom.","這張木桌是家族的傳家寶。",3],
            ["nook","noun","/nʊk/","小角落","I turned the space by the window into a reading nook.","我把窗邊的空間改成閱讀小角落。",3],
            ["squalid","adjective","/ˈskwɑlɪd/","骯髒破敗的","The workers lived in squalid conditions.","那些工人住在骯髒破敗的環境裡。",3],
            ["immaculate","adjective","/ɪˈmækjələt/","一塵不染的","She keeps her kitchen immaculate.","她把廚房保持得一塵不染。",3],
            ["eviction","noun","/ɪˈvɪkʃən/","驅逐房客","The tenant received an eviction notice last week.","那位房客上週收到了搬遷驅逐通知。",3],
        ],
        transit: [
            ["infrastructure","noun","/ˈɪnfrəˌstrʌktʃər/","基礎建設","The city is investing heavily in transport infrastructure.","這座城市正大量投資交通基礎建設。",2],
            ["commuter","noun","/kəˈmjutər/","通勤族","Every commuter on the platform looked tired.","月台上每個通勤族看起來都很累。",2],
            ["carriage","noun","/ˈkærɪdʒ/","車廂","The front carriage of the train is usually quieter.","火車前段的車廂通常比較安靜。",2],
            ["diesel","noun","/ˈdizəl/","柴油","The old bus still runs on diesel.","那輛老公車還是用柴油。",2],
            ["curb","noun","/kɜrb/","路緣","Please pull over to the curb.","請把車靠到路邊停下。",2],
            ["motorist","noun","/ˈmoʊtərɪst/","汽車駕駛人","Every motorist must carry a valid license.","每位汽車駕駛人都必須攜帶有效駕照。",2],
            ["suburban","adjective","/səˈbɜrbən/","郊區的","Suburban buses run less often at night.","郊區公車晚上的班次比較少。",2],
            ["overtake","verb","/ˌoʊvərˈteɪk/","超車","Never overtake on a sharp curve.","絕對不要在急彎處超車。",2],
            ["mileage","noun","/ˈmaɪlɪdʒ/","里程數","This used car has very low mileage.","這台二手車的里程數很低。",2],
            ["roundabout","noun","/ˈraʊndəˌbaʊt/","圓環","Take the second exit at the roundabout.","在圓環走第二個出口。",2],
            ["carpool","verb","/ˈkɑrˌpul/","共乘","My coworkers and I carpool to work every day.","我和同事每天共乘上班。",2],
            ["speedometer","noun","/spiˈdɑmətər/","速度表","Keep an eye on the speedometer near schools.","在學校附近要隨時注意速度表。",2],
            ["hybrid","noun","/ˈhaɪbrɪd/","油電混合車","My uncle bought a hybrid to save on gas.","我叔叔買了一台油電車來省油錢。",2],
            ["derail","verb","/diˈreɪl/","出軌","Heavy rain caused the train to derail.","大雨導致火車出軌。",2],
            ["viaduct","noun","/ˈvaɪəˌdʌkt/","高架橋","The train crossed a long viaduct over the valley.","火車越過一座橫跨山谷的長高架橋。",2],
            ["itinerant","adjective","/aɪˈtɪnərənt/","巡迴的","The itinerant salesman traveled from town to town.","那位巡迴推銷員一個城鎮接一個城鎮地跑。",3],
            ["gridlock","noun","/ˈɡrɪdˌlɑk/","交通癱瘓","The accident caused gridlock across downtown.","這場車禍造成整個市中心交通癱瘓。",3],
            ["locomotive","noun","/ˌloʊkəˈmoʊtɪv/","火車頭","The old steam locomotive is now in a museum.","那台老蒸汽火車頭現在放在博物館裡。",3],
            ["vehicular","adjective","/viˈhɪkjələr/","車輛的","Vehicular access to the old town is restricted.","老城區限制車輛進入。",3],
            ["thoroughfare","noun","/ˈθɜroʊˌfɛr/","主要幹道","The main thoroughfare is closed for the parade.","主要幹道因為遊行而封閉。",3],
            ["conveyance","noun","/kənˈveɪəns/","交通工具","The bicycle remains a cheap conveyance for students.","腳踏車仍是學生便宜的交通工具。",3],
            ["jaywalk","verb","/ˈdʒeɪˌwɔk/","違規穿越馬路","It is dangerous to jaywalk on busy streets.","在車多的街上違規穿越馬路很危險。",3],
            ["nautical","adjective","/ˈnɔtɪkəl/","航海的","The captain checked the nautical charts.","船長檢查了航海圖。",3],
            ["velocity","noun","/vəˈlɑsəti/","速度","The train reached a velocity of 300 kilometers per hour.","這列火車達到每小時三百公里的速度。",3],
            ["circuitous","adjective","/sərˈkjuɪtəs/","迂迴的","The driver took a circuitous route to the hotel.","司機繞了一條迂迴的路線去飯店。",3],
        ],
        fun: [
            ["sitcom","noun","/ˈsɪtˌkɑm/","情境喜劇","My favorite sitcom is about six friends in New York.","我最愛的情境喜劇是關於紐約六個朋友的故事。",2],
            ["protagonist","noun","/proʊˈtæɡənɪst/","主角","The protagonist is a young detective.","主角是一名年輕的偵探。",2],
            ["audition","noun","/ɔˈdɪʃən/","試鏡","She went to an audition for a musical.","她去參加一齣音樂劇的試鏡。",2],
            ["dub","verb","/dʌb/","配音","They decided to dub the cartoon into Mandarin.","他們決定把這部卡通配成國語。",2],
            ["applause","noun","/əˈplɔz/","掌聲","The show ended with loud applause.","表演在熱烈的掌聲中結束。",2],
            ["narrative","noun","/ˈnærətɪv/","敘事","The film tells a powerful narrative about family.","這部電影講述了一個關於家庭的動人故事。",2],
            ["cinematic","adjective","/ˌsɪnəˈmætɪk/","電影般的","The game has stunning cinematic scenes.","這款遊戲有令人驚豔的電影級畫面。",2],
            ["matinee","noun","/ˌmætəˈneɪ/","日場","We bought cheap tickets for the matinee.","我們買了日場的便宜票。",2],
            ["cameo","noun","/ˈkæmioʊ/","客串","The author made a cameo in the movie.","原著作者在電影裡客串演出。",2],
            ["censor","verb","/ˈsɛnsər/","審查","Some countries censor violent content in films.","有些國家會審查電影裡的暴力內容。",2],
            ["improvise","verb","/ˈɪmprəˌvaɪz/","即興發揮","The actor had to improvise when he forgot his lines.","那位演員忘詞時只好即興發揮。",2],
            ["animation","noun","/ˌænɪˈmeɪʃən/","動畫","Japanese animation is popular around the world.","日本動畫在全世界都很受歡迎。",2],
            ["acclaim","noun","/əˈkleɪm/","讚譽","The film won wide acclaim from critics.","這部電影獲得影評人廣泛的讚譽。",2],
            ["screenplay","noun","/ˈskrinˌpleɪ/","電影劇本","She spent two years writing the screenplay.","她花了兩年寫這部電影劇本。",2],
            ["intermission","noun","/ˌɪntərˈmɪʃən/","中場休息","We bought drinks during the intermission.","我們在中場休息時買了飲料。",2],
            ["denouement","noun","/ˌdeɪnuˈmɑn/","故事結局","The denouement finally reveals who the killer was.","故事的結局終於揭曉兇手是誰。",3],
            ["auteur","noun","/oʊˈtɜr/","作者型導演","As an auteur, he writes and directs all his films.","身為作者型導演，他自編自導所有作品。",3],
            ["escapism","noun","/ɪˈskeɪpɪzəm/","逃避現實","Fantasy films offer a kind of pure escapism.","奇幻電影提供一種純粹的逃避現實。",3],
            ["parody","noun","/ˈpærədi/","諷刺模仿","The show is a parody of reality TV.","這個節目是在諷刺模仿實境秀。",3],
            ["melodrama","noun","/ˈmɛləˌdrɑmə/","灑狗血劇","The series slowly turned into a cheap melodrama.","這部影集漸漸變成廉價的灑狗血劇。",3],
            ["histrionic","adjective","/ˌhɪstriˈɑnɪk/","誇張做作的","His histrionic acting made the audience laugh.","他誇張做作的演技讓觀眾笑了出來。",3],
            ["virtuoso","noun","/ˌvɜrtʃuˈoʊsoʊ/","演奏名家","The young violin virtuoso stunned the audience.","那位年輕的小提琴名家震撼了全場觀眾。",3],
            ["ensemble","noun","/ɑnˈsɑmbəl/","演員陣容","The film features a talented ensemble cast.","這部電影有一群才華洋溢的演員陣容。",3],
            ["cliffhanger","noun","/ˈklɪfˌhæŋər/","懸念結尾","The season ended on a cliffhanger.","這一季以懸念收尾。",3],
            ["riveting","adjective","/ˈrɪvɪtɪŋ/","引人入勝的","The final episode was absolutely riveting.","最後一集精彩到讓人目不轉睛。",3],
        ],
        fashion: [
            ["apparel","noun","/əˈpærəl/","服飾","The store mainly sells sports apparel.","這家店主要販售運動服飾。",2],
            ["textile","noun","/ˈtɛkˌstaɪl/","紡織品","Taiwan is known for its high-tech textile industry.","台灣以高科技紡織產業聞名。",2],
            ["flattering","adjective","/ˈflætərɪŋ/","顯好看的","That color is really flattering on you.","那個顏色你穿起來真的很好看。",2],
            ["cosmetics","noun","/kɑzˈmɛtɪks/","化妝品","She spends a lot of money on cosmetics.","她花很多錢買化妝品。",2],
            ["seam","noun","/sim/","接縫","The seam on my sleeve has split.","我袖子的接縫裂開了。",2],
            ["synthetic","adjective","/sɪnˈθɛtɪk/","合成的","Synthetic fibers dry faster than cotton.","合成纖維比棉乾得快。",2],
            ["silhouette","noun","/ˌsɪluˈɛt/","輪廓剪裁","This dress has a slim silhouette.","這件洋裝是修身的剪裁輪廓。",2],
            ["cufflink","noun","/ˈkʌfˌlɪŋk/","袖扣","He lost a silver cufflink at the party.","他在派對上弄丟了一個銀袖扣。",2],
            ["attire","noun","/əˈtaɪər/","服裝","Formal attire is required at the dinner.","晚宴需要穿著正式服裝。",2],
            ["monochrome","adjective","/ˈmɑnəˌkroʊm/","單色的","He prefers a monochrome look in black and gray.","他偏好黑灰色系的單色穿搭。",2],
            ["footwear","noun","/ˈfʊtˌwɛr/","鞋類","The brand is famous for its running footwear.","這個品牌以跑步鞋款聞名。",2],
            ["fad","noun","/fæd/","一時的流行","Those huge sunglasses were just a fad.","那種超大墨鏡只是一時的流行。",2],
            ["pleat","noun","/plit/","褶子","The skirt has a neat pleat at the front.","這件裙子前面有一道整齊的褶子。",2],
            ["waterproof","adjective","/ˈwɔtərˌpruf/","防水的","I need a waterproof coat for hiking.","我需要一件登山用的防水外套。",2],
            ["lapel","noun","/ləˈpɛl/","西裝翻領","He pinned a small flower to his lapel.","他在西裝翻領上別了一朵小花。",2],
            ["couture","noun","/kuˈtʊr/","高級訂製服","She wore a couture gown to the gala.","她穿著高級訂製禮服出席晚會。",3],
            ["sartorial","adjective","/sɑrˈtɔriəl/","穿著打扮的","He is admired for his sartorial taste.","他的穿著品味備受讚賞。",3],
            ["dapper","adjective","/ˈdæpər/","衣冠楚楚的","Grandpa looked dapper in his new suit.","爺爺穿上新西裝顯得衣冠楚楚。",3],
            ["haberdashery","noun","/ˈhæbərˌdæʃəri/","男士服飾店","He bought a silk tie at the old haberdashery.","他在那家老男士服飾店買了一條絲質領帶。",3],
            ["threadbare","adjective","/ˈθrɛdˌbɛr/","磨薄破舊的","His coat was threadbare at the elbows.","他的外套手肘處都磨薄了。",3],
            ["ostentatious","adjective","/ˌɑstɛnˈteɪʃəs/","炫耀浮誇的","She avoids wearing ostentatious jewelry.","她避免配戴浮誇炫耀的珠寶。",3],
            ["frumpy","adjective","/ˈfrʌmpi/","穿著土氣的","The old uniform made her feel frumpy.","那件舊制服讓她覺得自己穿得很土。",3],
            ["bespoke","adjective","/bɪˈspoʊk/","量身訂製的","He ordered a bespoke suit in London.","他在倫敦訂製了一套西裝。",3],
            ["chic","adjective","/ʃik/","別緻時尚的","Her simple black dress looked very chic.","她那件簡單的黑洋裝看起來非常別緻。",3],
            ["hemline","noun","/ˈhɛmˌlaɪn/","裙襬線","The designer raised the hemline this season.","設計師這一季把裙襬提高了。",3],
        ],
        art: [
            ["sculpture","noun","/ˈskʌlptʃər/","雕塑","The park is full of modern sculpture.","這座公園裡到處都是現代雕塑。",2],
            ["fresco","noun","/ˈfrɛskoʊ/","濕壁畫","The chapel ceiling is covered with a famous fresco.","禮拜堂的天花板上有一幅著名的濕壁畫。",2],
            ["playwright","noun","/ˈpleɪˌraɪt/","劇作家","Shakespeare is the most famous English playwright.","莎士比亞是最有名的英國劇作家。",2],
            ["satire","noun","/ˈsæˌtaɪər/","諷刺作品","The play is a sharp satire of modern politics.","這齣戲是對現代政治的尖銳諷刺。",2],
            ["anthology","noun","/ænˈθɑlədʒi/","作品選集","This anthology collects poems by Taiwanese writers.","這本選集收錄了台灣作家的詩作。",2],
            ["contemporary","adjective","/kənˈtɛmpəˌrɛri/","當代的","I prefer contemporary art to classical paintings.","比起古典畫作，我更喜歡當代藝術。",2],
            ["artifact","noun","/ˈɑrtəˌfækt/","文物","This clay artifact is over two thousand years old.","這件陶土文物已有兩千多年的歷史。",2],
            ["renaissance","noun","/ˈrɛnəˌsɑns/","復興","The city enjoyed a cultural renaissance in the 1990s.","這座城市在一九九〇年代迎來文化復興。",2],
            ["interpret","verb","/ɪnˈtɜrprɪt/","詮釋","Each viewer may interpret the painting differently.","每位觀眾對這幅畫可能有不同的詮釋。",2],
            ["motif","noun","/moʊˈtif/","圖案主題","The dragon is a common motif in Chinese art.","龍是中華藝術中常見的圖案主題。",2],
            ["patron","noun","/ˈpeɪtrən/","贊助人","A wealthy patron funded the young painter.","一位富有的贊助人資助了那位年輕畫家。",2],
            ["medium","noun","/ˈmidiəm/","創作媒材","Watercolor is her favorite medium.","水彩是她最喜歡的創作媒材。",2],
            ["replica","noun","/ˈrɛplɪkə/","複製品","The statue in the hall is only a replica.","大廳裡的雕像只是複製品。",2],
            ["ethnic","adjective","/ˈɛθnɪk/","民族的","The city celebrates its ethnic diversity.","這座城市頌揚其民族多元性。",2],
            ["choreography","noun","/ˌkɔriˈɑɡrəfi/","編舞","The choreography of the show was stunning.","這場表演的編舞令人驚豔。",2],
            ["iconography","noun","/ˌaɪkəˈnɑɡrəfi/","圖像象徵","Buddhist iconography often features the lotus.","佛教圖像常以蓮花為象徵。",3],
            ["kitsch","noun","/kɪtʃ/","媚俗之作","Some critics dismissed the show as kitsch.","有些評論家認為這場展覽只是媚俗之作。",3],
            ["chiaroscuro","noun","/kiˌɑrəˈskjʊroʊ/","明暗對比法","Caravaggio was a master of chiaroscuro.","卡拉瓦喬是明暗對比法的大師。",3],
            ["philistine","noun","/ˈfɪlɪˌstin/","不懂藝術的人","Only a philistine would call this painting ugly.","只有不懂藝術的人才會說這幅畫醜。",3],
            ["esoteric","adjective","/ˌɛsəˈtɛrɪk/","深奧難懂的","The poem is full of esoteric references.","這首詩充滿深奧難懂的典故。",3],
            ["aficionado","noun","/əˌfɪʃiəˈnɑdoʊ/","狂熱愛好者","My uncle is a jazz aficionado.","我叔叔是個爵士樂迷。",3],
            ["ephemeral","adjective","/ɪˈfɛmərəl/","短暫的","Street art is often ephemeral.","街頭藝術往往只是短暫存在。",3],
            ["triptych","noun","/ˈtrɪptɪk/","三聯畫","The altar holds a painted triptych from the 15th century.","祭壇上有一幅十五世紀的三聯畫。",3],
            ["zeitgeist","noun","/ˈtsaɪtˌɡaɪst/","時代精神","Her paintings capture the zeitgeist of the 1960s.","她的畫作捕捉了一九六〇年代的時代精神。",3],
            ["pastiche","noun","/pæˈstiʃ/","模仿拼貼之作","The novel is a clever pastiche of old detective stories.","這本小說巧妙地模仿了老派偵探故事。",3],
        ],
        social: [
            ["anonymity","noun","/ˌænəˈnɪməti/","匿名性","Online anonymity can encourage people to say cruel things.","網路的匿名性可能助長人們說出殘忍的話。",2],
            ["propaganda","noun","/ˌprɑpəˈɡændə/","政治宣傳","The fake accounts were spreading government propaganda.","那些假帳號在散播政府的宣傳內容。",2],
            ["connectivity","noun","/ˌkɑnɛkˈtɪvəti/","連線能力","Rural areas still suffer from poor internet connectivity.","鄉村地區的網路連線能力仍然很差。",2],
            ["surveillance","noun","/sərˈveɪləns/","監控","Many users worry about government surveillance of their messages.","許多使用者擔心政府監控他們的訊息。",2],
            ["subscriber","noun","/səbˈskraɪbər/","訂閱者","Her channel gained its millionth subscriber last night.","她的頻道昨晚迎來第一百萬位訂閱者。",2],
            ["credibility","noun","/ˌkrɛdəˈbɪləti/","可信度","The blogger lost all credibility after posting fake reviews.","那位部落客發布假評論後失去了所有可信度。",2],
            ["censorship","noun","/ˈsɛnsərˌʃɪp/","審查制度","Strict censorship makes it hard to discuss politics online.","嚴格的審查制度讓人很難在網路上討論政治。",2],
            ["interaction","noun","/ˌɪntərˈækʃən/","互動","The app is designed to increase interaction between friends.","這款應用程式的設計是為了增加朋友之間的互動。",2],
            ["demographic","noun","/ˌdɛməˈɡræfɪk/","族群","Teenagers are the platform's fastest-growing demographic.","青少年是該平台成長最快的族群。",2],
            ["harassment","noun","/həˈræsmənt/","騷擾","She reported the account for online harassment.","她因網路騷擾而檢舉了那個帳號。",2],
            ["endorsement","noun","/ɪnˈdɔrsmənt/","代言","The singer earned a fortune from a sneaker endorsement.","那位歌手靠球鞋代言賺了一大筆錢。",2],
            ["encryption","noun","/ɪnˈkrɪpʃən/","加密","End-to-end encryption keeps your chats private.","端對端加密讓你的聊天內容保持私密。",2],
            ["authenticity","noun","/ˌɔθɛnˈtɪsəti/","真實性","Followers value authenticity more than perfect photos.","追蹤者重視真實性勝過完美的照片。",2],
            ["polarization","noun","/ˌpoʊlərəˈzeɪʃən/","兩極化","Social media may deepen political polarization.","社群媒體可能加深政治上的兩極化。",2],
            ["doxxing","noun","/ˈdɑksɪŋ/","肉搜","Doxxing exposes a person's home address to strangers online.","肉搜會把一個人的住址暴露給網路上的陌生人。",2],
            ["virality","noun","/vaɪˈrælɪti/","爆紅程度","Marketers study the virality of short videos closely.","行銷人員仔細研究短影片的爆紅程度。",3],
            ["astroturfing","noun","/ˈæstroʊˌtɜrfɪŋ/","網軍造勢","The campaign was accused of astroturfing with paid accounts.","該陣營被指控用付費帳號進行網軍造勢。",3],
            ["pseudonym","noun","/ˈsudəˌnɪm/","化名","He writes his political posts under a pseudonym.","他用化名發表政治貼文。",3],
            ["vitriol","noun","/ˈvɪtriəl/","尖酸言論","The comment section was full of vitriol toward the actor.","留言區充滿了對那位演員的尖酸言論。",3],
            ["parasocial","adjective","/ˌpærəˈsoʊʃəl/","擬社會的","Fans often form parasocial bonds with streamers they never meet.","粉絲常和從未見過的實況主建立單向的擬社會關係。",3],
            ["slacktivism","noun","/ˈslæktɪˌvɪzəm/","懶人行動主義","Sharing a hashtag without acting is often called slacktivism.","只分享標籤卻不採取行動，常被稱為懶人行動主義。",3],
            ["curate","verb","/kjʊˈreɪt/","精選策劃","Some influencers carefully curate every detail of their feed.","有些網紅會精心策劃版面上的每個細節。",3],
            ["disseminate","verb","/dɪˈsɛməˌneɪt/","散播","Bots can disseminate rumors faster than humans.","機器人帳號散播謠言的速度比人類還快。",3],
            ["narcissism","noun","/ˈnɑrsəˌsɪzəm/","自戀","Critics link constant selfies to rising narcissism.","批評者把不停自拍與日益嚴重的自戀連結在一起。",3],
            ["sensationalism","noun","/sɛnˈseɪʃənəˌlɪzəm/","譁眾取寵","The site relies on sensationalism to attract clicks.","那個網站靠譁眾取寵來吸引點擊。",3],
        ],
        game: [
            ["contender","noun","/kənˈtɛndər/","參賽者","Our team is a serious contender for the championship.","我們隊伍是冠軍的有力競爭者。",2],
            ["precision","noun","/prɪˈsɪʒən/","精準度","Snipers in this game need incredible precision.","這款遊戲的狙擊手需要極高的精準度。",2],
            ["sponsorship","noun","/ˈspɑnsərˌʃɪp/","贊助","The team signed a sponsorship deal with an energy drink brand.","這支隊伍和一個能量飲料品牌簽下了贊助合約。",2],
            ["adversary","noun","/ˈædvərˌsɛri/","對手","Study your adversary before the final match.","決賽前先研究你的對手。",2],
            ["simulation","noun","/ˌsɪmjəˈleɪʃən/","模擬","This racing simulation feels like driving a real car.","這款賽車模擬遊戲感覺就像在開真的車。",2],
            ["coordination","noun","/koʊˌɔrdəˈneɪʃən/","協調","Winning a raid requires perfect team coordination.","打贏團隊副本需要完美的隊伍協調。",2],
            ["cooperative","adjective","/koʊˈɑpərətɪv/","合作的","We prefer cooperative games where everyone works together.","我們比較喜歡大家一起努力的合作型遊戲。",2],
            ["walkthrough","noun","/ˈwɔkˌθru/","攻略","I watched a walkthrough to solve the last puzzle.","我看了攻略才解開最後一道謎題。",2],
            ["reflex","noun","/ˈriˌflɛks/","反射動作","He caught the falling phone by reflex.","他憑反射動作接住了掉落的手機。",2],
            ["elimination","noun","/ɪˌlɪməˈneɪʃən/","淘汰","A single loss means elimination from the tournament.","輸一場就代表被淘汰出賽事。",2],
            ["handheld","noun","/ˈhændˌhɛld/","掌機","The new handheld can run most console games.","這台新掌機可以執行大部分主機遊戲。",2],
            ["endurance","noun","/ɪnˈdʊrəns/","耐力","Twelve-hour streams test a gamer's endurance.","十二小時的直播考驗玩家的耐力。",2],
            ["commentator","noun","/ˈkɑmənˌteɪtər/","賽評","The commentator explained each play to the viewers.","賽評向觀眾解說每一個操作。",2],
            ["addictive","adjective","/əˈdɪktɪv/","令人上癮的","Mobile games are often designed to be addictive.","手機遊戲常被設計成令人上癮的樣子。",2],
            ["rivalry","noun","/ˈraɪvəlri/","競爭關係","The rivalry between the two clubs draws huge crowds.","兩支戰隊之間的競爭關係吸引大批觀眾。",2],
            ["dexterity","noun","/dɛkˈstɛrəti/","靈巧","Fighting games demand great manual dexterity.","格鬥遊戲需要極佳的手部靈巧度。",3],
            ["attrition","noun","/əˈtrɪʃən/","消耗戰","The match became a slow war of attrition.","這場比賽變成一場緩慢的消耗戰。",3],
            ["hegemony","noun","/hɪˈdʒɛməni/","霸權","Their hegemony over the league lasted three seasons.","他們稱霸聯賽長達三個賽季。",3],
            ["nemesis","noun","/ˈnɛməsɪs/","宿敵","The final boss is the hero's ancient nemesis.","最終魔王是主角的千年宿敵。",3],
            ["juggernaut","noun","/ˈdʒʌɡərˌnɔt/","勢不可擋者","The Korean team is a juggernaut in esports.","那支韓國隊伍在電競界勢不可擋。",3],
            ["indomitable","adjective","/ɪnˈdɑmɪtəbəl/","不屈不撓的","With indomitable spirit, they came back from two games down.","他們以不屈不撓的精神，在落後兩局後逆轉。",3],
            ["gambit","noun","/ˈɡæmbɪt/","計謀","Sacrificing the tower was a risky gambit that paid off.","犧牲那座塔是一步冒險但奏效的計謀。",3],
            ["tactician","noun","/tækˈtɪʃən/","戰術家","Their captain is a brilliant tactician who reads every map.","他們的隊長是能看透每張地圖的出色戰術家。",3],
            ["feint","noun","/feɪnt/","佯攻","A quick feint drew the enemy away from the base.","一次快速的佯攻把敵人引離了基地。",3],
            ["camaraderie","noun","/ˌkɑməˈrɑdəri/","同袍情誼","Long practice sessions build camaraderie among teammates.","長時間的練習培養出隊友之間的情誼。",3],
        ],
        money: [
            ["depreciation","noun","/dɪˌpriʃiˈeɪʃən/","貶值","The depreciation of the currency made imports expensive.","貨幣貶值讓進口商品變得昂貴。",2],
            ["overdraft","noun","/ˈoʊvərˌdræft/","透支","The bank charged a fee for the overdraft on my account.","銀行因我的帳戶透支而收取手續費。",2],
            ["brokerage","noun","/ˈbroʊkərɪdʒ/","證券商","She opened an account with an online brokerage.","她在一家網路證券商開了戶。",2],
            ["collateral","noun","/kəˈlætərəl/","擔保品","He used his house as collateral for the loan.","他用房子作為這筆貸款的擔保品。",2],
            ["liquidity","noun","/lɪˈkwɪdəti/","流動性","Banks must keep enough liquidity to meet withdrawals.","銀行必須保有足夠的流動性來應付提款。",2],
            ["recession","noun","/rɪˈsɛʃən/","經濟衰退","Many people lost their jobs during the recession.","許多人在經濟衰退期間失業。",2],
            ["portfolio","noun","/pɔrtˈfoʊliˌoʊ/","投資組合","A balanced portfolio includes both stocks and bonds.","均衡的投資組合同時包含股票和債券。",2],
            ["deficit","noun","/ˈdɛfəsɪt/","赤字","The government is trying to reduce the budget deficit.","政府正試圖減少預算赤字。",2],
            ["equity","noun","/ˈɛkwəti/","股權","The founders gave up some equity to raise money.","創辦人為了募資讓出了部分股權。",2],
            ["taxation","noun","/tækˈseɪʃən/","課稅","Heavy taxation can discourage small businesses.","沉重的課稅可能打擊小型企業。",2],
            ["volatility","noun","/ˌvɑləˈtɪləti/","波動性","Cryptocurrency is known for its extreme volatility.","加密貨幣以極端的波動性著稱。",2],
            ["subsidy","noun","/ˈsʌbsədi/","補貼","Farmers receive a subsidy for growing rice.","農民種稻可以領取補貼。",2],
            ["creditor","noun","/ˈkrɛdɪtər/","債權人","The company could not repay a single creditor.","這家公司連一位債權人都還不了錢。",2],
            ["expenditure","noun","/ɪkˈspɛndɪtʃər/","支出","Household expenditure on food has risen sharply.","家庭在食物上的支出大幅增加。",2],
            ["bankruptcy","noun","/ˈbæŋkrʌptsi/","破產","The airline filed for bankruptcy last year.","那家航空公司去年申請破產。",2],
            ["solvent","adjective","/ˈsɑlvənt/","有償債能力的","The bank remained solvent throughout the crisis.","那家銀行在整場危機中都保有償債能力。",3],
            ["usury","noun","/ˈjuʒəri/","放高利貸","The lender was charged with usury for demanding 60% interest.","那名放款人因索取六成利息被控放高利貸。",3],
            ["stagflation","noun","/stæɡˈfleɪʃən/","停滯性通膨","The country suffered from stagflation in the 1970s.","那個國家在一九七〇年代飽受停滯性通膨之苦。",3],
            ["parsimonious","adjective","/ˌpɑrsəˈmoʊniəs/","吝嗇的","The parsimonious owner refused to raise anyone's salary.","那位吝嗇的老闆拒絕替任何人加薪。",3],
            ["arbitrage","noun","/ˈɑrbɪˌtrɑʒ/","套利","Traders use arbitrage to profit from price gaps between markets.","交易員利用套利從不同市場的價差中獲利。",3],
            ["embezzle","verb","/ɪmˈbɛzəl/","盜用公款","The accountant tried to embezzle money from the charity.","那名會計試圖盜用慈善機構的款項。",3],
            ["emolument","noun","/ɪˈmɑljəmənt/","薪酬","Each board member receives an annual emolument.","每位董事都領取年度薪酬。",3],
            ["amortize","verb","/ˈæmərˌtaɪz/","分期攤還","You can amortize the loan over fifteen years.","你可以把這筆貸款分十五年攤還。",3],
            ["bullion","noun","/ˈbʊljən/","金條","The central bank stores gold bullion in its vault.","中央銀行把金條存放在金庫裡。",3],
            ["escrow","noun","/ˈɛskroʊ/","第三方託管","The deposit is held in escrow until the sale closes.","訂金在交易完成前由第三方託管。",3],
        ],
        science: [
            ["phenomenon","noun","/fəˈnɑməˌnɑn/","現象","The northern lights are a natural phenomenon.","北極光是一種自然現象。",2],
            ["chromosome","noun","/ˈkroʊməˌsoʊm/","染色體","Humans have one extra chromosome in Down syndrome.","唐氏症患者比一般人多一條染色體。",2],
            ["spectrum","noun","/ˈspɛktrəm/","光譜","A prism splits white light into a spectrum of colors.","稜鏡把白光分散成彩色的光譜。",2],
            ["specimen","noun","/ˈspɛsəmən/","標本","The museum keeps a rare specimen of an extinct bird.","博物館保存著一件已滅絕鳥類的珍稀標本。",2],
            ["validate","verb","/ˈvælɪˌdeɪt/","驗證","Further tests are needed to validate the results.","需要更多測試來驗證這些結果。",2],
            ["particle","noun","/ˈpɑrtɪkəl/","粒子","Scientists discovered a new subatomic particle.","科學家發現了一種新的次原子粒子。",2],
            ["compound","noun","/ˈkɑmpaʊnd/","化合物","Water is a compound of hydrogen and oxygen.","水是由氫和氧組成的化合物。",2],
            ["calibrate","verb","/ˈkæləˌbreɪt/","校準","Always calibrate the scale before weighing samples.","秤樣本之前一定要先校準磅秤。",2],
            ["microorganism","noun","/ˌmaɪkroʊˈɔrɡəˌnɪzəm/","微生物","Every microorganism in the sample was counted.","樣本中的每個微生物都被計算了。",2],
            ["anomaly","noun","/əˈnɑməli/","異常現象","The telescope detected an anomaly in the star's light.","望遠鏡偵測到那顆恆星光線中的異常現象。",2],
            ["mutation","noun","/mjuˈteɪʃən/","突變","A single mutation can make a virus more contagious.","單一突變就可能讓病毒更具傳染力。",2],
            ["quantify","verb","/ˈkwɑntəˌfaɪ/","量化","It is difficult to quantify the effects of stress.","壓力的影響很難量化。",2],
            ["synthesis","noun","/ˈsɪnθəsɪs/","合成","Plants use sunlight for the synthesis of sugar.","植物利用陽光來合成糖分。",2],
            ["isotope","noun","/ˈaɪsəˌtoʊp/","同位素","Carbon-14 is an isotope used to date fossils.","碳十四是一種用來測定化石年代的同位素。",2],
            ["parameter","noun","/pəˈræmɪtər/","參數","We changed one parameter and ran the model again.","我們改了一個參數，再重新跑一次模型。",2],
            ["paradigm","noun","/ˈpærəˌdaɪm/","典範","Einstein's work caused a paradigm shift in physics.","愛因斯坦的研究引發了物理學的典範轉移。",3],
            ["falsifiable","adjective","/ˈfɔlsəˌfaɪəbəl/","可證偽的","A scientific claim must be falsifiable.","科學主張必須是可證偽的。",3],
            ["entropy","noun","/ˈɛntrəpi/","熵","The entropy of a closed system always increases.","封閉系統的熵總是會增加。",3],
            ["axiom","noun","/ˈæksiəm/","公理","Every proof in geometry rests on at least one axiom.","幾何學中的每個證明都至少建立在一條公理上。",3],
            ["homeostasis","noun","/ˌhoʊmioʊˈsteɪsɪs/","恆定性","Sweating helps the body maintain homeostasis.","流汗幫助身體維持恆定。",3],
            ["taxonomy","noun","/tækˈsɑnəmi/","分類學","Taxonomy groups living things by shared traits.","分類學依共同特徵替生物分類。",3],
            ["titrate","verb","/ˈtaɪˌtreɪt/","滴定","Students titrate the acid until the solution turns pink.","學生進行酸液滴定，直到溶液變成粉紅色。",3],
            ["corroborate","verb","/kəˈrɑbəˌreɪt/","證實","Later experiments helped corroborate her findings.","後來的實驗幫忙證實了她的發現。",3],
            ["spurious","adjective","/ˈspjʊriəs/","虛假的","The link turned out to be a spurious correlation.","這個關聯最後證明是虛假的相關。",3],
            ["biomimicry","noun","/ˌbaɪoʊˈmɪmɪkri/","仿生學","Velcro is a famous example of biomimicry.","魔鬼氈是仿生學的著名例子。",3],
        ],
        law: [
            ["legislature","noun","/ˈlɛdʒɪsˌleɪtʃər/","立法機關","The legislature passed the budget after a long debate.","立法機關經過長時間辯論後通過了預算。",2],
            ["litigation","noun","/ˌlɪtɪˈɡeɪʃən/","訴訟","The company wants to avoid costly litigation.","這家公司想避免昂貴的訴訟。",2],
            ["sovereignty","noun","/ˈsɑvrənti/","主權","The treaty respects each nation's sovereignty.","這項條約尊重每個國家的主權。",2],
            ["lobbyist","noun","/ˈlɑbiɪst/","說客","A lobbyist for the oil industry met with senators.","石油業的說客與參議員會面。",2],
            ["testimony","noun","/ˈtɛstəˌmoʊni/","證詞","Her testimony changed the outcome of the trial.","她的證詞改變了審判結果。",2],
            ["amendment","noun","/əˈmɛndmənt/","修正案","Lawmakers proposed an amendment to the tax bill.","立法者對稅法草案提出了一項修正案。",2],
            ["prosecutor","noun","/ˈprɑsɪˌkjutər/","檢察官","The prosecutor presented new evidence in court.","檢察官在法庭上提出新證據。",2],
            ["impeachment","noun","/ɪmˈpitʃmənt/","彈劾","Congress voted to begin impeachment proceedings.","國會投票通過啟動彈劾程序。",2],
            ["legitimacy","noun","/ləˈdʒɪtəməsi/","正當性","The protest questioned the legitimacy of the election.","抗議者質疑這次選舉的正當性。",2],
            ["extradition","noun","/ˌɛkstrəˈdɪʃən/","引渡","The suspect is fighting extradition to his home country.","嫌犯正在抗拒被引渡回國。",2],
            ["jurisdiction","noun","/ˌdʒʊrɪsˈdɪkʃən/","管轄權","This case falls outside the court's jurisdiction.","這個案件不屬於該法院的管轄範圍。",2],
            ["coalition","noun","/ˌkoʊəˈlɪʃən/","聯盟","Three parties formed a coalition to govern.","三個政黨組成聯盟共同執政。",2],
            ["plaintiff","noun","/ˈpleɪntɪf/","原告","The plaintiff is asking for compensation.","原告正在要求賠償。",2],
            ["ratify","verb","/ˈrætəˌfaɪ/","批准","Parliament must ratify the agreement before it takes effect.","國會必須先批准這項協議，它才能生效。",2],
            ["bribery","noun","/ˈbraɪbəri/","賄賂","The official was jailed for bribery.","那名官員因收賄入獄。",2],
            ["filibuster","noun","/ˈfɪləˌbʌstər/","冗長議事阻撓","The senator used a filibuster to delay the vote.","那位參議員用冗長發言來拖延表決。",3],
            ["partisan","adjective","/ˈpɑrtəzən/","黨派的","Partisan fighting has blocked the reform for years.","黨派鬥爭讓改革卡關多年。",3],
            ["demagogue","noun","/ˈdɛməˌɡɑɡ/","煽動家","The demagogue won votes by stirring up fear.","那位煽動家靠挑起恐懼來贏得選票。",3],
            ["acquit","verb","/əˈkwɪt/","宣判無罪","The jury voted to acquit him of all charges.","陪審團投票判他所有罪名不成立。",3],
            ["perjury","noun","/ˈpɜrdʒəri/","偽證罪","Lying under oath is the crime of perjury.","宣誓後說謊就構成偽證罪。",3],
            ["statute","noun","/ˈstætʃut/","成文法規","The statute sets a limit on campaign donations.","這條法規限制了競選捐款的金額。",3],
            ["gerrymander","verb","/ˈdʒɛriˌmændər/","不公正劃選區","The ruling party tried to gerrymander the districts.","執政黨試圖不公正地劃分選區。",3],
            ["injunction","noun","/ɪnˈdʒʌŋkʃən/","禁制令","A judge issued an injunction to stop the construction.","法官發出禁制令阻止那項工程。",3],
            ["incumbent","noun","/ɪnˈkʌmbənt/","現任者","The incumbent easily won a second term.","現任者輕鬆贏得連任。",3],
            ["jurisprudence","noun","/ˌdʒʊrɪsˈprudəns/","法學","She studied jurisprudence at a famous university.","她在一所知名大學攻讀法學。",3],
        ],
        },
    },
    compound: {
        basic: [
            ["toothbrush","noun","/ˈtuθˌbrʌʃ/","牙刷","Don't forget to pack your toothbrush.","別忘了帶牙刷。",1,"tooth+brush","牙齒+刷子"],
            ["bedroom","noun","/ˈbɛdˌrum/","臥室","My bedroom is next to the kitchen.","我的臥室在廚房隔壁。",1,"bed+room","床+房間"],
            ["raincoat","noun","/ˈreɪnˌkoʊt/","雨衣","Wear your raincoat. It's pouring outside.","穿上雨衣，外面在下大雨。",1,"rain+coat","雨+外套"],
            ["weekend","noun","/ˈwikˌɛnd/","週末","What are you doing this weekend?","你這個週末要做什麼？",1,"week+end","星期+結束"],
            ["homework","noun","/ˈhoʊmˌwɝk/","回家作業","I finished my homework before dinner.","我在晚餐前寫完了作業。",1,"home+work","家+工作"],
            ["bathtub","noun","/ˈbæθˌtʌb/","浴缸","The bathtub is full of warm water.","浴缸裡裝滿了溫水。",1,"bath+tub","洗澡+盆"],
            ["bedtime","noun","/ˈbɛdˌtaɪm/","睡覺時間","It's almost bedtime, so turn off the TV.","快到睡覺時間了，把電視關掉吧。",1,"bed+time","床+時間"],
            ["handbag","noun","/ˈhændˌbæg/","手提包","She keeps her keys in her handbag.","她把鑰匙放在手提包裡。",1,"hand+bag","手+包包"],
            ["snowman","noun","/ˈsnoʊˌmæn/","雪人","The kids built a snowman in the yard.","孩子們在院子裡堆了一個雪人。",1,"snow+man","雪+人"],
            ["eyebrow","noun","/ˈaɪˌbraʊ/","眉毛","He raised an eyebrow when he heard the price.","他聽到價錢時挑了一下眉毛。",1,"eye+brow","眼睛+眉"],
            ["bookshelf","noun","/ˈbʊkˌʃɛlf/","書架","Put the dictionary back on the bookshelf.","把字典放回書架上。",1,"book+shelf","書+架子"],
            ["haircut","noun","/ˈhɛrˌkʌt/","剪髮","I need a haircut before the interview.","面試前我需要去剪頭髮。",1,"hair+cut","頭髮+剪"],
            ["pancake","noun","/ˈpænˌkeɪk/","鬆餅","We had a pancake with honey for breakfast.","我們早餐吃了淋蜂蜜的鬆餅。",1,"pan+cake","平底鍋+蛋糕"],
            ["teapot","noun","/ˈtiˌpɑt/","茶壺","Pour the hot water into the teapot.","把熱水倒進茶壺裡。",1,"tea+pot","茶+壺"],
            ["postcard","noun","/ˈpoʊstˌkɑrd/","明信片","I sent my grandma a postcard from Japan.","我從日本寄了一張明信片給奶奶。",1,"post+card","郵寄+卡片"],
            ["seashell","noun","/ˈsiˌʃɛl/","貝殼","She found a pink seashell on the beach.","她在海灘上撿到一個粉紅色的貝殼。",2,"sea+shell","海+殼"],
            ["goldfish","noun","/ˈgoʊldˌfɪʃ/","金魚","My little sister feeds the goldfish every morning.","我妹妹每天早上餵金魚。",1,"gold+fish","金色+魚"],
            ["lighthouse","noun","/ˈlaɪtˌhaʊs/","燈塔","The old lighthouse still guides ships at night.","那座老燈塔晚上仍為船隻指引方向。",2,"light+house","光+房子"],
            ["fireplace","noun","/ˈfaɪɚˌpleɪs/","壁爐","We sat by the fireplace and drank cocoa.","我們坐在壁爐旁喝熱可可。",2,"fire+place","火+地方"],
            ["footprint","noun","/ˈfʊtˌprɪnt/","腳印","There's a muddy footprint on the floor.","地板上有一個沾泥的腳印。",2,"foot+print","腳+印記"],
            ["sunscreen","noun","/ˈsʌnˌskrin/","防曬乳","Put on some sunscreen before going to the beach.","去海邊前先擦點防曬乳。",2,"sun+screen","太陽+屏障"],
            ["moonlight","noun","/ˈmunˌlaɪt/","月光","We walked along the river in the moonlight.","我們在月光下沿著河邊散步。",2,"moon+light","月亮+光"],
            ["workshop","noun","/ˈwɝkˌʃɑp/","工作坊","I signed up for a pottery workshop.","我報名了一個陶藝工作坊。",2,"work+shop","工作+店"],
            ["cupcake","noun","/ˈkʌpˌkeɪk/","杯子蛋糕","She baked a cupcake for my birthday.","她為我的生日烤了一個杯子蛋糕。",1,"cup+cake","杯子+蛋糕"],
            ["notepad","noun","/ˈnoʊtˌpæd/","便條本","Write the number on this notepad.","把號碼寫在這本便條本上。",1,"note+pad","筆記+墊子"],
        ],
        mid: [
            ["nightmare","noun","/ˈnaɪtˌmɛr/","惡夢","I had a nightmare about a giant spider.","我做了一個關於巨型蜘蛛的惡夢。",2,"night+mare","夜晚+母馬"],
            ["heartbreak","noun","/ˈhɑrtˌbreɪk/","心碎","The song is about heartbreak and hope.","這首歌在講心碎與希望。",2,"heart+break","心+破碎"],
            ["mainland","noun","/ˈmeɪnˌlænd/","本土；大陸","The ferry goes from the island to the mainland.","渡輪從島上開往本土。",2,"main+land","主要的+陸地"],
            ["handshake","noun","/ˈhændˌʃeɪk/","握手","He greeted me with a firm handshake.","他用有力的握手跟我打招呼。",2,"hand+shake","手+搖"],
            ["overseas","adverb","/ˌoʊvɚˈsiz/","在海外","My cousin is studying overseas.","我表哥在海外念書。",2,"over+seas","越過+海洋"],
            ["downtown","adverb","/ˌdaʊnˈtaʊn/","在市中心","Let's take the MRT downtown.","我們搭捷運去市中心吧。",2,"down+town","往下+城鎮"],
            ["bodyguard","noun","/ˈbɑdiˌgɑrd/","保鑣","The singer arrived with a bodyguard.","那位歌手帶著保鑣抵達。",2,"body+guard","身體+守衛"],
            ["homesick","adjective","/ˈhoʊmˌsɪk/","想家的","I felt homesick during my first month abroad.","出國的第一個月我很想家。",2,"home+sick","家+生病的"],
            ["cardboard","noun","/ˈkɑrdˌbɔrd/","紙板","Pack the books in a cardboard box.","把書裝進紙板箱。",2,"card+board","卡片+板子"],
            ["countryside","noun","/ˈkʌntriˌsaɪd/","鄉間","We spent the weekend in the countryside.","我們週末待在鄉下。",2,"country+side","鄉村+邊"],
            ["feedback","noun","/ˈfidˌbæk/","意見回饋","Thanks for your helpful feedback.","謝謝你有幫助的回饋。",2,"feed+back","餵+回"],
            ["headline","noun","/ˈhɛdˌlaɪn/","頭條標題","The headline caught everyone's attention.","那則頭條吸引了所有人的注意。",2,"head+line","頭+行"],
            ["lifestyle","noun","/ˈlaɪfˌstaɪl/","生活方式","She lives a healthy lifestyle.","她過著健康的生活方式。",2,"life+style","生活+風格"],
            ["skyscraper","noun","/ˈskaɪˌskreɪpɚ/","摩天大樓","The new skyscraper has eighty floors.","那棟新的摩天大樓有八十層。",2,"sky+scraper","天空+刮的東西"],
            ["workplace","noun","/ˈwɝkˌpleɪs/","工作場所","Safety in the workplace is important.","職場安全很重要。",2,"work+place","工作+地方"],
            ["warehouse","noun","/ˈwɛrˌhaʊs/","倉庫","The goods are kept in a warehouse.","貨物存放在倉庫裡。",2,"ware+house","商品+房子"],
            ["lifetime","noun","/ˈlaɪfˌtaɪm/","一生","This is a once-in-a-lifetime chance.","這是一生一次的機會。",2,"life+time","生命+時間"],
            ["outdoor","adjective","/ˈaʊtˌdɔr/","戶外的","We love outdoor activities like hiking.","我們喜歡健行之類的戶外活動。",2,"out+door","外面+門"],
            ["takeover","noun","/ˈteɪkˌoʊvɚ/","接管；收購","The takeover made the company much bigger.","這次收購讓公司變得大很多。",3,"take+over","拿+過來"],
            ["bypass","verb","/ˈbaɪˌpæs/","繞過","The new road will bypass the town center.","新道路會繞過市中心。",3,"by+pass","旁邊+經過"],
            ["firework","noun","/ˈfaɪɚˌwɝk/","煙火","A huge firework lit up the sky.","一朵巨大的煙火照亮了天空。",2,"fire+work","火+作品"],
            ["sunburn","noun","/ˈsʌnˌbɝn/","曬傷","I got a bad sunburn at the beach.","我在海邊嚴重曬傷了。",2,"sun+burn","太陽+燒傷"],
            ["teamwork","noun","/ˈtimˌwɝk/","團隊合作","Good teamwork helped us win.","良好的團隊合作讓我們贏了。",2,"team+work","團隊+工作"],
            ["newspaper","noun","/ˈnuzˌpeɪpɚ/","報紙","My dad reads the newspaper every morning.","我爸每天早上看報紙。",2,"news+paper","新聞+紙"],
            ["backyard","noun","/ˌbækˈjɑrd/","後院","We grow tomatoes in the backyard.","我們在後院種番茄。",2,"back+yard","後面+院子"],
        ],
        adv: [
            ["breakthrough","noun","/ˈbreɪkˌθru/","突破","The team made a breakthrough after months of work.","團隊努力了幾個月後終於有了突破。",3,"break+through","打破+穿過"],
            ["outcome","noun","/ˈaʊtˌkʌm/","結果","Nobody could predict the outcome of the game.","沒有人能預測比賽的結果。",3,"out+come","出+來"],
            ["hindsight","noun","/ˈhaɪndˌsaɪt/","事後的領悟","In hindsight, we should have left earlier.","事後想想，我們應該早點出發。",3,"hind+sight","後面的+視野"],
            ["foresee","verb","/fɔrˈsi/","預見","Nobody could foresee the economic crisis.","沒有人能預見那場經濟危機。",3,"fore+see","事先+看見"],
            ["outweigh","verb","/ˌaʊtˈweɪ/","比…重要","The benefits outweigh the risks.","好處大於風險。",3,"out+weigh","超過+秤重"],
            ["undermine","verb","/ˌʌndɚˈmaɪn/","削弱；暗中破壞","Constant criticism can undermine confidence.","不斷的批評會削弱自信。",3,"under+mine","下面+挖礦"],
            ["groundbreaking","adjective","/ˈgraʊndˌbreɪkɪŋ/","開創性的","Her groundbreaking research changed the field.","她的開創性研究改變了這個領域。",3,"ground+breaking","地面+破開"],
            ["watershed","noun","/ˈwɔtɚˌʃɛd/","分水嶺；轉折點","The election was a watershed in the nation's history.","那次選舉是這個國家歷史的分水嶺。",3,"water+shed","水+分流"],
            ["loophole","noun","/ˈlupˌhoʊl/","漏洞","The company used a loophole to avoid paying tax.","那家公司利用漏洞逃稅。",3,"loop+hole","圈+洞"],
            ["blueprint","noun","/ˈbluˌprɪnt/","藍圖","The report offers a blueprint for reform.","這份報告提出了改革的藍圖。",3,"blue+print","藍色+印刷"],
            ["offspring","noun","/ˈɔfˌsprɪŋ/","後代","Birds feed their offspring for weeks.","鳥會餵養牠們的後代好幾週。",3,"off+spring","離開+湧出"],
            ["widespread","adjective","/ˈwaɪdˌsprɛd/","普遍的","There is widespread concern about the new policy.","大眾普遍擔憂新政策。",3,"wide+spread","廣+散布"],
            ["forthcoming","adjective","/ˌfɔrθˈkʌmɪŋ/","即將到來的","Details will be announced in the forthcoming weeks.","細節將在接下來幾週公布。",3,"forth+coming","向前+來的"],
            ["setback","noun","/ˈsɛtˌbæk/","挫折","The injury was a serious setback for the player.","那次受傷對球員是嚴重的挫折。",3,"set+back","放+往後"],
            ["upbringing","noun","/ˈʌpˌbrɪŋɪŋ/","教養","She had a strict upbringing.","她從小受到嚴格的教養。",3,"up+bringing","向上+帶"],
            ["outbreak","noun","/ˈaʊtˌbreɪk/","爆發","Health officials are monitoring the outbreak closely.","衛生官員正密切監控這波疫情爆發。",3,"out+break","出+破"],
            ["overhaul","verb","/ˌoʊvɚˈhɔl/","全面翻修","The government plans to overhaul the tax system.","政府打算全面改革稅制。",3,"over+haul","全部+拖拉"],
            ["overwhelm","verb","/ˌoʊvɚˈwɛlm/","壓垮；使不知所措","Too many choices can overwhelm shoppers.","太多選擇會讓購物者不知所措。",3,"over+whelm","過度+淹沒"],
            ["downfall","noun","/ˈdaʊnˌfɔl/","垮台","Greed led to his downfall.","貪婪導致他垮台。",3,"down+fall","向下+跌落"],
            ["undertake","verb","/ˌʌndɚˈteɪk/","承擔；著手","The city will undertake a major cleanup.","市政府將著手大規模清理。",3,"under+take","在下+拿起"],
            ["uphold","verb","/ʌpˈhoʊld/","維護","Judges must uphold the law.","法官必須維護法律。",3,"up+hold","向上+握住"],
            ["overlook","verb","/ˌoʊvɚˈlʊk/","忽略","Don't overlook the small details.","不要忽略小細節。",3,"over+look","越過+看"],
            ["outskirts","noun","/ˈaʊtˌskɝts/","郊區","They live on the outskirts of Taichung.","他們住在台中的郊區。",3,"out+skirts","外面+邊緣"],
            ["wholehearted","adjective","/ˌhoʊlˈhɑrtɪd/","全心全意的","You have my wholehearted support.","我全心全意支持你。",3,"whole+hearted","全部+有心的"],
            ["standpoint","noun","/ˈstændˌpɔɪnt/","立場；觀點","From a legal standpoint, the deal is risky.","從法律觀點來看，這筆交易有風險。",3,"stand+point","站+點"],
        ],
    },
    grammar: {
        "Present Simple and Present Continuous": {
            "concept": "現在簡單式 vs. 現在進行式",
            "explanation": "現在簡單式說習慣、事實（I drink coffee every day.），第三人稱單數動詞要加 -s。現在進行式說「此刻正在做」或暫時的狀況，用 am/is/are + V-ing。常見錯誤：know、like、want 這類狀態動詞通常不用進行式。",
            "examples": [
                "She walks to work every day.",
                "Look! It's raining now.",
                "I know the answer."
            ],
            "quiz": [
                [
                    "My brother ___ soccer every Sunday.",
                    [
                        "play",
                        "plays",
                        "is playing",
                        "playing"
                    ],
                    1,
                    "every Sunday 是習慣，主詞第三人稱單數，用 plays"
                ],
                [
                    "Be quiet! The baby ___.",
                    [
                        "sleeps",
                        "sleep",
                        "is sleeping",
                        "slept"
                    ],
                    2,
                    "「Be quiet!」表示此刻正在發生，用進行式"
                ],
                [
                    "Water ___ at 100 degrees Celsius.",
                    [
                        "boils",
                        "is boiling",
                        "boil",
                        "boiling"
                    ],
                    0,
                    "科學事實用現在簡單式"
                ],
                [
                    "I ___ what you mean.",
                    [
                        "am understanding",
                        "understand",
                        "understands",
                        "understanding"
                    ],
                    1,
                    "understand 是狀態動詞，不用進行式"
                ],
                [
                    "What ___ you doing right now?",
                    [
                        "do",
                        "does",
                        "are",
                        "is"
                    ],
                    2,
                    "right now 用進行式 are you doing"
                ],
                [
                    "She ___ like spicy food.",
                    [
                        "don't",
                        "isn't",
                        "doesn't",
                        "not"
                    ],
                    2,
                    "第三人稱單數否定用 doesn't + 原形"
                ],
                [
                    "This week I ___ at my aunt's house.",
                    [
                        "stay",
                        "am staying",
                        "stays",
                        "stayed"
                    ],
                    1,
                    "this week 的暫時狀況用進行式"
                ],
                [
                    "How often ___ he go to the gym?",
                    [
                        "do",
                        "is",
                        "does",
                        "are"
                    ],
                    2,
                    "第三人稱單數疑問句用 does"
                ],
                [
                    "He ___ rude. That's not like him at all.",
                    [
                        "is",
                        "is being",
                        "be",
                        "has"
                    ],
                    1,
                    "平常不這樣、只是此刻的暫時行為，用 is being",
                    "adv"
                ],
                [
                    "The train ___ at 7:15 tomorrow morning.",
                    [
                        "leaves",
                        "is leave",
                        "will leaving",
                        "leaving"
                    ],
                    0,
                    "時刻表上的固定行程，可用現在簡單式表示未來",
                    "adv"
                ],
                [
                    "My English ___ better and better these days.",
                    [
                        "gets",
                        "is getting",
                        "get",
                        "got"
                    ],
                    1,
                    "逐漸變化中的趨勢用進行式",
                    "adv"
                ],
                [
                    "This soup ___ delicious. Can I have some more?",
                    [
                        "is tasting",
                        "tastes",
                        "taste",
                        "tasting"
                    ],
                    1,
                    "taste 表示「嚐起來」時是狀態動詞，不用進行式",
                    "adv"
                ]
            ]
        },
        "Past Simple and Past Continuous": {
            "concept": "過去簡單式 vs. 過去進行式",
            "explanation": "過去簡單式說過去完成的動作（I called her yesterday.）。過去進行式 was/were + V-ing 說「過去某時正在進行」。兩者常一起用：長的背景動作用進行式，中途插進來的短動作用簡單式（I was cooking when he called.）。",
            "examples": [
                "I visited Tainan last summer.",
                "We were watching TV at 9 p.m.",
                "She was walking home when it started to rain."
            ],
            "quiz": [
                [
                    "I ___ my keys yesterday.",
                    [
                        "lose",
                        "lost",
                        "was losing",
                        "losted"
                    ],
                    1,
                    "yesterday 完成的動作，lose 的過去式是 lost"
                ],
                [
                    "At 8 p.m. last night, we ___ dinner.",
                    [
                        "had",
                        "were having",
                        "have",
                        "are having"
                    ],
                    1,
                    "過去某個時間點正在進行，用過去進行式"
                ],
                [
                    "She was reading when the phone ___.",
                    [
                        "rang",
                        "was ringing",
                        "rings",
                        "ring"
                    ],
                    0,
                    "中途插進來的短動作用過去簡單式"
                ],
                [
                    "They ___ at home last weekend.",
                    [
                        "wasn't",
                        "weren't",
                        "didn't",
                        "don't"
                    ],
                    1,
                    "they 搭配 were，否定是 weren't"
                ],
                [
                    "___ you see the news this morning?",
                    [
                        "Do",
                        "Were",
                        "Did",
                        "Was"
                    ],
                    2,
                    "過去簡單式疑問句用 Did + 原形"
                ],
                [
                    "While I ___ in the park, I saw an old friend.",
                    [
                        "jogged",
                        "was jogging",
                        "jog",
                        "am jogging"
                    ],
                    1,
                    "while 後面接正在進行的背景動作"
                ],
                [
                    "He ___ to Japan three years ago.",
                    [
                        "goes",
                        "has gone",
                        "went",
                        "was going"
                    ],
                    2,
                    "three years ago 明確過去時間，用 went"
                ],
                [
                    "What ___ you doing when the lights went out?",
                    [
                        "did",
                        "were",
                        "was",
                        "are"
                    ],
                    1,
                    "停電那一刻正在做什麼，用 were you doing"
                ],
                [
                    "I ___ to call you, but my phone died.",
                    [
                        "was going",
                        "have gone",
                        "am going",
                        "go"
                    ],
                    0,
                    "was going to 表示過去原本打算、但沒做成",
                    "adv"
                ],
                [
                    "When I got home, my roommates ___ a party.",
                    [
                        "had",
                        "were having",
                        "have",
                        "are having"
                    ],
                    1,
                    "我到家時派對正在進行，用過去進行式",
                    "adv"
                ],
                [
                    "She ___ the piano every day when she was a child.",
                    [
                        "was practicing",
                        "practiced",
                        "practices",
                        "has practiced"
                    ],
                    1,
                    "過去的習慣用過去簡單式",
                    "adv"
                ],
                [
                    "While she ___ dinner, he was setting the table.",
                    [
                        "cooked",
                        "was cooking",
                        "cooks",
                        "had cooked"
                    ],
                    1,
                    "兩個同時進行的過去動作都用進行式",
                    "adv"
                ]
            ]
        },
        "Future forms (will, be going to)": {
            "concept": "未來式：will vs. be going to",
            "explanation": "will 用在當下臨時決定、預測、承諾（I'll help you.）。be going to 用在事先計畫好的事，或從眼前證據推測（Look at the clouds. It's going to rain.）。常見錯誤：will 後面要接原形動詞，不能寫 will goes。",
            "examples": [
                "I'm going to visit my grandparents this weekend.",
                "The phone is ringing. I'll get it!",
                "I think it will be sunny tomorrow."
            ],
            "quiz": [
                [
                    "\"It's hot in here.\" \"I ___ open the window.\"",
                    [
                        "am going to",
                        "will",
                        "going to",
                        "would"
                    ],
                    1,
                    "當下臨時決定用 will"
                ],
                [
                    "We ___ move to Taichung next month. We already found an apartment.",
                    [
                        "will",
                        "are going to",
                        "go",
                        "going"
                    ],
                    1,
                    "已經計畫好的事用 be going to"
                ],
                [
                    "Look at those dark clouds! It ___ rain.",
                    [
                        "is going to",
                        "will to",
                        "goes to",
                        "rains"
                    ],
                    0,
                    "有眼前證據的推測用 be going to"
                ],
                [
                    "I promise I ___ tell anyone.",
                    [
                        "am not going",
                        "won't",
                        "don't",
                        "not will"
                    ],
                    1,
                    "承諾用 will，否定是 won't"
                ],
                [
                    "She will ___ us at the station.",
                    [
                        "meets",
                        "meeting",
                        "meet",
                        "to meet"
                    ],
                    2,
                    "will 後接原形動詞"
                ],
                [
                    "What ___ you going to do after graduation?",
                    [
                        "will",
                        "do",
                        "are",
                        "is"
                    ],
                    2,
                    "be going to 的疑問句：are you going to"
                ],
                [
                    "I think robots ___ do most housework in the future.",
                    [
                        "will",
                        "are",
                        "going to",
                        "are going"
                    ],
                    0,
                    "I think 帶出的個人預測常用 will"
                ],
                [
                    "He ___ going to buy a new laptop.",
                    [
                        "will",
                        "is",
                        "does",
                        "be"
                    ],
                    1,
                    "he 搭配 is going to"
                ],
                [
                    "This time tomorrow, I ___ on the beach.",
                    [
                        "will lie",
                        "will be lying",
                        "lie",
                        "am lie"
                    ],
                    1,
                    "未來某時間點正在進行，用未來進行式 will be V-ing",
                    "adv"
                ],
                [
                    "By next June, she ___ her degree.",
                    [
                        "will finish",
                        "will have finished",
                        "finishes",
                        "is finishing"
                    ],
                    1,
                    "by + 未來時間，表示屆時已完成，用未來完成式",
                    "adv"
                ],
                [
                    "I'm ___ to leave, so I can't talk now.",
                    [
                        "about",
                        "going",
                        "will",
                        "near"
                    ],
                    0,
                    "be about to 表示馬上就要",
                    "adv"
                ],
                [
                    "We ___ dinner with Amy tonight. It's all arranged.",
                    [
                        "will have",
                        "are having",
                        "have had",
                        "had"
                    ],
                    1,
                    "已經安排好的個人計畫，可用現在進行式表示未來",
                    "adv"
                ]
            ]
        },
        "Present Perfect": {
            "concept": "現在完成式 have/has + p.p.",
            "explanation": "現在完成式連結過去與現在：說「到目前為止的經驗」、「從過去持續到現在」或「剛完成、影響到現在」。常搭配 ever、never、already、yet、since、for。常見錯誤：有明確過去時間（yesterday、last year）時不能用完成式。",
            "examples": [
                "I have visited Tokyo twice.",
                "She has lived here since 2020.",
                "Have you finished your homework yet?"
            ],
            "quiz": [
                [
                    "She ___ here since 2020.",
                    [
                        "lives",
                        "has lived",
                        "lived",
                        "is living"
                    ],
                    1,
                    "since 表示從過去持續到現在，用現在完成式"
                ],
                [
                    "Have you ever ___ sushi?",
                    [
                        "eat",
                        "ate",
                        "eaten",
                        "eating"
                    ],
                    2,
                    "have + 過去分詞，eat 的過去分詞是 eaten"
                ],
                [
                    "I ___ this movie last night.",
                    [
                        "have seen",
                        "saw",
                        "have saw",
                        "seen"
                    ],
                    1,
                    "last night 是明確過去時間，用過去簡單式"
                ],
                [
                    "We have known each other ___ ten years.",
                    [
                        "since",
                        "for",
                        "ago",
                        "from"
                    ],
                    1,
                    "for + 一段時間"
                ],
                [
                    "He ___ already left the office.",
                    [
                        "have",
                        "has",
                        "is",
                        "did"
                    ],
                    1,
                    "he 搭配 has"
                ],
                [
                    "I haven't finished my report ___.",
                    [
                        "already",
                        "yet",
                        "ever",
                        "since"
                    ],
                    1,
                    "否定句的「還沒」用 yet 放句尾"
                ],
                [
                    "She has ___ been to Europe. It's her dream.",
                    [
                        "ever",
                        "never",
                        "yet",
                        "ago"
                    ],
                    1,
                    "never 表示從來沒有"
                ],
                [
                    "How long ___ you worked at this company?",
                    [
                        "did",
                        "do",
                        "have",
                        "are"
                    ],
                    2,
                    "How long + have you + p.p. 問持續多久"
                ],
                [
                    "I ___ for you for over an hour!",
                    [
                        "have waited",
                        "have been waiting",
                        "waited",
                        "am waiting"
                    ],
                    1,
                    "強調從過去一直持續到現在的動作，用完成進行式",
                    "adv"
                ],
                [
                    "This is the first time I ___ snow.",
                    [
                        "see",
                        "saw",
                        "have seen",
                        "am seeing"
                    ],
                    2,
                    "This is the first time 後面接現在完成式",
                    "adv"
                ],
                [
                    "She ___ to Paris. She's not here now.",
                    [
                        "has been",
                        "has gone",
                        "went",
                        "goes"
                    ],
                    1,
                    "has gone 表示去了還沒回來；has been 是去過且已回來",
                    "adv"
                ],
                [
                    "It's been ages ___ we last met.",
                    [
                        "for",
                        "since",
                        "ago",
                        "when"
                    ],
                    1,
                    "since 接過去的時間點或子句",
                    "adv"
                ]
            ]
        },
        "Passive Voice": {
            "concept": "被動語態 be + p.p.",
            "explanation": "被動語態把「接受動作的人事物」放在主詞，用 be 動詞 + 過去分詞。be 動詞決定時態（is made / was made / will be made）。做動作的人想說時用 by。常見錯誤：忘了 be 動詞，寫成 The house built in 1990.",
            "examples": [
                "This bridge was built in 1990.",
                "English is spoken all over the world.",
                "The results will be announced tomorrow."
            ],
            "quiz": [
                [
                    "This song ___ by a famous singer.",
                    [
                        "wrote",
                        "was written",
                        "was wrote",
                        "is writing"
                    ],
                    1,
                    "被動：was + 過去分詞 written"
                ],
                [
                    "Coffee ___ in many countries.",
                    [
                        "grows",
                        "is grown",
                        "is growing",
                        "grew"
                    ],
                    1,
                    "咖啡是「被種植」，用 is grown"
                ],
                [
                    "The windows ___ every Friday.",
                    [
                        "clean",
                        "are cleaned",
                        "is cleaned",
                        "cleaning"
                    ],
                    1,
                    "windows 複數，用 are cleaned"
                ],
                [
                    "My bike ___ last night!",
                    [
                        "was stolen",
                        "stole",
                        "is stealing",
                        "was stole"
                    ],
                    0,
                    "last night 過去式被動：was stolen"
                ],
                [
                    "The meeting will ___ next Monday.",
                    [
                        "hold",
                        "be held",
                        "held",
                        "be hold"
                    ],
                    1,
                    "未來被動：will be + p.p."
                ],
                [
                    "The letters ___ yet.",
                    [
                        "haven't been sent",
                        "didn't send",
                        "haven't sent",
                        "aren't send"
                    ],
                    0,
                    "完成式被動：have been + p.p."
                ],
                [
                    "This cake was made ___ my mom.",
                    [
                        "from",
                        "with",
                        "by",
                        "of"
                    ],
                    2,
                    "被動語態中做動作的人用 by"
                ],
                [
                    "Smoking is not ___ in this building.",
                    [
                        "allow",
                        "allowing",
                        "allowed",
                        "allows"
                    ],
                    2,
                    "be + 過去分詞 allowed"
                ],
                [
                    "The bridge ___ right now, so take another road.",
                    [
                        "is repairing",
                        "is being repaired",
                        "repaired",
                        "has repaired"
                    ],
                    1,
                    "現在進行式的被動：is being + p.p.",
                    "adv"
                ],
                [
                    "He is said ___ very rich.",
                    [
                        "be",
                        "to be",
                        "being",
                        "is"
                    ],
                    1,
                    "be said to + V：據說",
                    "adv"
                ],
                [
                    "I had my car ___ yesterday.",
                    [
                        "wash",
                        "washing",
                        "washed",
                        "to wash"
                    ],
                    2,
                    "have + 物 + p.p. 表示請別人做",
                    "adv"
                ],
                [
                    "The project should ___ by Friday.",
                    [
                        "finish",
                        "be finished",
                        "finished",
                        "finishing"
                    ],
                    1,
                    "情態動詞的被動：should be + p.p.",
                    "adv"
                ]
            ]
        },
        "Conditionals": {
            "concept": "條件句 if",
            "explanation": "第一類條件句說「可能發生的未來」：If + 現在式, will + 原形（If it rains, I'll stay home.）。第二類說「與現在事實相反的假設」：If + 過去式, would + 原形，be 動詞常用 were。常見錯誤：if 子句裡不要用 will。",
            "examples": [
                "If you heat ice, it melts.",
                "If it rains tomorrow, we'll stay home.",
                "If I were you, I would take the job."
            ],
            "quiz": [
                [
                    "If it ___ tomorrow, we'll cancel the picnic.",
                    [
                        "will rain",
                        "rains",
                        "rained",
                        "raining"
                    ],
                    1,
                    "第一類條件句 if 子句用現在式"
                ],
                [
                    "If I ___ rich, I would travel the world.",
                    [
                        "am",
                        "will be",
                        "were",
                        "be"
                    ],
                    2,
                    "與現在事實相反的假設用 were"
                ],
                [
                    "If you mix red and blue, you ___ purple.",
                    [
                        "get",
                        "got",
                        "would got",
                        "getting"
                    ],
                    0,
                    "普遍事實：if + 現在式, 現在式"
                ],
                [
                    "If she studies hard, she ___ the exam.",
                    [
                        "passes",
                        "would pass",
                        "will pass",
                        "passed"
                    ],
                    2,
                    "第一類條件句主要子句用 will + 原形"
                ],
                [
                    "What would you do if you ___ a million dollars?",
                    [
                        "win",
                        "won",
                        "will win",
                        "winning"
                    ],
                    1,
                    "第二類條件句 if 子句用過去式"
                ],
                [
                    "If I were you, I ___ apologize.",
                    [
                        "will",
                        "would",
                        "am",
                        "did"
                    ],
                    1,
                    "If I were you 搭配 would"
                ],
                [
                    "You'll miss the bus ___ you hurry.",
                    [
                        "if",
                        "unless",
                        "when",
                        "because"
                    ],
                    1,
                    "unless = if not，除非你快一點"
                ],
                [
                    "If he ___ time, he would help us. But he's busy.",
                    [
                        "has",
                        "had",
                        "have",
                        "will have"
                    ],
                    1,
                    "與現在事實相反（他其實很忙），用過去式 had"
                ],
                [
                    "If I ___ harder, I would have passed the test.",
                    [
                        "studied",
                        "had studied",
                        "have studied",
                        "study"
                    ],
                    1,
                    "與過去事實相反：If + had p.p., would have p.p.",
                    "adv"
                ],
                [
                    "___ I known you were coming, I'd have cooked more.",
                    [
                        "If",
                        "Had",
                        "Have",
                        "Did"
                    ],
                    1,
                    "倒裝的假設語氣：Had I known = If I had known",
                    "adv"
                ],
                [
                    "If she had taken the job, she ___ in London now.",
                    [
                        "would live",
                        "would have lived",
                        "will live",
                        "lived"
                    ],
                    0,
                    "混合條件句：過去的假設影響現在，主要子句用 would + 原形",
                    "adv"
                ],
                [
                    "I'll lend you the money ___ you pay me back next week.",
                    [
                        "unless",
                        "provided that",
                        "even if",
                        "in case"
                    ],
                    1,
                    "provided that = 只要、前提是",
                    "adv"
                ]
            ]
        },
        "Modal verbs": {
            "concept": "情態動詞 can / must / should / may",
            "explanation": "情態動詞放在原形動詞前面，表達能力（can）、義務（must、have to）、建議（should）、可能或許可（may、might）。主詞是第三人稱也不加 -s，後面一定接原形。常見錯誤：寫成 can swims 或 must to go。",
            "examples": [
                "You should drink more water.",
                "Can you help me with this box?",
                "Students must wear uniforms."
            ],
            "quiz": [
                [
                    "You look tired. You ___ get some rest.",
                    [
                        "should",
                        "must not",
                        "can't",
                        "may not"
                    ],
                    0,
                    "給建議用 should"
                ],
                [
                    "She can ___ three languages.",
                    [
                        "speaks",
                        "speak",
                        "speaking",
                        "to speak"
                    ],
                    1,
                    "情態動詞後接原形"
                ],
                [
                    "You ___ smoke here. It's a hospital.",
                    [
                        "mustn't",
                        "don't have to",
                        "should",
                        "can"
                    ],
                    0,
                    "禁止用 mustn't"
                ],
                [
                    "It's Sunday. You ___ get up early.",
                    [
                        "mustn't",
                        "don't have to",
                        "can't",
                        "shouldn't to"
                    ],
                    1,
                    "不必、沒有必要用 don't have to"
                ],
                [
                    "___ I use your pen?",
                    [
                        "Must",
                        "May",
                        "Should",
                        "Would to"
                    ],
                    1,
                    "禮貌地請求許可用 May I"
                ],
                [
                    "Take an umbrella. It ___ rain later.",
                    [
                        "might",
                        "must",
                        "should to",
                        "can't"
                    ],
                    0,
                    "表示可能性用 might"
                ],
                [
                    "He ___ be at home. The lights are off.",
                    [
                        "must",
                        "can't",
                        "should",
                        "has to"
                    ],
                    1,
                    "有證據推測不可能，用 can't"
                ],
                [
                    "When I was five, I ___ ride a bike.",
                    [
                        "can",
                        "could",
                        "must",
                        "should"
                    ],
                    1,
                    "過去的能力用 could"
                ],
                [
                    "You ___ have told me earlier! I could have helped.",
                    [
                        "should",
                        "must",
                        "can",
                        "will"
                    ],
                    0,
                    "should have p.p. 表示過去該做卻沒做",
                    "adv"
                ],
                [
                    "He ___ have taken the bus; his car is still here.",
                    [
                        "can't",
                        "must",
                        "shouldn't",
                        "needn't"
                    ],
                    1,
                    "must have p.p. 對過去的肯定推測",
                    "adv"
                ],
                [
                    "You ___ have bought milk. We already had some.",
                    [
                        "mustn't",
                        "needn't",
                        "couldn't",
                        "shouldn't to"
                    ],
                    1,
                    "needn't have p.p. 表示做了但其實不必",
                    "adv"
                ],
                [
                    "She ___ have missed the train; she left early.",
                    [
                        "must",
                        "can't",
                        "should",
                        "had to"
                    ],
                    1,
                    "can't have p.p. 表示過去不可能發生",
                    "adv"
                ]
            ]
        },
        "Relative Clauses": {
            "concept": "關係子句 who / which / that / where",
            "explanation": "關係子句用來補充說明前面的名詞。人用 who，物用 which，人或物都可以用 that，地點用 where，「誰的」用 whose。常見錯誤：關係代名詞已經代替了名詞，後面不要再重複 it 或 him。",
            "examples": [
                "The woman who lives next door is a nurse.",
                "This is the phone that I bought yesterday.",
                "That's the café where we first met."
            ],
            "quiz": [
                [
                    "The man ___ fixed my car was very kind.",
                    [
                        "which",
                        "who",
                        "where",
                        "whose"
                    ],
                    1,
                    "指人用 who"
                ],
                [
                    "I lost the umbrella ___ you gave me.",
                    [
                        "who",
                        "where",
                        "that",
                        "whose"
                    ],
                    2,
                    "指物可以用 that"
                ],
                [
                    "This is the town ___ I grew up.",
                    [
                        "which",
                        "who",
                        "where",
                        "whose"
                    ],
                    2,
                    "地點用 where"
                ],
                [
                    "She has a friend ___ father is a pilot.",
                    [
                        "who",
                        "whose",
                        "which",
                        "that"
                    ],
                    1,
                    "「她朋友的爸爸」所有格用 whose"
                ],
                [
                    "The book ___ is on the table is mine.",
                    [
                        "who",
                        "which",
                        "where",
                        "whom"
                    ],
                    1,
                    "指物用 which"
                ],
                [
                    "The pizza that we ordered ___ cold.",
                    [
                        "it was",
                        "was",
                        "were",
                        "it"
                    ],
                    1,
                    "that 已代替 pizza，不要再寫 it"
                ],
                [
                    "Do you know anyone ___ can speak Korean?",
                    [
                        "which",
                        "who",
                        "where",
                        "whose"
                    ],
                    1,
                    "anyone 是人，用 who"
                ],
                [
                    "That's the reason ___ I called you.",
                    [
                        "why",
                        "where",
                        "which",
                        "who"
                    ],
                    0,
                    "the reason why 表示原因"
                ],
                [
                    "My sister, ___ lives in Canada, is a nurse.",
                    [
                        "that",
                        "who",
                        "which",
                        "whom"
                    ],
                    1,
                    "非限定關係子句（有逗號）不能用 that，人用 who",
                    "adv"
                ],
                [
                    "He passed the exam, ___ surprised everyone.",
                    [
                        "that",
                        "what",
                        "which",
                        "who"
                    ],
                    2,
                    "which 可以指整個前句",
                    "adv"
                ],
                [
                    "The person to ___ I spoke was very helpful.",
                    [
                        "who",
                        "whom",
                        "that",
                        "which"
                    ],
                    1,
                    "介系詞後面指人用 whom",
                    "adv"
                ],
                [
                    "I'll never forget the day ___ we graduated.",
                    [
                        "which",
                        "when",
                        "where",
                        "what"
                    ],
                    1,
                    "時間名詞後用 when",
                    "adv"
                ]
            ]
        },
        "Comparatives and Superlatives": {
            "concept": "比較級與最高級",
            "explanation": "比較兩者用比較級 + than：短形容詞加 -er（taller），長形容詞用 more（more expensive）。三者以上最高的用 the + 最高級：-est 或 the most。不規則：good-better-best、bad-worse-worst。常見錯誤：more taller 這種雙重比較。",
            "examples": [
                "My sister is taller than me.",
                "This is the most expensive phone in the store.",
                "Today is better than yesterday."
            ],
            "quiz": [
                [
                    "Taipei 101 is ___ than my office building.",
                    [
                        "tall",
                        "taller",
                        "tallest",
                        "more tall"
                    ],
                    1,
                    "兩者比較，短形容詞加 -er"
                ],
                [
                    "This is the ___ movie I've ever seen.",
                    [
                        "good",
                        "better",
                        "best",
                        "most good"
                    ],
                    2,
                    "good 的最高級是 best"
                ],
                [
                    "A plane is ___ than a train.",
                    [
                        "fast",
                        "more fast",
                        "faster",
                        "fastest"
                    ],
                    2,
                    "fast 的比較級是 faster"
                ],
                [
                    "This dress is ___ than that one.",
                    [
                        "expensiver",
                        "more expensive",
                        "most expensive",
                        "expensive"
                    ],
                    1,
                    "長形容詞比較級用 more"
                ],
                [
                    "My cold is ___ today than yesterday.",
                    [
                        "bad",
                        "badder",
                        "worse",
                        "worst"
                    ],
                    2,
                    "bad 的比較級是 worse"
                ],
                [
                    "Mount Everest is ___ mountain in the world.",
                    [
                        "the highest",
                        "higher",
                        "the higher",
                        "most high"
                    ],
                    0,
                    "三者以上最高，用 the + 最高級"
                ],
                [
                    "Her English is as good ___ yours.",
                    [
                        "than",
                        "as",
                        "like",
                        "so"
                    ],
                    1,
                    "as + 原級 + as 表示一樣"
                ],
                [
                    "This box is ___ heavier than that one.",
                    [
                        "very",
                        "much",
                        "more",
                        "most"
                    ],
                    1,
                    "修飾比較級用 much，不用 very"
                ],
                [
                    "The ___ you practice, the better you get.",
                    [
                        "much",
                        "more",
                        "most",
                        "many"
                    ],
                    1,
                    "the + 比較級…, the + 比較級：越…就越…",
                    "adv"
                ],
                [
                    "This is by ___ the best pizza in town.",
                    [
                        "far",
                        "much",
                        "very",
                        "more"
                    ],
                    0,
                    "by far 修飾最高級",
                    "adv"
                ],
                [
                    "Prices are getting ___ every year.",
                    [
                        "high and high",
                        "higher and higher",
                        "more high",
                        "highest"
                    ],
                    1,
                    "比較級 and 比較級：越來越…",
                    "adv"
                ],
                [
                    "Her salary is twice ___ mine.",
                    [
                        "as much as",
                        "more than",
                        "as many as",
                        "much than"
                    ],
                    0,
                    "倍數 + as much as",
                    "adv"
                ]
            ]
        },
        "Prepositions of time and place": {
            "concept": "時間與地點介系詞 in / on / at",
            "explanation": "時間：at 接時刻（at 7 o'clock），on 接日期、星期（on Monday），in 接月份、年份、季節（in July）。地點：at 是一個點（at the bus stop），on 是表面（on the table），in 是在裡面（in the box、in Taipei）。",
            "examples": [
                "The class starts at 9 a.m.",
                "My birthday is on May 3rd.",
                "She lives in Kaohsiung."
            ],
            "quiz": [
                [
                    "The meeting starts ___ 10 o'clock.",
                    [
                        "in",
                        "on",
                        "at",
                        "by"
                    ],
                    2,
                    "時刻用 at"
                ],
                [
                    "I was born ___ 2005.",
                    [
                        "at",
                        "on",
                        "in",
                        "by"
                    ],
                    2,
                    "年份用 in"
                ],
                [
                    "We have English class ___ Tuesday.",
                    [
                        "in",
                        "on",
                        "at",
                        "to"
                    ],
                    1,
                    "星期用 on"
                ],
                [
                    "Your phone is ___ the table.",
                    [
                        "on",
                        "in",
                        "at",
                        "into"
                    ],
                    0,
                    "在表面上用 on"
                ],
                [
                    "Let's meet ___ the bus stop.",
                    [
                        "in",
                        "on",
                        "at",
                        "to"
                    ],
                    2,
                    "一個地點、定點用 at"
                ],
                [
                    "There's some milk ___ the fridge.",
                    [
                        "on",
                        "in",
                        "at",
                        "by"
                    ],
                    1,
                    "在裡面用 in"
                ],
                [
                    "I usually go jogging ___ the morning.",
                    [
                        "at",
                        "on",
                        "in",
                        "by"
                    ],
                    2,
                    "in the morning"
                ],
                [
                    "The shops are closed ___ Christmas Day.",
                    [
                        "in",
                        "at",
                        "on",
                        "for"
                    ],
                    2,
                    "特定某一天用 on"
                ],
                [
                    "The package should arrive ___ Friday at the latest.",
                    [
                        "until",
                        "by",
                        "on",
                        "in"
                    ],
                    1,
                    "by 表示「在…之前（期限）」",
                    "adv"
                ],
                [
                    "I'll wait here ___ you come back.",
                    [
                        "by",
                        "until",
                        "since",
                        "at"
                    ],
                    1,
                    "until 表示一直持續到某時",
                    "adv"
                ],
                [
                    "The store is open ___ 9 a.m. to 9 p.m.",
                    [
                        "since",
                        "between",
                        "from",
                        "at"
                    ],
                    2,
                    "from…to… 表示起訖時間",
                    "adv"
                ],
                [
                    "We arrived ___ the airport two hours early.",
                    [
                        "to",
                        "in",
                        "at",
                        "on"
                    ],
                    2,
                    "arrive at + 較小的地點；arrive in + 城市國家",
                    "adv"
                ]
            ]
        },
        "Articles (a, an, the)": {
            "concept": "冠詞 a / an / the",
            "explanation": "a / an 用在第一次提到、不特定的單數可數名詞；看「發音」決定：母音開頭用 an（an apple、an hour），子音開頭用 a（a university）。the 用在雙方都知道是哪一個、獨一無二的東西（the sun）。常見錯誤：泛指複數或不可數名詞時不加 the（I like music.）。",
            "examples": [
                "I saw a cat in the garden.",
                "She is an engineer.",
                "The sun rises in the east."
            ],
            "quiz": [
                [
                    "I need ___ umbrella.",
                    [
                        "a",
                        "an",
                        "the",
                        "（不加冠詞）"
                    ],
                    1,
                    "umbrella 母音開頭用 an"
                ],
                [
                    "He waited for ___ hour.",
                    [
                        "a",
                        "an",
                        "the",
                        "（不加冠詞）"
                    ],
                    1,
                    "hour 的 h 不發音，母音開頭用 an"
                ],
                [
                    "She goes to ___ university in Taipei.",
                    [
                        "an",
                        "a",
                        "the",
                        "（不加冠詞）"
                    ],
                    1,
                    "university 以「you」音開頭，是子音，用 a"
                ],
                [
                    "I bought a shirt and a hat. ___ hat is blue.",
                    [
                        "A",
                        "An",
                        "The",
                        "（不加冠詞）"
                    ],
                    2,
                    "第二次提到，雙方知道是哪一頂，用 the"
                ],
                [
                    "___ moon looks beautiful tonight.",
                    [
                        "A",
                        "An",
                        "The",
                        "（不加冠詞）"
                    ],
                    2,
                    "獨一無二的東西用 the"
                ],
                [
                    "I love ___ music.",
                    [
                        "a",
                        "the",
                        "an",
                        "（不加冠詞）"
                    ],
                    3,
                    "泛指不可數名詞不加冠詞"
                ],
                [
                    "My father is ___ doctor.",
                    [
                        "a",
                        "an",
                        "the",
                        "（不加冠詞）"
                    ],
                    0,
                    "說明職業用 a / an"
                ],
                [
                    "Can you pass me ___ salt, please?",
                    [
                        "a",
                        "an",
                        "the",
                        "（不加冠詞）"
                    ],
                    2,
                    "餐桌上大家都知道的那罐鹽，用 the"
                ],
                [
                    "She plays ___ violin beautifully.",
                    [
                        "a",
                        "the",
                        "an",
                        "（不加冠詞）"
                    ],
                    1,
                    "演奏樂器通常用 the",
                    "adv"
                ],
                [
                    "___ rich should pay more taxes.",
                    [
                        "A",
                        "The",
                        "An",
                        "（不加冠詞）"
                    ],
                    1,
                    "the + 形容詞 表示「…的人們」",
                    "adv"
                ],
                [
                    "He goes to ___ bed at eleven every night.",
                    [
                        "a",
                        "the",
                        "an",
                        "（不加冠詞）"
                    ],
                    3,
                    "go to bed 是固定用法，不加冠詞",
                    "adv"
                ],
                [
                    "It's ___ honor to meet you.",
                    [
                        "a",
                        "an",
                        "the",
                        "（不加冠詞）"
                    ],
                    1,
                    "honor 的 h 不發音，用 an",
                    "adv"
                ]
            ]
        },
        "Gerunds and Infinitives": {
            "concept": "動名詞 V-ing vs. 不定詞 to + V",
            "explanation": "有些動詞後面接動名詞（enjoy、finish、mind、avoid + V-ing），有些接不定詞（want、decide、plan、hope + to V）。介系詞後面一律接 V-ing。常見錯誤：I enjoy to swim 應該是 I enjoy swimming。",
            "examples": [
                "I enjoy reading before bed.",
                "She decided to quit her job.",
                "He is good at cooking."
            ],
            "quiz": [
                [
                    "I enjoy ___ in the sea.",
                    [
                        "swim",
                        "to swim",
                        "swimming",
                        "swam"
                    ],
                    2,
                    "enjoy + V-ing"
                ],
                [
                    "She wants ___ a doctor.",
                    [
                        "become",
                        "becoming",
                        "to become",
                        "became"
                    ],
                    2,
                    "want + to V"
                ],
                [
                    "Have you finished ___ the report?",
                    [
                        "write",
                        "to write",
                        "writing",
                        "wrote"
                    ],
                    2,
                    "finish + V-ing"
                ],
                [
                    "We decided ___ a taxi.",
                    [
                        "take",
                        "to take",
                        "taking",
                        "took"
                    ],
                    1,
                    "decide + to V"
                ],
                [
                    "Thank you for ___ me.",
                    [
                        "help",
                        "to help",
                        "helping",
                        "helped"
                    ],
                    2,
                    "介系詞 for 後面接 V-ing"
                ],
                [
                    "Would you mind ___ the door?",
                    [
                        "close",
                        "to close",
                        "closing",
                        "closed"
                    ],
                    2,
                    "mind + V-ing"
                ],
                [
                    "I hope ___ you again soon.",
                    [
                        "see",
                        "to see",
                        "seeing",
                        "saw"
                    ],
                    1,
                    "hope + to V"
                ],
                [
                    "He is interested in ___ guitar.",
                    [
                        "learn",
                        "to learn",
                        "learning",
                        "learned"
                    ],
                    2,
                    "介系詞 in 後面接 V-ing"
                ],
                [
                    "I stopped ___ a coffee on the way to work.",
                    [
                        "buying",
                        "to buy",
                        "buy",
                        "bought"
                    ],
                    1,
                    "stop to V 表示停下來去做另一件事",
                    "adv"
                ],
                [
                    "Remember ___ the lights when you leave.",
                    [
                        "turning off",
                        "to turn off",
                        "turn off",
                        "turned off"
                    ],
                    1,
                    "remember to V 表示記得去做（還沒做）",
                    "adv"
                ],
                [
                    "I'm looking forward to ___ you.",
                    [
                        "see",
                        "seeing",
                        "saw",
                        "seen"
                    ],
                    1,
                    "look forward to 的 to 是介系詞，接 V-ing",
                    "adv"
                ],
                [
                    "It's no use ___ about it now.",
                    [
                        "complain",
                        "to complaining",
                        "complaining",
                        "complained"
                    ],
                    2,
                    "It's no use + V-ing：做…也沒用",
                    "adv"
                ]
            ]
        }
    }
};
