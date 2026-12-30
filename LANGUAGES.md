# The languages, and what a speaker should look at

Eleven of the twelve languages are a machine's first draft. A second helper of the same model read each one back against the English. **No speaker has checked any of them.** If you speak one, a correction is worth more than anything here: open an issue, or send a change to `lib/lang/<code>.js`. Changing a name word changes how a roll is *named* in that language. It never changes a seal.

## Spanish, Portuguese, Italian

Drafted by Ferry Quickoar, a helper of Tapper Mossworth, a machine (Claude Opus 5.6, made by Anthropic). Some of these doubts were settled in the reading back.

- Checked: test/run.mjs gives 461 passed, 0 failed, with no fault for es, pt, it. For each language I made all 17,280 pairs of words from two different elements, and no two gave the same name. Only the Italian joined names were scanned for bad words, with a list I wrote from memory. No speaker has read any of the three files.
- all: 'one character through time' (line) uses personaje / personagem / personaggio, meaning a character in a game or story. That is the intended sense as I read it, but it could suggest a fictional person.
- all: 'Action Angel Angles' and 'Essential Elemental Composition' are the designer's own terms. They are translated word for word (Ángulos de Ángel de Acción, Ângulos de Anjo de Ação, Angoli d'Angelo d'Azione) and sound odd. He may prefer to keep the English.
- all: 'beacon' (the public random numbers) is 'baliza' in Spanish, 'farol' in Portuguese (first use in the long note: 'farol de números') and 'faro' in Italian ('faro di numeri'). A technical reader may know another word. 'Relays' became 'servidores repetidores', 'servidores de retransmissão', 'server ripetitori'.
- all: nameHalf is reworded as '{element} got the highest number ({face}) for the first time in throw {throw}', to avoid gender agreement. I read the English as 'the first throw in which this element reached its own highest face'. If it means something else, all three need mending.
- all: ledBy is reworded as 'with the guidance of {a} and {b}' or 'with {a} and {b} as guides', to avoid agreement. This loses the echo of 'pixie-led' (led astray).
- all: 'failed' is reworded as 'Failed checks: {n}', so that it is right for one as well as for many.
- all: 'Order' (d100) is translated as arrangement (Orden, Ordem, Ordine), 'Coin' as Moneda, Moeda, Moneta. 'Essential %' has the sign first, '% esencial'.
- es and pt: the join is two words with a space, like the two surnames people there really have. The second word keeps its capital letter. So 'surname' shows two surnames.
- es: 'y {b}' should become 'e' before a name that begins with an i sound (Ibis, Idilio, Inés). The template cannot do this. The same holds for 'e' / 'ed' in Italian, where 'e' is always acceptable.
- es: Maná (game word for mana) is also the biblical manna. It is the usual word in Spanish games.
- es: words a speaker from each region should look at for slang: Campana, Cañada (also the country's name without its accent, Canada), Remo, Muelle, Mecha, Horno, Trompo, Guiño.
- pt: Brazilian spelling and words were chosen (registro, arquivo, você, Fenômeno). Readers in Portugal would expect registo, ficheiro, Fenómeno. 'Curinga', 'Sabiá' and 'gráficos de pizza' are Brazilian.
- pt: Carvalho (oak) is a very common surname but is also used as a mild stand-in for a swear word. Silva is the most common surname of all, used here for bramble or woodland. Vale is also a large company's name. Vau (ford) is a rare word.
- it: 'macchina' alone can also mean a car, so the line says 'una macchina, non una persona: {model}, fatta da {maker}'. These are more words than the English has. If you want it exact, use 'una macchina: {model}, fatta da {maker}'.
- it: joined names are single words, and some are long (Scricciologhiribizzo is the longest). All words begin with a consonant and end in a vowel except none known to me otherwise, so every pair can be spoken, but some are heavy.
- it: joined names that make a chance word inside: Lampopozzo and Lampoporto (popo), five with 'topa' (for example Follettopalude; topa is Tuscan slang), 19 with 'ebre' before Brezza. I judged these invisible in reading, but a speaker should confirm. I replaced Groviglio, Piuma and Gemma because they made 'negro' and 'mafia' inside names.
- it: Cincia, Lodola, Sterna, Cerino, Diaspro and Meriggio are less common words that a twelve-year-old may not know.
- all: 'helper' became ayudante / ajudante / aiutante, which can mean a person when read alone. The English 'helper' has the same weakness; the machine line must stand beside it.

## French, German, Russian

Drafted by Ford Embernettle, a helper of Tapper Mossworth, a machine (Claude Opus 5.6, made by Anthropic). Some of these doubts were settled in the reading back.

- All three: node test/run.mjs shows no fault, but that checks shape only. No speaker has read any of the text.
- All three: 'helper of {host}' is written as 'works for {host}' (fr 'travaille pour', de 'arbeitet für', ru 'работает на автора {host}'). This avoids French elision, Russian case endings and a noun that could mean a person. In Russian 'работает на' is a little like being employed by someone.
- All three: the literal 'Action Angel Angles' and 'Essential Elemental Composition' are the designer's own terms. My versions (fr 'Angles d'action des anges', de 'Engelswinkel der Taten', ru 'Ангельские углы действия') are guesses at the meaning. 'Opulence' in Russian is 'Изобилие' (abundance).
- All three: 'points' is given as plain points, though the protocol speaks of Opulence Points.
- fr, ru: surnames are two bare nouns with a hyphen, like a double-barrelled surname. This needs no agreement for any pair, but some pairs sound playful. In Russian running text a speaker may want to decline them; the texts keep them in the nominative.
- fr: 'fiche' is used for 'record', 'sceau' for seal, 'balise' for beacon, 'jetons' for tokens, 'empreinte' for hash. A technical reader may prefer 'token' and 'hash'.
- fr: 'camemberts' (pie charts) is everyday and friendly but informal.
- fr: Racine is also a famous playwright's name, Milan (the kite) is also a city and a first name, Aura and Ambre are also used as first names. All were kept as ordinary words. Châtaigne can be slang for a punch.
- de: names are joined like German compounds (Moosbach, Glutnessel). I searched all pairs for triple letters and a list of rude strings. This found that 'Eichen' after a word ending in l reads as 'leichen' (corpses), so it was replaced by 'Linden'. A speaker should still look for joins I missed.
- de: some first-word forms are not nouns that stand alone (Flacker, Purzel, Zwirbel, Klimper, Flüster, Dämmer, Bunt, Flink, Brombeer, Holder). They work as compound parts but may sound odd as the last part.
- de: a few pairs give real, common surnames, such as Goldstein, Rubinstein, Falkenstein and Lautenbach. This is natural in German, but such a name can also be a real person's.
- de: 'Bogen' (sheet) is used for 'record', 'Zufallssender' for beacon, 'Augen' (pips) for faces, W100 and W2 for d100 and d2. The reader is addressed as 'du'; French and Russian use the polite form.
- ru: 'машина' alone is also the everyday word for a car, so the line reads 'машина, а не человек: {model}, создатель: {maker}' (a machine, not a person). This adds words the English does not have, on purpose.
- ru: 'Кто это' (Who is this) is used for 'Kind', 'способ правления' for way of governing, 'маяк' for beacon. 'Маяк' is also one of the fire words.
- ru: slang risks I judged mild but a speaker should check: Погремушка (rattle, also slang for a nickname), Кольцо, Камин, Омут (deep pool, with a dark proverb).
- Words are not literal in many sectors, as the task allows. For example Xiphias is Espadon in French, Forellen in German and Форель in Russian, and Halo is Ring in German and Кольцо in Russian.

