// 單字怪獸 LinguaMon：沒有 Claude API（或連不上）時的固定練習模板
// words：20 區各 25 字，由淺到深排列；第 n 站固定用第 n 組 5 個字
//   [單字, 詞性, 音標, 中文, 例句, 例句翻譯, 稀有度 1-3]
// compound：複合字工坊 [..., 'tooth+brush', '牙齒+刷子']
// grammar：文法道館 12 個主題，每次從 8 題抽 5 題 [題目, 選項, 正解索引, 解說]
const OFFLINE_BANK = {
    words: {
    daily: [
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
        ["procrastinate","verb","/proʊˈkræstəˌneɪt/","拖延","If you procrastinate, the work will only pile up.","如果你拖延，工作只會越積越多。",3],
        ["declutter","verb","/diˈklʌtər/","清理雜物","I want to declutter my closet this weekend.","我這個週末想清理衣櫃裡的雜物。",3],
        ["hygiene","noun","/ˈhaɪdʒin/","衛生","Good hygiene helps prevent the spread of illness.","良好的衛生習慣有助於防止疾病傳播。",3],
        ["insomnia","noun","/ɪnˈsɑmniə/","失眠","Drinking coffee late at night can cause insomnia.","深夜喝咖啡可能會導致失眠。",3],
        ["mundane","adjective","/mʌnˈdeɪn/","平淡乏味的","Even mundane tasks feel better with good music.","即使是平淡乏味的工作，配上好音樂也會感覺好一點。",3],
    ],
    food: [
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
        ["cuisine","noun","/kwɪˈzin/","料理風格","Taiwanese cuisine is famous for its night market snacks.","台灣料理以夜市小吃聞名。",3],
        ["savory","adjective","/ˈseɪvəri/","鹹香的","I prefer savory breakfasts to sweet ones.","比起甜的早餐，我比較喜歡鹹的。",3],
        ["ferment","verb","/fərˈmɛnt/","發酵","Kimchi needs a few days to ferment.","泡菜需要幾天時間發酵。",3],
        ["gourmet","adjective","/ɡʊrˈmeɪ/","高級美食的","They opened a gourmet burger restaurant downtown.","他們在市中心開了一家高級漢堡餐廳。",3],
        ["condiment","noun","/ˈkɑndəmənt/","調味料","Soy sauce is the most common condiment on our table.","醬油是我們餐桌上最常見的調味料。",3],
    ],
    travel: [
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
        ["itinerary","noun","/aɪˈtɪnəˌrɛri/","行程表","Let me check our itinerary for tomorrow.","我來看一下我們明天的行程表。",3],
        ["excursion","noun","/ɪkˈskɝʒən/","短程旅遊","We joined a boat excursion to the island.","我們參加了搭船到小島的短程旅遊。",3],
        ["embark","verb","/ɪmˈbɑrk/","登船","Passengers may embark after ten o'clock.","乘客十點後可以登船。",3],
        ["picturesque","adjective","/ˌpɪktʃəˈrɛsk/","風景如畫的","Jiufen is a picturesque mountain town.","九份是一座風景如畫的山城。",3],
        ["detour","noun","/ˈdiˌtʊr/","繞道","The road was closed, so we took a detour.","道路封閉了，所以我們繞道而行。",3],
    ],
    shop: [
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
        ["counterfeit","adjective","/ˈkaʊntərˌfɪt/","仿冒的","Be careful not to buy counterfeit handbags.","小心別買到仿冒的包包。",3],
        ["splurge","verb","/splɝdʒ/","大肆花錢","I decided to splurge on a nice watch.","我決定花大錢買一支好錶。",3],
        ["merchandise","noun","/ˈmɝtʃənˌdaɪs/","商品","The store sells official band merchandise.","這家店販售樂團的官方周邊商品。",3],
        ["impulsive","adjective","/ɪmˈpʌlsɪv/","衝動的","Online sales make it easy to be impulsive.","網路特賣很容易讓人變得衝動。",3],
        ["installment","noun","/ɪnˈstɔlmənt/","分期付款","You can pay the first installment next month.","你可以下個月再付第一期款項。",3],
    ],
    school: [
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
        ["curriculum","noun","/kəˈrɪkjələm/","課程規劃","The school updated its science curriculum.","學校更新了自然科的課程規劃。",3],
        ["plagiarism","noun","/ˈpleɪdʒəˌrɪzəm/","抄襲","Plagiarism can get you expelled from university.","抄襲可能會讓你被大學退學。",3],
        ["thesis","noun","/ˈθisɪs/","論文","He is writing his master's thesis on climate change.","他正在寫關於氣候變遷的碩士論文。",3],
        ["academic","adjective","/ˌækəˈdɛmɪk/","學業的","Her academic performance improved this year.","她今年的學業表現進步了。",3],
        ["enroll","verb","/ɪnˈroʊl/","註冊入學","You need to enroll before the end of August.","你需要在八月底前完成註冊。",3],
    ],
    work: [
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
        ["entrepreneur","noun","/ˌɑntrəprəˈnɝ/","創業家","She became a successful entrepreneur at thirty.","她三十歲時成為一位成功的創業家。",3],
        ["outsource","verb","/ˈaʊtˌsɔrs/","外包","Many firms outsource their customer service.","許多公司把客服外包出去。",3],
        ["merger","noun","/ˈmɝdʒɚ/","企業合併","The merger created the largest bank in the country.","這次合併造就了國內最大的銀行。",3],
        ["revenue","noun","/ˈrɛvəˌnu/","營收","Online sales now make up half of our revenue.","線上銷售現在占我們營收的一半。",3],
        ["incentive","noun","/ɪnˈsɛntɪv/","誘因","A bonus is a good incentive for hard work.","獎金是鼓勵努力工作的好誘因。",3],
    ],
    health: [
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
        ["immune","adjective","/ɪˈmjun/","免疫的","Sleep keeps your immune system strong.","睡眠能讓你的免疫系統保持強健。",3],
        ["chronic","adjective","/ˈkrɑnɪk/","慢性的","He suffers from chronic back pain.","他飽受慢性背痛之苦。",3],
        ["diagnose","verb","/ˌdaɪəɡˈnoʊs/","診斷","Doctors used a blood test to diagnose the disease.","醫生用驗血來診斷這種疾病。",3],
        ["hydrate","verb","/ˈhaɪˌdreɪt/","補充水分","Runners need to hydrate before a race.","跑者在比賽前需要補充水分。",3],
        ["therapy","noun","/ˈθɛrəpi/","療法","She goes to physical therapy every Tuesday.","她每週二去做物理治療。",3],
    ],
    tech: [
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
        ["algorithm","noun","/ˈælɡəˌrɪðəm/","演算法","The algorithm decides which videos you see.","演算法決定你會看到哪些影片。",3],
        ["encrypt","verb","/ɪnˈkrɪpt/","加密","Banks encrypt your data to keep it safe.","銀行會將你的資料加密以確保安全。",3],
        ["bandwidth","noun","/ˈbændˌwɪdθ/","頻寬","Video calls use a lot of bandwidth.","視訊通話會占用大量頻寬。",3],
        ["compatible","adjective","/kəmˈpætəbəl/","相容的","This charger is not compatible with my phone.","這個充電器和我的手機不相容。",3],
        ["automation","noun","/ˌɔtəˈmeɪʃən/","自動化","Automation has changed how factories work.","自動化改變了工廠的運作方式。",3],
    ],
    feel: [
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
        ["ambitious","adjective","/æmˈbɪʃəs/","有抱負的","She is ambitious and wants to run her own company.","她很有抱負，想經營自己的公司。",3],
        ["pessimistic","adjective","/ˌpɛsəˈmɪstɪk/","悲觀的","Don't be so pessimistic about the test.","別對考試這麼悲觀。",3],
        ["humble","adjective","/ˈhʌmbəl/","謙虛的","Even after winning, he stayed humble.","即使贏了，他依然很謙虛。",3],
        ["nostalgic","adjective","/nɑˈstældʒɪk/","懷舊的","Old songs make me feel nostalgic.","老歌讓我很懷念過去。",3],
        ["considerate","adjective","/kənˈsɪdərət/","體貼的","It was considerate of you to call first.","你先打電話來，真是體貼。",3],
    ],
    nature: [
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
        ["ecosystem","noun","/ˈikoʊˌsɪstəm/","生態系","Every animal plays a role in the ecosystem.","每種動物在生態系中都扮演著一個角色。",3],
        ["sustainable","adjective","/səˈsteɪnəbəl/","永續的","We need more sustainable ways to produce energy.","我們需要更多永續的能源生產方式。",3],
        ["biodiversity","noun","/ˌbaɪoʊdaɪˈvɝsəti/","生物多樣性","Rainforests have amazing biodiversity.","雨林擁有驚人的生物多樣性。",3],
        ["deforestation","noun","/diˌfɔrɪˈsteɪʃən/","森林砍伐","Deforestation leads to floods and soil loss.","森林砍伐會導致水災和土壤流失。",3],
        ["emission","noun","/ɪˈmɪʃən/","排放","Cars are a major source of carbon emission.","汽車是碳排放的主要來源。",3],
    ],
    home: [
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
        ["renovate","verb","/ˈrɛnəveɪt/","翻修","They plan to renovate the old apartment.","他們打算翻修那間老公寓。",3],
        ["cozy","adjective","/ˈkoʊzi/","溫馨舒適的","The small cafe feels warm and cozy.","那間小咖啡廳感覺溫暖又舒適。",3],
        ["clutter","noun","/ˈklʌtər/","雜亂物品","I need to clear the clutter on my desk.","我得清掉書桌上的雜物。",3],
        ["insulation","noun","/ˌɪnsəˈleɪʃən/","隔熱材料","Good insulation keeps the house cool in summer.","良好的隔熱讓房子夏天保持涼爽。",3],
        ["ventilation","noun","/ˌvɛntəˈleɪʃən/","通風","The bathroom needs better ventilation.","浴室需要更好的通風。",3],
    ],
    transit: [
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
        ["congestion","noun","/kənˈdʒɛstʃən/","交通壅塞","The new MRT line should reduce congestion.","新的捷運線應該能減少交通壅塞。",3],
        ["navigation","noun","/ˌnævəˈɡeɪʃən/","導航","The navigation app found a faster route.","導航 App 找到一條更快的路線。",3],
        ["pedestrian","noun","/pəˈdɛstriən/","行人","The driver stopped to let a pedestrian cross.","司機停下來讓一位行人通過。",3],
        ["collision","noun","/kəˈlɪʒən/","碰撞事故","Nobody was hurt in the collision.","這起碰撞事故中沒有人受傷。",3],
        ["accelerate","verb","/əkˈsɛləreɪt/","加速","The train began to accelerate after the tunnel.","火車出了隧道後開始加速。",3],
    ],
    fun: [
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
        ["premiere","noun","/prɪˈmɪr/","首映","Many stars came to the premiere.","很多明星出席了首映會。",3],
        ["blockbuster","noun","/ˈblɑkˌbʌstər/","賣座大片","That blockbuster earned millions in one weekend.","那部賣座大片一個週末就賺了好幾百萬。",3],
        ["suspense","noun","/səˈspɛns/","懸疑感","The suspense kept me on the edge of my seat.","懸疑的氣氛讓我緊張得坐不住。",3],
        ["binge","verb","/bɪndʒ/","追劇狂看","I like to binge a whole series on weekends.","我喜歡在週末一口氣把整部劇看完。",3],
        ["critic","noun","/ˈkrɪtɪk/","評論家","The critic gave the film five stars.","那位影評人給這部片五顆星。",3],
    ],
    fashion: [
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
        ["tailor","noun","/ˈteɪlər/","裁縫師","The tailor made my suit shorter.","裁縫師幫我把西裝改短了。",3],
        ["elegant","adjective","/ˈɛləɡənt/","優雅的","She looked elegant in her long dress.","她穿著長洋裝看起來很優雅。",3],
        ["vintage","adjective","/ˈvɪntɪdʒ/","復古的","I found a vintage jacket at the market.","我在市集找到一件復古夾克。",3],
        ["garment","noun","/ˈɡɑrmənt/","衣物","Wash this garment in cold water.","這件衣物要用冷水洗。",3],
        ["embroidery","noun","/ɪmˈbrɔɪdəri/","刺繡","The dress has beautiful flower embroidery.","這件洋裝上有漂亮的花朵刺繡。",3],
    ],
    art: [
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
        ["abstract","adjective","/æbˈstrækt/","抽象的","I don't understand abstract art very well.","我不太看得懂抽象藝術。",3],
        ["architecture","noun","/ˈɑrkəˌtɛktʃər/","建築風格","The architecture of this church is Gothic.","這座教堂的建築是哥德式的。",3],
        ["symbolize","verb","/ˈsɪmbəlaɪz/","象徵","Red can symbolize luck in Taiwan.","在台灣，紅色可以象徵好運。",3],
        ["indigenous","adjective","/ɪnˈdɪdʒənəs/","原住民的","We learned about indigenous music in class.","我們在課堂上認識了原住民音樂。",3],
        ["craftsmanship","noun","/ˈkræftsmənˌʃɪp/","工藝技術","The craftsmanship of this bamboo chair is amazing.","這張竹椅的工藝技術令人驚嘆。",3],
    ],
    social: [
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
        ["anonymous","adjective","/əˈnɑnəməs/","匿名的","She received an anonymous comment last week.","她上週收到一則匿名留言。",3],
        ["viral","adjective","/ˈvaɪrəl/","爆紅的","His dance video went viral overnight.","他的跳舞影片一夜之間爆紅。",2],
        ["cyberbullying","noun","/ˈsaɪbɚˌbʊliɪŋ/","網路霸凌","Schools are working hard to stop cyberbullying.","學校正在努力阻止網路霸凌。",3],
        ["clickbait","noun","/ˈklɪkˌbeɪt/","釣魚標題","Don't trust that headline; it's just clickbait.","別相信那個標題，那只是釣魚標題。",3],
        ["misinformation","noun","/ˌmɪsɪnfɚˈmeɪʃən/","錯誤資訊","Misinformation spreads quickly on the internet.","錯誤資訊在網路上傳得很快。",3],
    ],
    game: [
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
        ["sponsor","noun","/ˈspɑnsɚ/","贊助商","The team found a new sponsor this year.","這支隊伍今年找到了新的贊助商。",2],
        ["leaderboard","noun","/ˈlidɚˌbɔrd/","排行榜","Her name is at the top of the leaderboard.","她的名字在排行榜的第一名。",2],
        ["latency","noun","/ˈleɪtənsi/","網路延遲","High latency makes fast games hard to play.","網路延遲太高，快節奏的遊戲就很難玩。",3],
        ["immersive","adjective","/ɪˈmɝsɪv/","沉浸式的","The game offers an immersive world.","這款遊戲提供一個沉浸式的世界。",3],
        ["matchmaking","noun","/ˈmætʃˌmeɪkɪŋ/","配對系統","The new matchmaking system is much fairer.","新的配對系統公平多了。",3],
    ],
    money: [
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
        ["inflation","noun","/ɪnˈfleɪʃən/","通貨膨脹","Inflation makes everyday goods more expensive.","通貨膨脹讓日常用品變得更貴。",3],
        ["audit","noun","/ˈɔdɪt/","審計","The company passed its yearly audit.","這家公司通過了年度審計。",3],
        ["dividend","noun","/ˈdɪvɪˌdɛnd/","股息","The company pays a dividend twice a year.","這家公司一年發兩次股息。",3],
        ["bankrupt","adjective","/ˈbæŋkrʌpt/","破產的","The shop went bankrupt last year.","那家店去年破產了。",3],
        ["transaction","noun","/trænˈzækʃən/","交易","Every transaction is recorded by the system.","每一筆交易都會被系統記錄下來。",2],
    ],
    science: [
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
        ["hypothesis","noun","/haɪˈpɑθəsɪs/","假說","Our hypothesis was proven wrong.","我們的假說被證明是錯的。",3],
        ["variable","noun","/ˈvɛriəbəl/","變因","Change only one variable at a time.","一次只改變一個變因。",3],
        ["genome","noun","/ˈdʒiˌnoʊm/","基因組","Scientists have mapped the human genome.","科學家已經繪製出人類基因組圖譜。",3],
        ["replicate","verb","/ˈrɛplɪˌkeɪt/","重現實驗","Other teams could not replicate the study.","其他團隊無法重現這項研究的結果。",3],
        ["catalyst","noun","/ˈkætəlɪst/","催化劑","This metal acts as a catalyst in the reaction.","這種金屬在反應中扮演催化劑。",3],
    ],
    law: [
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
        ["legislation","noun","/ˌlɛdʒɪsˈleɪʃən/","立法","New legislation protects personal data.","新的立法保護個人資料。",3],
        ["verdict","noun","/ˈvɝdɪkt/","判決","The verdict will be announced tomorrow.","判決將在明天宣布。",3],
        ["democracy","noun","/dɪˈmɑkrəsi/","民主","Taiwan is a lively democracy.","台灣是一個充滿活力的民主國家。",2],
        ["constitution","noun","/ˌkɑnstɪˈtuʃən/","憲法","The constitution protects free speech.","憲法保障言論自由。",3],
        ["lawsuit","noun","/ˈlɔˌsut/","訴訟","She filed a lawsuit against the company.","她對那家公司提起訴訟。",3],
    ],
    },
    compound: [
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
        ["breakthrough","noun","/ˈbreɪkˌθru/","突破","The team made a breakthrough after months of work.","團隊努力了幾個月後終於有了突破。",3,"break+through","打破+穿過"],
        ["outcome","noun","/ˈaʊtˌkʌm/","結果","Nobody could predict the outcome of the game.","沒有人能預測比賽的結果。",3,"out+come","出+來"],
    ],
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
                ]
            ]
        }
    }
};