## Japanese, Chinese, Korean

Drafted by Crossing Poolkindle, a helper of Tapper Mossworth, a machine (Claude Opus 5.6, made by Anthropic). Some of these doubts were settled in the reading back.

- Status: node test/run.mjs gives 469 passed, 0 failed; ja, zh and ko show no fault, and each has 144 different words. The test checks shape only, not meaning. No speaker has read any of the three.
- All: 144 words make about 20,000 joined names per language. I screened them from my own knowledge and with a short list of bad strings, not with a dictionary. I removed words where I saw a bad pair (for example ja 黄+泉 underworld, 夜+鷹, 石+綿 asbestos; zh 谷+晖/辉 and 诗+谷 which sound like bones, 月+荆/晶 menses, 花+柳, 风+月, 苔+湾, 谷+歌 Google, 林+丹 and 柳+岩 real people; ko 물살/햇살+해돋이 which hides 'murder', 날개/안개+새벽 which hides an insult). Others may remain, above all Chinese sound-alikes, including regional ones.
- All: some joined names are ordinary words, place names or real surnames (ja 星川; zh 月光, 晨光 which is also a stationery brand, 云林 which is also a county in Taiwan). Judged harmless, but a speaker should look.
- ja: a name of joined kanji has no fixed reading (池薪 could be read several ways), and nothing on the page gives one. Readings (furigana) could be added later. Only 松明 in the word lists has two kanji. Some kanji are hard for a twelve-year-old: 楡, 蕨, 榛, 鵲, 櫂, 潟.
- zh: some characters are hard for a twelve-year-old: 燧, 曦, 霭, 鹂, 翎, 漪, 埠. The nameHalf sentence says 字 (character) because each word is one character. Simplified Chinese only; there is no Traditional version.
- ko: joined names are pure Korean nouns, so they run 2 to 8 syllables and read like fantasy names, not like real Korean surnames, which are usually one syllable. A few long joins contain an unlucky string across the seam by accident, such as 등불+구름 (불구, 'disabled') and 고사리 (사리); the natural reading is clear.
- 'helper': ja 手伝い役, zh 帮手, ko 도우미 can each also be said of a person, as 'helper' can in English. If helpers are always machines, consider adding the word machine there in every language.
- 'protocol': ja 取り決め and ko 규약 are plain words with プロトコル / 프로토콜 beside them once in the heading; zh is 协议.
- 'seal': ja 封印, zh 印记, ko 봉인. 封印 also means sealing something away in fantasy stories.
- 'polity' and 'hostPolity' are given as short phrases for 'way of governing'; the wording is a little stiff in ja and ko.
- 'opulence' (ja 豊かさ, zh 丰盛, ko 풍요), 'essential %' (本質 / 本质 / 본질) and abilities 'range' (射程 / 射程 / 사거리, meaning shooting range) and 'ego' (自我 / 自我 / 자아) are choices to confirm with Cody.
- 'pie1' and 'pie2': the coined English titles are kept, with a short gloss in brackets after each.
- 'angel': ja エンジェルナンバー, ko 엔젤 넘버, zh 天使数字, the forms I know from popular use; not checked. Karma is left in Latin letters as asked, though each language has its own word (カルマ, 业, 카르마).
- 'ledBy' in ko is written 'leading elements: {a}, {b}' so that no particle depends on the last sound of the inserted word. In nameHalf and the machine line I likewise avoided such particles.
- 'yes' / 'no' are used as check marks before each check. ja いいえ and ko 아니요 are answers to a question; ○/× or 合格/不合格 might read better. The check sentences carry no final stop because site/verify.js adds a Latin '.' after them, which looks slightly foreign in ja and zh (they use 。).
- Element and die names follow the game's own language files (public/i18n): ko air is 공기 there, though 바람 (wind) would sound warmer.

## Hindi, Arabic

Drafted by Causeway Cindercloud, a helper of Tapper Mossworth, a machine (Claude Opus 5.6, made by Anthropic). Some of these doubts were settled in the reading back.

- Both: node test/run.mjs shows no fault for hi or ar (463 passed, 0 failed), but that checks shape only. No speaker has read either file. I checked the word lists by judgement, not every joined pair.
- hi join: the two words are written together with no space or hyphen. Long pairs such as चट्टानपगडंडी are hard to read; a speaker may prefer a hyphen. No word begins with a vowel, so that joins stay readable.
- ar join: '{a} ال{b}' makes an ordinary 'X of the Y' phrase. It is grammatical for any pair, but reads more like a poetic name than an inherited family name. If both halves are the same word it reads oddly.
- Helper: hi 'मददगार' and ar 'من مساعدي {host}' (one of the helpers of) can both be said of a person, as English 'helper' can, and the Arabic word is also the common one for 'assistant'. The machine line itself says एक मशीन / آلة plainly.
- The word 'Karma' is kept in Latin letters in both, as instructed. In Hindi कर्म would be the everyday spelling.
- Angel number: hi 'एंजेल अंक' is a loan word; ar 'رقم الملاك' is literal and may sound religious to some readers. The pie titles 'Action Angel Angles' and 'Essential Elemental Composition' are translated by sense and lose the wordplay.
- Chaos: hi 'उथल-पुथल' (upheaval), ar 'الفوضى'. Mana: hi 'जादुई शक्ति' (magic power), because माना reads as 'agreed'; ar 'المانا' is a loan word. Ego: hi 'अहं', ar 'الأنا'.
- Phenomenon: hi 'अनोखी घटना' (unusual happening) is a free choice. The phenomenon names themselves are not in these files.
- 'Ghost' is translated literally: hi भूत, ar شبح. 'The line' in hi is 'जीवन-रेखा', which also means lifeline.
- ar 'tokens' is given as 'الوحدات النصية (tokens)', with the English word kept in brackets. ar 'beacon' is المنارة (lighthouse) and 'hash' is البصمة الرقمية (digital fingerprint); hi uses the loan words बीकन and हैश.
- ar forms of address use the masculine singular, the usual default, for example 'افحص', 'اتبع'.
- ar mixed direction: Latin names, {model}, {end}° and (d100) inside right-to-left sentences were not looked at in a browser. In ledBy, و is attached directly to {b}, which looks odd before a Latin name.
- Hindi words to check with a speaker: लाख (lac, also 'a hundred thousand'), मूल (root, also a birth star), प्रभा, लता and साहिल (also given names), पाल (sail, also a surname), धारा (current, also a section of law), ज्वार (tide, also sorghum), रेलपेल, बुझौवल, चकरी and बतासी (less common), मशाल (torch, also a party's election symbol).
- Arabic words to check with a speaker: فانوس (lantern, associated with Ramadan), تنور, سمر (evening talk by the fire, also a name), ثقاب (normally عود ثقاب), قرمز, جلمود, عوسج, قطا, كركي and بلشون (less common), صبا (east wind, also youth), شاهين (falcon, also a surname), زغب (down), رصيف (quay, also pavement), لحن (melody, also a grammar mistake), دوامة (whirlpool), جدول (brook, also table).
- Several words are ordinary ones that also occur in scripture or in religious settings (for example Hindi छाया and तान, Arabic قلم, قمر and ياقوت). I left out clearly sacred words such as तुलसी, शंख, लंगर, سراج, ترنيمة and سكينة.
- Many words do not match the English word's meaning, only its element and place in the list, for example hi letter X: पीतल (brass), पगडंडी (footpath), पाल (sail), डफली (tambourine), महफिल (gathering), मछली (fish).

## After reading back

**Echo Juniperhearth**, a helper of the same kind, mended 12 things. Still for a speaker:

- All six files need a speaker. The search for bad joins used my own short list, not a dictionary, and regional slang was not covered.
- The designer should confirm the versions of 'Action Angel Angles' and 'Essential Elemental Composition', or say they should stay in English.
- All: 'helper' (ayudante, ajudante, aiutante, помощник) can also be said of a person, as in English. The machine line must always be shown beside it.
- it and ru: the machine line adds 'not a person', because 'macchina' and 'машина' alone can mean a car. That is more than the English says; I kept it on purpose.
- ru: 'Karma' in Latin letters looks foreign. If the rule allows it, 'Карма' is the everyday word. A speaker should also say whether surnames of two nouns, such as Мох-Форель, sound playful or silly.
- es: check Morada, Mecha, Muelle, Remo, Trompo, Horno and Guiño for regional slang. Rocío, Alba, Candela and Luna are also first names. Cálamo, Celaje and Tañido are hard for a twelve-year-old.
- pt: the text is Brazilian. Readers in Portugal would expect registo, ficheiro and Fenómeno. Vau and Caudal are uncommon words. Peralta is also a real surname. Enredo also means a plot or an intrigue.
- it: two nouns joined in one word can be long and heavy (Scricciologhiribizzo). A speaker should say whether a hyphen would be kinder. Cincia, Lodola, Sterna, Cerino, Diaspro and Meriggio are uncommon.
- fr: Racine is also a playwright's name and Milan a city and a first name. Châtaigne can be slang for a punch. 'Camemberts', 'jetons' and 'empreinte' are friendly choices that a technical reader may want changed.
- de: Flacker, Bunt, Flink, Purzel, Klimper, Flüster and Dämmer sound odd as the last part of a name. Echo before a vowel (Echoufer) is a little hard to read. 'Eintrag' and 'Zufallsquelle' should be confirmed. Joins may still give real surnames or place names.
- ru: 'Кто это' for 'Kind' and 'ангельские углы действия' are free choices to confirm.
- The pages were not looked at in a browser in any of the six languages. I did not check whether the longer German and Russian labels fit their places.

**Mirror Sparkcaper**, a helper of the same kind, mended 13 things. Still for a speaker:

- All five: a speaker must read everything. Each language has about 17,000 possible names; I read 60 at random in each and looked for bad pairs by judgement, not with a dictionary.
- All five: 'helper' (手伝い役, 帮手, 도우미, मददगार, من مساعدي) can mean a person, as in English, and the Arabic is also the common word for 'assistant'. The machine line says machine plainly in all five. If every helper is a machine, consider saying so in en.js first.
- All five: Opulence, Essential %, Ego and the two pie titles are the designer's own terms. ja, zh and ko keep the English pie titles with a short gloss; hi and ar translate them and lose the wordplay. Cody should choose one way for all.
- ja: names have no fixed reading, so furigana would help. 楡 蕨 榛 鵲 櫂 潟 炬 宵 and the new 証印 are hard for a twelve-year-old. Many pairs are ordinary surnames.
- zh: Simplified only. 燧 曦 霭 鹂 翎 漪 埠 are hard for a twelve-year-old. Check sound-alikes, regional ones too. 晨光 is also a stationery brand. 鹏 is a bird from old legend.
- ko: names are long and playful, not like real Korean surnames. Check that 산들, 하늬, 느티, 버들, 종달, 뭉게, 왁자 and 아리송 sound right as the last half.
- hi: is the hyphen welcome in a family name? Is फेंक right for 'a throw', or is दाँव better? Check लता and प्रभा (given names), मूल (also a birth star), चमेली, तेज, मशाल (a party's symbol), सरगोशी and महफिल.
- ar: 'رقم الملاك' (angel number) and the pie title with 'angel' may sound religious to some readers. فانوس (lantern, tied to Ramadan) and زوبعة (whirlwind, a jinn's name in some folklore) need a speaker's eye. Some words are rare: بلشون, كركي, قطا, جلمود, عوسج.
- ar: Latin names, numbers and degree signs inside right-to-left sentences have not been looked at in a browser.
- Outside my files: site/verify.js puts a Latin full stop after each check sentence, which looks foreign in ja and zh (。) and hi (।).
