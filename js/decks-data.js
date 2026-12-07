// Data deck & kartu. Tambahkan deck baru di sini — struktur website tidak perlu diubah.
// Format per deck:
// {
//   id: "slug-unik",
//   name: "Nama Deck",
//   clan: "Nama Clan/Nation (opsional)",
//   image: "URL gambar cover (opsional)",
//   cards: [
//     { name: "Nama Kartu (EN)", nameJp: "Nama Kartu (JP, opsional)", image: "URL gambar kartu", grade: "G3", qty: 4, effect: "Teks skill dalam Bahasa Inggris" }
//   ]
// }

const DECKS = [
  {
    id: "chronojet-deck",
    name: "Chronojet Deck",
    clan: "Dark States",
    image: "assets/cards/chronojet-dragon.webp",
    cards: [
      {
        name: "Chronojet Dragon",
        nameJp: "クロノジェット・ドラゴン",
        image: "assets/cards/chronojet-dragon.webp",
        grade: "G3",
        qty: 2,
        section: "Ride Line",
        effect: "[CONT]: This card can only be ridden if your crest zone has no cards other than \"Energy Generator\".\n[CONT](VC): You can Stride, during your turn, if your G zone has one or more face up cards, all of your front row units get [Power]+5000. If your G zone has three or more face up cards, they get [Power]+10000 instead of +5000.\n[AUTO](VC): When your G unit Stride, choose one of your opponent's rear-guards, and put it on the bottom of the deck. If you did not choose a card, draw a card.\n[AUTO](VC) Generation Break 2: When this unit attacks a vanguard, for each card with \"Chronojet\" in its card name in your bind zone, this unit gets [Power]+5000 until end of that battle. Your opponent cannot call grade 1 or greater cards from hand to (GC) until end of that battle."
      },
      {
        name: "Smokegear Dragon",
        nameJp: "スモークギア・ドラゴン",
        image: "assets/cards/smokegear-dragon.webp",
        grade: "G2",
        qty: 4,
        section: "Ride Line",
        effect: "[AUTO]: When this unit is rode upon by a grade 3 card with a Chrono icon, [COST][Soul-Blast 1], search your deck for up to one grade 3 card, reveal it and put it into hand, and shuffle the deck.\n[CONT](RC/GC) Generation Break 1: If your vanguard has a Chrono icon, this unit gets [Power]+5000/[Shield]+5000."
      },
      {
        name: "Masergear Dragon",
        nameJp: "メーザーギア・ドラゴン",
        image: "assets/cards/masergear-dragon.webp",
        grade: "G1",
        qty: 4,
        section: "Ride Line",
        effect: "[AUTO]: When this unit is placed by riding from a grade 0 card with a Chrono icon, [COST][reveal a grade 3 card with a Chrono icon from ride deck], draw two cards, choose a card from your hand, and put it on the bottom of the deck.\n[ACT](Drop): If your vanguard has a Chrono icon, and your opponent's vanguard is grade 3 or greater, [COST][put this card that was in the ride deck into the ride deck face up], choose one of your rear-guards, put it on the bottom of the deck, search your deck for up to one unit card with grade equal to that chosen card's grade +1, call it to (RC), and it gets [Power]+5000 until end of turn. Shuffle the deck."
      },
      {
        name: "Chrono Dran",
        nameJp: "クロノ・ドラン",
        image: "assets/cards/chrono-dran.webp",
        grade: "G0",
        qty: 4,
        section: "Ride Line",
        effect: "[AUTO]: When this unit is ridden over, if you were the player who took the second turn in this fight, draw a card."
      },
      {
        name: "Steam Fighter, Balih",
        nameJp: "スチームファイター バリフ",
        image: "assets/cards/steam-fighter-balih.webp",
        grade: "G3",
        qty: 4,
        section: "Main Deck",
        effect: "[AUTO]: When this card is discarded from hand for the cost of Stride, if all of your rear-guards have different card names from this card, you may call this card to (RC). If you called it, this unit gets grade -2 until end of turn.\n[AUTO](RC) Generation Break 1: When this unit attacks, if your vanguard has a Chrono icon, this unit gets [Power]+10000 until end of that battle.\n[CONT](GC): If your vanguard has a Chrono icon, this unit gets [Shield]+10000."
      },
      {
        name: "Dream Sky Mutual Love, Naama & Samaell",
        nameJp: "夢天相愛 ナアマ＆サマエル",
        image: "assets/cards/naama-and-samaell.webp",
        grade: "G2",
        qty: 4,
        section: "Main Deck",
        effect: "[AUTO]: When this unit is placed on (RC) from hand other than during the battle phase, perform one of the following.\n•COST[Counter Blast (1)], choose a card from your damage zone, put it into hand, and put the top card of your deck in the damage zone face down.\n•COST[Energy Blast (3)], look at the top five cards of your deck, choose up to one grade 3 card without [Regalis Piece] from among them, reveal it and put it into hand, and shuffle the deck.\n[AUTO](RC): When this unit attacks, if your opponent's vanguard is grade 3 or greater, this unit gets [Power]+5000 until end of that battle. If you have a vanguard with only one clan, it gets [Power]+5000 until end of that battle if your opponent's vanguard is grade 2 or greater instead of grade 3 or greater."
      },
      {
        name: "Upstream Dragon",
        nameJp: "アップストリーム・ドラゴン",
        image: "assets/cards/upstream-dragon.webp",
        grade: "G2",
        qty: 4,
        section: "Main Deck",
        effect: "[AUTO](Drop): When your grade 3 or greater vanguard with a Chrono icon is placed, [COST][Counter Blast (1) or Energy Blast (3)], and call this card to (RC).\n[AUTO](RC): When this unit attacks, if your grade 3 or greater vanguard has a Chrono icon, you may have this unit get [Power]+5000 until end of that battle. If you do, at the end of that battle, put this unit on the bottom of the deck, search your deck for up to one grade 1 card with a Chrono icon, call it to a back row (RC), and shuffle the deck. If it is the first battle of this turn, and your vanguard is grade 3, you may call it to a front row (RC) instead of a back row."
      },
      {
        name: "Steam Fighter, Amber",
        nameJp: "スチームファイター アンバー",
        image: "assets/cards/steam-fighter-amber.webp",
        grade: "G2",
        qty: 1,
        section: "Main Deck",
        effect: "[AUTO]: When this unit is placed on (RC), if your vanguard has a Chrono icon, [COST][Counter Blast (1)], and draw a card. If your vanguard is grade 3 or greater, this unit gets [Power]+5000 until end of turn.\n[CONT](RC/GC) Generation Break 1: If your vanguard has a Chrono icon, this unit gets [Power]+5000/[Shield]+5000."
      },
      {
        name: "Steam Gunner, Tizkar",
        nameJp: "スチームガンナー ティズカール",
        image: "assets/cards/steam-gunner-tizkar.webp",
        grade: "G2",
        qty: 3,
        section: "Main Deck",
        effect: "[AUTO]: When this unit is put on (GC) from hand or discarded from hand while riding from the ride deck, [COST][Counter Blast (1) or Energy Blast (3)], and draw a card.\n[AUTO]: When this unit is placed on (RC), if you persona rode this turn, [COST][Counter Blast (1) or Energy Blast (3)], and you may Soul Charge (1). Until end of turn, this unit gets \"Boost\", and [Power]+5000."
      },
      {
        name: "Mystery Creepy Artillery",
        nameJp: "Mystery Creepy Artillery",
        image: "assets/cards/mystery-creepy-artillery.webp",
        grade: "G2",
        qty: 1,
        section: "Main Deck",
        effect: "[CONT]: Up to two copies of \"Mystery Creepy Artillery\" can be included in a deck. If your vanguard's grade is lower than your opponent's vanguard's grade, you can play this unit's ability ignoring grade.\n[ACT]: [COST][put this card into the drop zone], choose one unit being attacked; that unit gets [Power]+15000 until end of that battle. If you are the player who took the second turn and have not added a Persona Shield Ticket to hand by a card with the same name this fight, add a Persona Shield Ticket to your hand, and during this turn you may play one additional order, but only a Persona Shield Ticket. If your opponent Persona Rode this turn, choose one unit being attacked, and it gets [Power]+5000 until end of that battle instead."
      },
      {
        name: "Steam Scara, Gigi",
        nameJp: "スチームスカラー ジジ",
        image: "assets/cards/steam-scara-gigi.webp",
        grade: "G1",
        qty: 4,
        section: "Main Deck",
        effect: "[AUTO]: When this unit is placed on (RC), if your grade 3 or greater vanguard has a Chrono icon, this unit gets [Power]+5000 until end of turn.\n[AUTO](RC): At the end of the battle this unit attacked or boosted, if your vanguard has a Chrono icon, and you Stride this turn, [COST][put this unit into soul], and draw a card."
      },
      {
        name: "Steam Breath Dragon",
        nameJp: "スチームブレス・ドラゴン",
        image: "assets/cards/steam-breath-dragon.webp",
        grade: "G1",
        qty: 4,
        section: "Main Deck",
        effect: "[CONT](Hand): When you would discard cards from hand for the cost of your G unit's ability, you may discard this card as any grade 0~3. (This also includes the cost for Stride)\n[AUTO]: When this unit is placed on (RC), if your vanguard has a Chrono icon, perform all of the following.\n•COST[Counter Blast (1)], look at the top seven cards of your deck, choose up to one grade 3 card from among them, reveal it and put it into hand, and shuffle the deck. If you did not reveal a card, Counter Charge (1).\n•If your vanguard is grade 3 or greater, this unit gets [Power]+5000 until end of turn."
      },
      {
        name: "Steam Maiden, Arlim",
        nameJp: "スチームメイデン アルリム",
        image: "assets/cards/steam-maiden-arlim.webp",
        grade: "G1",
        qty: 3,
        section: "Main Deck",
        effect: "Sentinel.\n[AUTO]: When this unit is placed on (GC), choose one of your units, and until end of that battle, that unit cannot be hit. If you have two or more cards in hand, discard a card from hand."
      },
      {
        name: "Direful Doll, Finley",
        nameJp: "ダイアフルドール ふぃんりー",
        image: "assets/cards/direful-doll-finley.webp",
        grade: "G1",
        qty: 1,
        section: "Main Deck",
        effect: "[AUTO]: When this unit is placed on (RC), Soul Charge (1).\n[ACT](RC) 1/Turn: [COST][Soul Blast (3)], draw a card, and if your opponent's vanguard is grade 3 or greater, this unit gets [Power]+5000 until end of turn.\n[ACT](Soul): [COST][Bind this card], and Soul Charge (2)."
      },
      {
        name: "Steam Battler, Dadasig",
        nameJp: "スチームバトラー ダダシグ",
        image: "assets/cards/steam-battler-dadasig.webp",
        grade: "G0",
        qty: 4,
        section: "Main Deck",
        effect: "Critical Trigger: [Power]+5000, [Critical]+1.\nA grade 0 critical trigger unit for the Chronojet ride line, printed at 5000 power / 10000 shield."
      },
      {
        name: "Stomach Clock Gear Rabbit",
        nameJp: "腹時計付きのギアラビット",
        image: "assets/cards/stomach-clock-gear-rabbit.webp",
        grade: "G0",
        qty: 4,
        section: "Main Deck",
        effect: "Critical Trigger: [Power]+5000, [Critical]+1.\nA grade 0 critical trigger unit released alongside Steam Battler, Dadasig and Lucky Pot, Dracokid."
      },
      {
        name: "Steam Maiden, Ururu",
        nameJp: "スチームメイデン ウルル",
        image: "assets/cards/steam-maiden-ururu.webp",
        grade: "G0",
        qty: 4,
        section: "Main Deck",
        effect: "Front Trigger: [Power]+10000.\nA grade 0 front trigger unit for the Chronojet ride line, printed at 5000 power / 15000 shield."
      },
      {
        name: "Diabolos Girls, Natalia",
        nameJp: "ディアブロスガールズ ナタリア",
        image: "assets/cards/diabolos-girls-natalia.png",
        grade: "G0",
        qty: 3,
        section: "Main Deck",
        effect: "[CONT](GC): If your opponent's vanguard is grade 3 or greater, this unit gets [Shield]+5000.\n(Deck contains 3 total copies of this card across two different print rarities, shown as separate entries in the source decklist.)"
      },
      {
        name: "Chronodragon Nextage",
        nameJp: "クロノドラゴン・ネクステージ",
        image: "assets/cards/chronodragon-nextage.webp",
        grade: "G (Stride/G unit)",
        qty: 4,
        section: "Stride",
        effect: "(This card cannot be in your main deck)\n[Stride]-Stride Step-COST[Choose one or more cards with the sum of their grades being 3 or greater from your hand, and discard them], and Stride this card on your (VC) from face down.\n[CONT]: This card can only be Stride if your vanguard has a Chrono icon.\n[AUTO](VC): At the end of the battle this unit attacked a vanguard, COST[Counter Blast (1) & discard a card from hand & turn a card with a Chrono icon and the same card name as this card from G zone face up], put this unit into G zone face up, choose one of your vanguards with a Chrono icon, [Stand] it, and it gets drive -2 until end of turn. COST[Bind a card with \"Chronojet\" in its card name from hand or drop], and that unit gets drive +1 until end of turn. If your G zone has three or more face up cards, it gets drive +2 instead of +1."
      },
      {
        name: "Interdimensional Dragon, Mystery-Flare Dragon",
        nameJp: "時空竜 ミステリーフレア・ドラゴン",
        image: "assets/cards/mystery-flare-dragon.webp",
        grade: "G (Stride/G unit)",
        qty: 4,
        section: "Stride",
        effect: "(This card cannot be in your main deck)\n[Stride]-Stride Step-COST[Choose one or more cards with the sum of their grades being 3 or greater from your hand, and discard them], and Stride this card on your (VC) from face down.\n[CONT]: This card can only be Stride if your vanguard has a Chrono icon.\n[ACT](VC) 1/Turn: COST[Turn a card from G zone face up], and perform all of the following.\n•Until the end of your opponent's next turn, you get \"All of your front row units get [Power]+5000.\". Choose one of your rear-guards, and it gets \"[AUTO](RC): When your vanguard attacks, [Stand] this unit.\" until end of turn.\n•If your G zone has five or more face up cards, until end of turn, this unit gets \"[AUTO](VC): At the end of the battle this unit attacked, COST[discard four cards with different grades from hand], and you get an additional turn. During that additional turn, you skip the ride phase, and you cannot Stride.\"."
      },
      {
        name: "Interdimensional Dragon, Chronoscommand Dragon",
        nameJp: "時空竜 クロノスコマンド・ドラゴン",
        image: "assets/cards/chronoscommand-dragon.png",
        grade: "G (Stride/G unit)",
        qty: 4,
        section: "Stride",
        effect: "This card cannot be placed in your main deck. Grade 4 / Triple Drive.\n[Stride] -Stride Step-: released when both players' vanguards are grade 3 or greater; choose cards from your hand with a total grade of 3 or greater and discard them to [Stride] this card on your (VC) from face down.\n[ACT](VC): [COST][Counter-Blast 2, Soul-Blast 1, discard a card from your hand], your opponent puts all of their rear-guards on the bottom of their deck in any order."
      }
    ]
  },
  {
    id: "nightrose-deck",
    name: "Nightrose Standard",
    clan: "Stoicheia",
    image: "assets/cards/vampire-princess-of-night-fog-nightrose.webp",
    cards: [
      {
        name: "Vampire Princess of Night Fog, Nightrose",
        nameJp: "夜霧の吸血姫 ナイトローゼ",
        image: "assets/cards/vampire-princess-of-night-fog-nightrose.webp",
        grade: "G3",
        section: "Ride Line",
        effect: "[AUTO](VC) 1/Turn Generation Break 2: When your rear-guard is retired, COST[discard the top three cards of the deck], and you may call that retired card to (RC).\n[AUTO](VC): When your G unit Strides during your turn, COST[Counter Blast (1)], choose up to one card from your drop, call it to (RC), and that unit gets [Power]+2000 until end of turn."
      },
      {
        name: "Pirate Swordsman, Colombard",
        nameJp: "海賊剣士 コロンバール",
        image: "assets/cards/pirate-swordsman-colombard.webp",
        grade: "G2",
        section: "Ride Line",
        effect: "[AUTO]: Hollow (When placed on (RC), you may have it become hollowed. If you do, retire it at the end of turn)\n[AUTO]: When this unit is rode upon by a grade 3 with \"Nightrose\" in its card name, COST[Soul Blast (1)], look at the top seven cards of your deck, choose up to two normal units without sentinel from among them, reveal them, choose one of the revealed cards, put it into hand, discard the rest of the revealed cards, and shuffle the deck.\n[AUTO](RC): When this unit attacks, if this unit is hollowed, this unit gets [Power]+5000 until end of that battle."
      },
      {
        name: "Parting Shade",
        nameJp: "パーティング・シェイド",
        image: "assets/cards/parting-shade.webp",
        grade: "G1",
        section: "Ride Line",
        effect: "[AUTO]: When this unit is placed by riding from \"Undying Departed, Grenache\", draw a card, and you get a \"Vampire Princess of Night Fog, Nightrose\" crest."
      },
      {
        name: "Undying Departed, Grenache",
        nameJp: "死せざる死者 グルナッシュ",
        image: "assets/cards/undying-departed-grenache.webp",
        grade: "G0",
        section: "Ride Line",
        effect: "[AUTO]: When this unit is rode upon, if you went second, draw a card."
      },
      {
        name: "Sea Strike Dragon, Enlargulv",
        nameJp: "海撃竜 インラージガルヴ",
        image: "assets/cards/sea-strike-dragon-enlargulv.webp",
        grade: "G3",
        section: "Main Deck",
        effect: "[AUTO]: When this unit is placed on (RC) or put on (GC), choose up to one grade 4 card from your hand, and reveal it. If you revealed a card, or your vanguard is grade 4, perform one of the following according to the circle this unit is on.\n•(RC) - COST[Soul Blast (1)], choose a grade 2 or greater card with a different card name from this unit from your drop, and put it into hand.\n•(GC) - This unit gets [Shield]+15000 until end of that battle.\n[AUTO]: When this card is discarded from hand while riding a grade 3 from the ride deck or paying the cost for Stride, draw a card."
      },
      {
        name: "Mighty Rogue, Nightstorm",
        nameJp: "一鬼当千 ナイトストーム",
        image: "assets/cards/mighty-rogue-nightstorm.webp",
        grade: "G3",
        section: "Main Deck",
        effect: "[AUTO]: Hollow (When placed on (RC), you may have it become hollowed. If you do, retire it at the end of turn)\n[CONT](RC) Generation Break 2: During your turn, if this unit is hollowed, this unit gets [Power]+10000.\n[AUTO]: When this card is discarded from hand while paying the cost for Stride, draw a card."
      },
      {
        name: "Ghost Chase",
        nameJp: "ゴースト・チェイス",
        image: "assets/cards/ghost-chase.webp",
        grade: "G2",
        section: "Main Deck",
        effect: "Choose one of your units, and it gets [Power]+5000 until end of that battle. Choose one of your rear-guards not being attacked, and return it to your hand."
      },
      {
        name: "Protection: Twincast",
        nameJp: "双つに連なる守護の法陣",
        image: "assets/cards/protection-twincast.webp",
        grade: "G2",
        section: "Main Deck",
        effect: "[Regalis Piece] (You may only have one Regalis Piece in your deck, and use it a total of one time in a fight.)\nChoose one of your units being attacked, and it gets [Power]+10000 until end of that battle.\n[CONT]: This card's [AUTO] ability can be resolved even if you have resolved a [Regalis Piece] ability this fight.\n[AUTO](Drop): When your unit is attacked, COST[remove this card from drop], choose one of your units being attacked, and it gets [Power]+5000 until end of that battle for each grade of that unit."
      },
      {
        name: "Ransack Shade",
        nameJp: "ランサック・シェイド",
        image: "assets/cards/ransack-shade.webp",
        grade: "G2",
        section: "Main Deck",
        effect: "[AUTO]: Hollow (When placed on (RC), you may have it become hollowed. If you do, retire it at the end of turn)\n[AUTO]: If this unit was placed by the ability of your heart with \"Nightrose\" in its card name, this cost can be paid with Energy Blast (3) instead. When this unit is placed on (RC) during the ride phase or main phase, if you have a vanguard with only «Granblue» for its clan, COST[Counter Blast (1)], and perform one of the following.\n•Draw a card.\n•If your vanguard is grade 3 or greater, choose a card from your drop, and call it to (RC).\n[AUTO](RC): When this unit becomes hollowed, if you have a \"Vampire Princess of Night Fog, Nightrose\" crest, this unit gets [Power]+5000 until end of turn."
      },
      {
        name: "Marauding Shade",
        nameJp: "マローディング・シェイド",
        image: "assets/cards/marauding-shade.webp",
        grade: "G2",
        section: "Main Deck",
        effect: "[AUTO]: Hollow (When placed on (RC), you may have it become hollowed. If you do, retire it at the end of turn)\n[AUTO](RC): When this unit becomes hollowed, if you have a \"Vampire Princess of Night Fog, Nightrose\" crest, this unit gets [Power]+5000 until end of turn. If your drop has ten or more cards, it gets [Power]+10000 instead of +5000.\n[AUTO]: When this unit is put on (GC), if you have a \"Vampire Princess of Night Fog, Nightrose\" crest, this unit gets [Shield]+5000 until end of turn. If your drop has ten or more cards, it gets [Shield]+10000 instead of +5000."
      },
      {
        name: "Mutual Feelings Maiden, Pense",
        nameJp: "相思の乙女 パンセ",
        image: "assets/cards/mutual-feelings-maiden-pense.webp",
        grade: "G2",
        section: "Main Deck",
        effect: "[Ace Unit] (You may only have one Ace Unit in a deck)\n[Unique Skill]-[AUTO]: When this unit is placed on (RC) other than during the battle phase, this unit gets [Power]+5000 until end of turn. COST[Energy Blast (3)], look at the top seven cards of your deck, choose up to one card from among them, discard it, and shuffle the deck. Choose up to one card with grade less than or equal to your vanguard from your drop, and call it to (RC). (You may only use Unique Skills a total of once per fight among all your cards)\n[AUTO](RC): When this unit attacks, if your opponent's vanguard is grade 3 or greater, until end of that battle, this unit gets [Power]+5000, and if your drop has ten or more cards, it also gets [Power]+5000."
      },
      {
        name: "Corpse Hunting Rend Cataclysm, Roveena & Zuin",
        nameJp: "屍猟裂災 ロヴィーナ＆ズウィン",
        image: "assets/cards/corpse-hunting-rend-cataclysm-roveena-and-zuin.webp",
        grade: "G2",
        section: "Main Deck",
        effect: "[AUTO]: When this unit is placed on (RC) from hand other than during the battle phase, perform one of the following.\n•COST[Counter Blast (1)], look at the top card of your deck, and put it on the bottom of the deck, or discard it. Choose a grade 2 or less card from your drop, and call it to (RC).\n•COST[Energy Blast (2)], look at the top card of your deck, put it on the bottom of the deck or into soul, choose one of your opponent's rear-guards, and put it into soul.\n[AUTO](RC): When this unit attacks, if your opponent's vanguard is grade 3 or greater, this unit gets [Power]+5000 until end of that battle. If you have a vanguard with only one clan, it gets [Power]+5000 until end of that battle if your opponent's vanguard is grade 2 or greater instead of grade 3 or greater."
      },
      {
        name: "Insetti Omertà",
        nameJp: "蟲の掟",
        image: "assets/cards/insetti-omerta.webp",
        grade: "G2",
        section: "Main Deck",
        effect: "[CONT]: You may only have up to two \"Insetti Omertà\" in a deck.\nIf your vanguard's grade is less than your opponent's vanguard's grade, this ability can be played while ignoring grade. COST[Remove this card], choose a unit being attacked, until end of that battle, it gets [Power]+15000, and perform all of the following.\n•If you went second, and you did not put a Persona Shield ticket into hand by the ability of a card with the same card name as this card this fight, put a Persona Shield ticket into hand, and until end of turn, you can play an additional order, and cannot play orders other than Persona Shield tickets.\n•If your opponent persona rode this turn, choose a unit being attacked, and it gets [Power]+5000 until end of that battle."
      },
      {
        name: "Graeme the Ghostie",
        nameJp: "お化けのぐれーむ",
        image: "assets/cards/graeme-the-ghostie.webp",
        grade: "G1",
        section: "Main Deck",
        effect: "[AUTO](Drop): When your vanguard with \"Ghostie\" in its card name is placed, if all of your rear-guards have a different name from this card, you may call this card to (RC).\n[AUTO](RC/Hand): At the beginning of the guard step of the battle your unit with only «Granblue» for its clan was attacked, COST[put this card into drop], choose a unit being attacked, and it gets [Power]+10000 until end of that battle. (Performed before calling guardians and intercepting)"
      },
      {
        name: "Witch Doctor of Powdered Bone, Negrobone",
        nameJp: "粉骨の呪術師 ネグロボーン",
        image: "assets/cards/witch-doctor-of-powdered-bone-negrobone.webp",
        grade: "G1",
        section: "Main Deck",
        effect: "[AUTO](RC): At the end of the battle this unit boosted and it was placed from drop this turn, if you have a \"Vampire Princess of Night Fog, Nightrose\" crest, COST[retire this unit], and draw a card."
      },
      {
        name: "Waterspout Djinn",
        nameJp: "竜巻のジン",
        image: "assets/cards/waterspout-djinn.webp",
        grade: "G1",
        section: "Main Deck",
        effect: "Sentinel.\n[AUTO]: When this unit is put on (GC), choose one of your units, and it cannot be hit until end of that battle. If your hand has two or more cards, choose a card from your hand, and discard it."
      },
      {
        name: "Cam the Ghostie",
        nameJp: "お化けのきゃむ",
        image: "assets/cards/cam-the-ghostie.webp",
        grade: "G1",
        section: "Main Deck",
        effect: "[AUTO]: Hollow (When placed on (RC), you may have it become hollowed. If you do, retire it at the end of turn)\n[AUTO]: When this unit is placed on (RC) from hand, if you have a \"Vampire Princess of Night Fog, Nightrose\" crest, look at the top five cards of your deck, choose up to one card from among them, discard it, and shuffle the deck.\n[CONT](RC): During your turn, if this unit is hollowed, this unit gets [Power]+5000."
      },
      {
        name: "Tommy the Ghostie Brothers",
        nameJp: "お化けのとみー兄弟",
        image: "assets/cards/tommy-the-ghostie-brothers.webp",
        grade: "G1",
        section: "Main Deck",
        effect: "[CONT](Hand): While you are paying the cost for [Stride], this card may be discarded as a grade 3.\n[ACT](Hand): If you have a \"Vampire Princess of Night Fog, Nightrose\" crest, COST[discard this card], search your deck or drop for up to one grade 3 card with \"Nightrose\" in its card name, reveal it and put it into hand, and if you searched the deck, shuffle the deck."
      },
      {
        name: "Abyss Temptation",
        nameJp: "深淵誘い",
        image: "assets/cards/abyss-temptation.webp",
        grade: "G0",
        section: "Main Deck",
        effect: "Critical Trigger: [Power]+10000, [Critical]+1.\nA grade 0 critical trigger unit for the Nightrose ride line, with no additional abilities beyond its trigger effect, printed at 5000 power / 15000 shield."
      },
      {
        name: "Lost Child of Attachment",
        nameJp: "愛執の迷い子",
        image: "assets/cards/lost-child-of-attachment.webp",
        grade: "G0",
        section: "Main Deck",
        effect: "Draw Trigger: [Power]+10000, draw a card.\nA grade 0 draw trigger unit for the Nightrose ride line, with no additional abilities beyond its trigger effect, printed at 5000 power / 5000 shield."
      },
      {
        name: "Grudgeful Hatchet",
        nameJp: "怨みの手斧",
        image: "assets/cards/grudgeful-hatchet.webp",
        grade: "G0",
        section: "Main Deck",
        effect: "Front Trigger: [Power]+10000.\nA grade 0 front trigger unit for the Nightrose ride line, with no additional abilities beyond its trigger effect, printed at 5000 power / 15000 shield."
      },
      {
        name: "Elegy Pixy",
        nameJp: "哀歌の妖精",
        image: "assets/cards/elegy-pixy.webp",
        grade: "G0",
        section: "Main Deck",
        effect: "Heal Trigger: [Power]+10000. (You may only have up to four [Heal] triggers in a deck.)\nA grade 0 heal trigger unit for the Nightrose ride line, with no additional abilities beyond its trigger effect, printed at 5000 power / 15000 shield."
      },
      {
        name: "Source Dragon Deity of Blessings, Blessfavor",
        nameJp: "天恵の源竜王 ブレスファボール",
        image: "assets/cards/source-dragon-deity-of-blessings-blessfavor.webp",
        grade: "G0",
        section: "Main Deck",
        effect: "Over Trigger: [Power]+100 Million.\n(You may only have one [Over] trigger in a deck.) When revealed as a trigger, remove that card, draw a card, choose one of your units, and it gets [Power]+100 Million until end of turn. If revealed during drive check, activate its additional effect instead.\nAdditional Effect - Draw a card. Choose one of your units, and it gets [Critical]+1 until end of turn. All of your front row units get [Power]+10000. If your damage zone has the same number of cards as your opponent's or more, choose a card from your damage zone, and heal it."
      },
      {
        name: "Pirate King of Redemption, Dragut",
        nameJp: "贖いの海賊王 ドラクート",
        image: "assets/cards/pirate-king-of-redemption-dragut.webp",
        grade: "G (Stride/G unit)",
        section: "Stride",
        effect: "(This card cannot be in your main deck)\n[Stride]-Stride Step-COST[Choose one or more cards with the sum of their grades being 3 or greater from your hand, and discard them], and Stride this card on your (VC) from face down. (When you Stride, your original vanguard becomes a heart card, and this unit gets that card's [Power] and card name. At the end of the turn, return this unit face up)\n[ACT](VC) 1/Turn: COST[Counter Blast (1) & turn a card with the same card name as this card from G zone face up], choose a card from your drop, call it to (RC), and it gets \"[AUTO](RC): When your vanguard attacks, if this unit is hollowed, [Stand] this unit.\" until end of turn. If you called a card with the Hollow ability, your opponent chooses one of their rear-guards, and retires it."
      },
      {
        name: "Mist Phantasm Pirate King, Nightrose",
        nameJp: "霧幻の海賊王 ナイトローゼ",
        image: "assets/cards/mist-phantasm-pirate-king-nightrose.webp",
        grade: "G (Stride/G unit)",
        section: "Stride",
        effect: "(This card cannot be in your main deck)\n[Stride]-Stride Step-COST[Discard a grade 3 card with \"Nightrose\" in its card name from your hand], and Stride this card on your (VC) from face down. (When you Stride, your original vanguard becomes a heart card, and this unit gets that card's [Power] and card name. At the end of the turn, return this unit face up)\n[AUTO](VC) Generation Break 2: When this unit attacks a vanguard, COST[Counter Blast (1) & retire two rear-guards], choose up to two grade 2 or greater cards with different card names from your drop, and call them to (RC). If your drop has ten or more cards, this unit gets [Critical]+1 until end of that battle, and if your drop has fifteen or more cards, all of those called units get [Power]+10000 until end of turn."
      },
      {
        name: "Ghostie Great King, Obadiah",
        nameJp: "お化け大王 おばだいあ",
        image: "assets/cards/ghostie-great-king-obadiah.webp",
        grade: "G (Stride/G unit)",
        section: "Stride",
        effect: "(This card cannot be in your main deck)\n[Stride]-Stride Step-COST[Choose one or more cards with the sum of their grades being 3 or greater from your hand, and discard them], and Stride this card on your (VC) from face down. (When you Stride, your original vanguard becomes a heart card, and this unit gets that card's [Power] and card name. At the end of the turn, return this unit face up)\n[ACT](VC) 1/Turn: COST[Turn a card from G zone face up], look at the top five cards of your deck, choose up to one card from among them, discard it, and shuffle the deck. Choose up to one card from your drop, and call it to (RC). If you called a unit with the Hollow ability, that unit gets [Power]+5000 until end of turn."
      }
    ]
  },
  {
    id: "heartluru-deck",
    name: "Heartluru Deck",
    clan: "Dark States",
    image: "assets/cards/sugary-and-scary-land-heartluru.webp",
    cards: [
      {
        name: "Sugary and Scary Land, Heartluru",
        image: "assets/cards/sugary-and-scary-land-heartluru.webp",
        grade: "G3",
        section: "Ride Line",
        effect: "[CONT](VC): During your turn, if your order zone has three or more \"Toys Are Made for Children\", all of your front row units get [Power]+5000.\n[ACT](VC)[1/Turn]: [COST][Energy-Blast 3], choose up to the same number of [Happy Toys] from your soul as the number of \"Toys Are Made for Children\" in your order zone, and call them to (RC).\n[AUTO](VC)[1/Turn]: When this unit attacks, [COST][Counter-Blast 1], and perform all of the following according to the number of \"Toys Are Made for Children\" in your order zone.\n・Two or more - Choose one of your front row [Happy Toys], [Stand] it, and it gets [Power]+10000 until end of turn.\n・Three or more - Until end of turn, this unit gets [Power]+5000, and if your opponent's vanguard is grade 3 or greater, it also gets drive +1.\n・Four or more - Choose one of your front row [Happy Toys], [Stand] it, and it gets [Power]+10000 until end of turn."
      },
      {
        name: "Coaster Shark",
        image: "assets/cards/coaster-shark.webp",
        grade: "G2",
        section: "Ride Line",
        effect: "[AUTO]: When this unit is placed by riding from \"Nutcracker Soldier, Nutcrumbs\", [COST][reveal a grade 3 card with \"Heartluru\" in its card name from the ride deck], search your deck for up to one \"Toys Are Made for Children\", reveal it and put it into hand, and shuffle the deck.\n[AUTO]Front Row Right (RC)[1/Turn]: At the end of the battle this unit attacked a rear-guard, if your order zone has a \"Toys Are Made for Children\", and this unit was placed on (RC) from soul this turn, [COST][Soul-Blast 1], and [Stand] this unit.\n[Happy Toys] (This card is a Happy Toys made for children)"
      },
      {
        name: "Nutcracker Soldier, Nutcrumbs",
        image: "assets/cards/nutcracker-soldier-nutcrumbs.webp",
        grade: "G1",
        section: "Ride Line",
        effect: "[AUTO]: When this unit is placed by riding from \"Cute Teddy Bear, Titi\", [COST][reveal a grade 3 card with \"Heartluru\" in its card name from the ride deck], search your deck for up to one \"Toys Are Made for Children\", reveal it and put it into hand, and shuffle the deck.\n[AUTO]Back Row Center (RC): When this unit is placed by a card's ability, if your opponent's vanguard is grade 3 or greater, and your bind zone does not have a \"Cute Teddy Bear, Titi\", [COST][Counter-Blast 1 & bind a \"Cute Teddy Bear, Titi\" from soul], search your deck for up to one \"Toys Are Made for Children\", reveal it and put it into hand, and shuffle the deck.\n[Happy Toys] (This card is a Happy Toys made for children)"
      },
      {
        name: "Cute Teddy Bear, Titi",
        image: "assets/cards/cute-teddy-bear-titi.webp",
        grade: "G0",
        section: "Ride Line",
        effect: "[AUTO]: When this unit is rode upon, if you went second, draw a card.\n[Happy Toys] (This card is a Happy Toys made for children)"
      },
      {
        name: "Fire Regalis",
        image: "assets/cards/fire-regalis.webp",
        grade: "G3",
        section: "Main Deck",
        effect: "Regalis Piece (You may only have one Regalis Piece in your deck, and use it a total of one time in a fight)\n[CONT]: This card cannot be played.\n[ACT](Hand)/(Drop): [COST][Remove this card], look at the top five cards of your deck, choose up to one card from among them, and reveal it. If you did not reveal a card, shuffle the deck, and draw a card. If you revealed a card, perform one of the following, and shuffle the deck.\n・If the revealed card is a [Glitter], put it into hand.\n・If the revealed card is less than or equal to your vanguard's grade, call it to (RC)."
      },
      {
        name: "Toys Monster, Blavyloss",
        image: "assets/cards/toys-monster-blavyloss.webp",
        grade: "G2",
        section: "Main Deck",
        effect: "[AUTO]: When this unit is placed on (RC), if your order zone has a \"Toys Are Made for Children\", [COST][Counter-Blast 1], draw a card, and if your opponent's vanguard is grade 3 or greater, this unit gets [Power]+5000 until end of turn.\n[AUTO]Front Row Left (RC): When this unit [Stand] by the ability of your grade 3 or greater vanguard with \"Heartluru\" in its card name, this unit gets [Critical]+1 until end of turn.\n[Happy Toys] (This card is a Happy Toys made for children)"
      },
      {
        name: "Giant Fluffy",
        image: "assets/cards/giant-fluffy.webp",
        grade: "G2",
        section: "Main Deck",
        effect: "[AUTO]: When this unit is placed on (RC), [COST][Soul-Blast 2], choose a \"Toys Are Made for Children\" from your drop or face up damage zone cards, and put it into hand. If you put a card from the damage zone, put the top card of your deck into the damage zone.\n[AUTO]Front Row Right (RC): When this unit [Stand] by the ability of your grade 3 or greater vanguard with \"Heartluru\" in its card name, until end of turn, this unit gets \"[CONT](RC): During the battle this unit attacked, when your opponent would call cards from hand to (GC), they must call two or more at the same time.\", and [Power]+10000.\n[Happy Toys] (This card is a Happy Toys made for children)"
      },
      {
        name: "Fashion Doll, Ruby Rouge",
        image: "assets/cards/fashion-doll-ruby-rouge.webp",
        grade: "G1",
        section: "Main Deck",
        effect: "[AUTO]: When this card is discarded from hand during your ride phase, you may reveal a grade 3 card with \"Heartluru\" in its card name from your ride deck. If you revealed a card, or you have a grade 3 or greater vanguard with \"Heartluru\" in its card name, [COST][Counter-Blast 1 or Energy-Blast 3], and draw a card.\n[ACT](RC): If you have a grade 3 or greater vanguard with \"Heartluru\" in its card name, and your card with the same card name as this card was not bound this turn, [COST][bind this unit], choose a [Happy Toys] from your drop, and call it to (RC).\n[Happy Toys] (This card is a Happy Toys made for children)"
      },
      {
        name: "Block Horse",
        image: "assets/cards/block-horse.webp",
        grade: "G1",
        section: "Main Deck",
        effect: "[CONT]Back Row Right (RC): This unit gets \"Intercept\", and can intercept from the back row.\n[CONT](GC): If your order zone has a \"Toys Are Made for Children\", this unit gets [Shield]+5000.\n[Happy Toys] (This card is a Happy Toys made for children)"
      },
      {
        name: "Sparkly Bunny",
        image: "assets/cards/sparkly-bunny.webp",
        grade: "G1",
        section: "Main Deck",
        effect: "[AUTO]: When this unit is placed on (RC), if your order zone has a \"Toys Are Made for Children\", look at the top three cards of your deck, choose up to one card from among them, put it into soul, and shuffle the deck.\n[AUTO]Back Row Left (RC): When your [Happy Toys] in the same column as this unit [Stand] by your card's ability, you may [Stand] this unit. If you [Stand] it, at the end of that turn, retire this unit.\n[Happy Toys] (This card is a Happy Toys made for children)"
      },
      {
        name: "Purple Jeweled Beast, Almethys",
        image: "assets/cards/purple-jeweled-beast-almethys.webp",
        grade: "G1",
        section: "Main Deck",
        effect: "[AUTO]: When this unit is placed on (RC) or put on (GC), [COST][put a total of two cards from soul or drop that were in the ride deck into ride deck face up], and perform either of the following according to the circle this unit is on.\n・(RC) - [Counter-Charge 1].\n・(GC) - This unit gets [Shield]+15000 until end of that battle."
      },
      {
        name: "Darkside Mirror Master",
        image: "assets/cards/darkside-mirror-master.webp",
        grade: "G1",
        section: "Main Deck",
        effect: "Sentinel (You may only have up to four cards with \"[CONT]:Sentinel\" in a deck.)\n[AUTO]: When this unit is put on (GC), choose one of your units, and it cannot be hit until end of that battle. If your hand has two or more cards, choose a card from your hand, and discard it."
      },
      {
        name: "Opener of Heart, Philya",
        image: "assets/cards/opener-of-heart-philya.webp",
        grade: "G1",
        section: "Main Deck",
        effect: "[AUTO](RC): When this unit boosts, if your opponent has one or less rear-guards, or you played an order this turn, this unit gets [Power]+5000 until end of that battle, and at the end of that battle, [COST][put this unit into soul], and draw a card."
      },
      {
        name: "Elementaria Sanctitude",
        image: "assets/cards/elementaria-sanctitude.webp",
        grade: "G1",
        section: "Main Deck",
        effect: "[CONT]: Sentinel (You may only have up to four cards with \"[CONT]: Sentinel\" in a deck.)\n[CONT]: You may only have one \"Elementaria Sanctitude\" in a deck.\nIf your opponent's vanguard has \"Triple Drive\", this ability can be played without paying the cost.\nPlay this with [COST][discard a card from hand] if your vanguard is grade 3 or less!\nChoose one of your units, and it cannot be hit until end of that battle. Remove this card."
      },
      {
        name: "Toys Are Made for Children",
        image: "assets/cards/toys-are-made-for-children.webp",
        grade: "G1",
        section: "Main Deck",
        effect: "(After a set order is played, put it into the order zone)\n[CONT]: If your vanguard is a [Happy Toys], or you have a grade 3 or greater vanguard with \"Heartluru\" in its card name, this card gets all of the following.\n・[AUTO]: When this card is put into the order zone, look at the top five cards of your deck, choose up to two [Happy Toys] from among them, reveal them, choose up to one card from among the revealed cards, put it into hand, put the rest of the revealed cards into soul, and shuffle the deck.\n・[ACT]Order Zone: [COST][Rest two cards with the same card name as this card from the order zone], choose up to one [Happy Toys] from your drop, and put it into soul."
      },
      {
        name: "Hades Dragon Deity of Resentment, Gallmageheld",
        image: "assets/cards/hades-dragon-deity-of-resentment-gallmageheld.webp",
        grade: "G0",
        section: "Main Deck",
        effect: "Over Trigger: [Power]+100 Million.\n(You may only have one [Over] trigger in a deck.) When revealed as a trigger, remove that card, draw a card, choose one of your units, and it gets [Power]+100 Million until end of turn. If revealed during drive check, activate its additional effect instead.\nAdditional Effect - You get \"During your turn, all of your vanguards get [Power]+10000/[Critical]+1\" until end of this fight."
      },
      {
        name: "Swanky Enthraller",
        image: "assets/cards/swanky-enthraller.webp",
        grade: "G0",
        section: "Main Deck",
        effect: "Critical Trigger: [Power]+10000, [Critical]+1.\nWhen revealed as a trigger, choose one of your units, and it gets [Critical]+1 until end of turn. Then, choose one of your units, and it gets [Power]+10000 until end of turn."
      },
      {
        name: "Silky Sky Actress",
        image: "assets/cards/silky-sky-actress.webp",
        grade: "G0",
        section: "Main Deck",
        effect: "Draw Trigger: [Power]+10000, draw a card.\nWhen revealed as a trigger, draw a card. Then, choose one of your units, and it gets [Power]+10000 until end of turn."
      },
      {
        name: "Intrepid Spinner",
        image: "assets/cards/intrepid-spinner.webp",
        grade: "G0",
        section: "Main Deck",
        effect: "Power Trigger: [Power]+10000 (front row units only).\nWhen revealed as a trigger, all of your front row units get [Power]+10000 until end of turn."
      },
      {
        name: "Gambling Juggler",
        image: "assets/cards/gambling-juggler.webp",
        grade: "G0",
        section: "Main Deck",
        effect: "Heal Trigger: [Power]+10000.\n(You may only have up to four [Heal] triggers in a deck.) When revealed as a trigger, choose one of your units, and it gets [Power]+10000 until end of turn. Then, if the number of cards in your damage zone is equal to or more than your opponent's, choose a card from your damage zone, and heal it."
      }
    ]
  },
  {
    id: "jewel-knight-deck",
    name: "Jewel Knight",
    clan: "Keter Sanctuary",
    image: "assets/cards/leading-jewel-knight-salome.webp",
    cards: [
      {
        name: "Leading Jewel Knight, Salome",
        image: "assets/cards/leading-jewel-knight-salome.webp",
        grade: "G3",
        section: "Main Deck",
        effect: "[AUTO](VC)[LB4]: When this unit attacks, if you have four or more rear-guards with \"Jewel Knight\" in their card names, this unit gets [Power]+2000/[Critical]+1 until end of that battle.\n[ACT](VC): [COST][Counter Blast 2 cards with \"Jewel Knight\" in their card names], search your deck for up to one card with \"Jewel Knight\" in its card name, call it to (RC), and shuffle your deck."
      },
      {
        name: "Broken Heart Jewel Knight, Ashlei \"Reverse\"",
        image: "assets/cards/broken-heart-jewel-knight-ashlei-reverse.webp",
        grade: "G3",
        section: "Main Deck",
        effect: "[ACT](VC) 1/Turn: [COST][Soul Blast 2 & Lock one of your rear-guards], choose one of your opponent's front row rear-guards, retire it, look at the top four cards of your deck, choose up to one card with \"Jewel Knight\" in its card name from among them, call it to (RC), and put the rest on the bottom of your deck in any order.\n[AUTO](VC): When this unit attacks, if you have two or more locked cards, [COST][Counter Blast 1], search your deck for up to two grade 2 or lower cards with \"Jewel Knight\" in their card names, call them to (RC), shuffle your deck, and for each of your locked cards, this unit gets [Power]+10000 until end of turn. If you have three or more locked cards, until end of that battle, your opponent cannot call sentinels from hand to (GC)."
      },
      {
        name: "Leading Jewel Knight, Salome (V Series)",
        image: "assets/cards/leading-jewel-knight-salome-v.webp",
        grade: "G3",
        section: "Main Deck",
        effect: "[AUTO](VC)1/Turn: At the end of the battle this unit attacked, [COST][Counter Blast 1], choose any number of cards with \"Jewel Knight\" in their card name from your hand, and call them to (RC) with units. Then, if you called three or more cards, and your opponent's vanguard is grade 3 or greater, [COST][Soul Blast 4], and [Stand] this unit.\n[AUTO](VC/RC): When your other unit is placed on this unit's circle, [COST][Counter Blast 1], and that placed unit gets [Power]+10000/drive+1 until end of turn.\n(An earlier printing of Leading Jewel Knight, Salome, kept as its own entry since its ability is different from the version above, which has the [LB4] ability instead.)"
      },
      {
        name: "Pure Heart Jewel Knight, Ashlei",
        image: "assets/cards/pure-heart-jewel-knight-ashlei-dz.webp",
        grade: "G3",
        section: "Main Deck",
        effect: "[AUTO](VC/RC): At the end of the battle this unit attacked, [COST][Soul Blast 2], search your deck for up to one grade 2 or less card with \"Jewel Knight\" in its card name, call it to (RC), and shuffle your deck. If this unit is on (VC), search for up to two cards instead of one.\n[AUTO](VC/RC): When your other unit is placed on this unit's circle, [COST][Counter Blast 1], and that placed unit gets [Critical]+1 until end of turn."
      },
      {
        name: "Dogmatize Jewel Knight, Sybill",
        image: "assets/cards/dogmatize-jewel-knight-sybill.webp",
        grade: "G2",
        section: "Main Deck",
        effect: "[AUTO](VC/RC): When this unit attacks, [COST][put one grade 2 or less card from your hand into your soul], and draw a card.\n[AUTO](VC/RC): When your other unit is placed on this unit's circle, look at three cards from the top of your deck, choose up to one grade 2 or less card with \"Jewel Knight\" in its card name from among them, call it to (RC), and put the rest on the bottom of your deck in any order."
      },
      {
        name: "Banding Jewel Knight, Miranda",
        image: "assets/cards/banding-jewel-knight-miranda.webp",
        grade: "G2",
        section: "Main Deck",
        effect: "[AUTO](RC): When this unit attacks while not boosted, if you have a vanguard with \"Jewel Knight\" in its card name, [COST][Counter Blast 1], choose one of your vanguards, and until end of that battle, increase or decrease this unit's [Power] to match that unit's [Power].\n[AUTO](VC/RC): When your other unit is placed on this unit's circle, [COST][Soul Charge 1], and if you have no face up cards in your damage zone, [COST][Counter Charge 1]."
      },
      {
        name: "Jewel Knight, Swordmy",
        image: "assets/cards/jewel-knight-swordmy.webp",
        grade: "G2",
        section: "Main Deck",
        effect: "[AUTO]: [COST][Counter Blast 1 card with \"Jewel Knight\" in its card name] When this unit is placed on (RC), you may pay the cost. If you do, search your deck for up to one grade 1 or less card with \"Jewel Knight\" in its card name, call it to (RC), and shuffle your deck."
      },
      {
        name: "Explode Jewel Knight, Laile",
        image: "assets/cards/explode-jewel-knight-laile.webp",
        grade: "G2",
        section: "Main Deck",
        effect: "[AUTO](RC): When it attacks, [COST][put two normal units from your drop zone on the bottom of your deck in any order], [COST][Soul Charge 1], and this unit gets [Power]+5000 until end of that battle.\n[AUTO](VC/RC): When your other unit is placed on this unit's circle, that placed unit gets [Power]+10000 until end of turn."
      },
      {
        name: "Fruiting Jewel Knight, Eunice",
        image: "assets/cards/fruiting-jewel-knight-eunice.webp",
        grade: "G1",
        section: "Main Deck",
        effect: "[AUTO](RC): At the end of the battle this unit boosted, [COST][put one normal unit from your drop on the bottom of your deck], and [COST][Soul Charge 1]. You may return this unit to your hand.\n[AUTO](VC/RC): When your other unit is placed on this unit's circle, choose one of your opponent's rear-guards in the same column as that placed unit, and retire it. If no units were retired, draw a card."
      },
      {
        name: "Security Jewel Knight, Alwain",
        image: "assets/cards/security-jewel-knight-alwain.webp",
        grade: "G1",
        section: "Main Deck",
        effect: "[ACT](RC): [COST][This unit & put a normal unit from your drop on the bottom of your deck], [COST][Counter Charge 1], choose one of your vanguards with \"Jewel Knight\" in its card name, and it gets [Power]+5000 until end of turn.\n[AUTO](VC/RC): When your other unit is placed on this unit's circle, look at the top two cards of your deck, choose up to one card with \"Jewel Knight\" from among them, reveal it and put it into your hand, and put the rest on the bottom of your deck in any order."
      },
      {
        name: "Calling Jewel Knight, Christine",
        image: "assets/cards/calling-jewel-knight-christine.webp",
        grade: "G1",
        section: "Main Deck",
        effect: "[AUTO]: When this unit is placed on (RC), if you have three or more other rear-guards with \"Jewel Knight\" in their card names, [COST][Counter Blast 1 & reveal a grade 3 card from your hand], search your deck for up to one grade 3 card with \"Jewel Knight\" in its card name, call it to (RC), and shuffle your deck. At the end of that turn, put that unit into hand, choose a card from your hand, and discard it."
      },
      {
        name: "Charging Jewel Knight, Morvidus",
        image: "assets/cards/charging-jewel-knight-morvidus.webp",
        grade: "G1",
        section: "Main Deck",
        effect: "[ACT](RC): [COST][Counter Blast 1 & Put a normal unit from your drop zone on the bottom of your deck], [COST][Soul Charge 1], and one of your units with \"Jewel Knight\" in its card name gets [Power]+5000 until end of turn.\n[AUTO](VC/RC): When your other unit is placed on this unit's circle, draw a card."
      },
      {
        name: "Elementaria Sanctitude",
        image: "assets/cards/elementaria-sanctitude.webp",
        grade: "G1",
        section: "Main Deck",
        effect: "[CONT]: Sentinel (You may only have up to four cards with \"[CONT]: Sentinel\" in a deck.)\n[CONT]: You may only have one \"Elementaria Sanctitude\" in a deck.\nIf your opponent's vanguard has \"Triple Drive\", this ability can be played without paying the cost.\nPlay this with [COST][discard a card from hand] if your vanguard is grade 3 or less!\nChoose one of your units, and it cannot be hit until end of that battle. Remove this card."
      },
      {
        name: "Light Dragon Deity of Honors, Amartinoa",
        image: "assets/cards/light-dragon-deity-of-honors-amartinoa.webp",
        grade: "G0",
        section: "Main Deck",
        effect: "Over Trigger: [Power]+100 Million.\n(You may only have one [Over] trigger in a deck.) When revealed as a trigger, remove that card, draw a card, choose one of your units, and it gets [Power]+100 Million until end of turn. If revealed during drive check, activate its additional effect instead.\nAdditional Effect - Until end of turn, you also perform drive checks for the battles your rear-guards attack."
      },
      {
        name: "Jewel Knight of Great Ambition, Tiffany",
        image: "assets/cards/jewel-knight-of-great-ambition-tiffany.webp",
        grade: "G0",
        section: "Main Deck",
        effect: "[AUTO]: When this unit is ridden upon, draw a card. Furthermore, if your opponent's vanguard is grade 1 or greater, add a Quick Shield Ticket to your hand."
      },
      {
        name: "Flash Shield, Iseult",
        image: "assets/cards/flash-shield-iseult.webp",
        grade: "G0",
        section: "Main Deck",
        effect: "Draw Trigger: [Power]+10000, draw a card.\nSentinel (You may only have up to four cards with \"[CONT]: Sentinel\" in a deck.)\n[AUTO](GC): When placed, [COST][discard a card from your hand], and one of your units cannot be hit until end of that battle."
      },
      {
        name: "Amulet Pure Eagle",
        image: "assets/cards/amulet-pure-eagle.webp",
        grade: "G0",
        section: "Main Deck",
        effect: "Critical Trigger: [Power]+10000, [Critical]+1.\n[AUTO](RC)[GB1]: When your vanguard attacks, [COST][put this unit into your soul], draw a card, and one of your vanguards gets [Power]+10000 until end of that battle."
      },
      {
        name: "Sentflare Dracokid",
        image: "assets/cards/sentflare-dracokid.webp",
        grade: "G0",
        section: "Main Deck",
        effect: "Critical Trigger: [Power]+10000, [Critical]+1.\n[CONT](Hand): While paying the cost for [Stride], this card may be discarded as a grade 3."
      },
      {
        name: "Innocent Ray Dragon",
        image: "assets/cards/innocent-ray-dragon.webp",
        grade: "G3",
        section: "Main Deck",
        effect: "Heal Trigger: [Power]+10000.\n[AUTO]: When this unit is placed on (VC) from hand, if you have not ridden a grade 3 or greater unit this fight, perform one of the following.\n・Choose one of your vanguards, and it gets [Power]+10000 until end of turn.\n・Choose one of your opponent's units, and it gets [Power]-3000 until end of that battle.\n[AUTO]: When this unit is placed on (RC) from hand, if your damage zone has no cards, put the top card of your deck into your damage zone."
      },
      {
        name: "Climax Jewel Knight Lord, Evangeline",
        image: "assets/cards/climax-jewel-knight-lord-evangeline.webp",
        grade: "G (Stride/G unit)",
        section: "Stride",
        effect: "(This card cannot be in your main deck)\n[STRIDE]-Stride Step-[Choose one or more cards from hand with the sum of their grades being 3 or greater, and discard them], and [STRIDE] this card on your (VC) from face down.\n[ACT](G zone)1/Turn: If your vanguard is a grade 3 \"Leading Jewel Knight, Salome\" with the [LB4] ability, and you did not get an Imaginary Gift this fight, [COST][choose one or more cards from hand with the sum of their grades being 3 or greater, and discard them], and [STRIDE] this card from your G zone from face down. Then, [COST][turn a card with \"Jewel Knight\" in its card name from G zone face up], you get two Imaginary Gift: Force, and you get a \"Leading Jewel Knight, Salome\" crest.\n[ACT](VC)1/Turn: [COST][Turn a card from G zone face up], if you have a heart card with \"Jewel Knight\" in its card name, and if you have three or more rear-guards with \"Jewel Knight\" in their card names, all of your units with \"Jewel Knight\" in their card names get [Power]+3000 until end of turn for each face up card named \"Climax Jewel Knight Lord, Evangeline\" in your G zone."
      },
      {
        name: "Divine Knight of Triumph, Eulogias",
        image: "assets/cards/divine-knight-of-triumph-eulogias.webp",
        grade: "G (Stride/G unit)",
        section: "Stride",
        effect: "(This card cannot be in your main deck)\n[STRIDE]-Stride Step-[Choose one or more cards with the sum of their grades being 3 or greater from your hand, and discard them], and [STRIDE] this card on your (VC) from face down.\n[AUTO](VC): When this unit attacks, [COST][Counter Blast 1 & turn a card from your G zone face up], draw the same number of cards as the number of your rear-guards, choose the same number of cards from your hand as the number of cards drawn, and call them to (RC). Then, if you have five or more rear-guards, you get an Imaginary Gift: Force."
      },
      {
        name: "Holy Dragon, Crystaluster Dragon",
        image: "assets/cards/holy-dragon-crystaluster-dragon.webp",
        grade: "G (Stride/G unit)",
        section: "Stride",
        effect: "(This card cannot be in your main deck)\n[STRIDE]-Stride Step-[Choose one or more cards from hand with the sum of their grades being 3 or greater, and discard them], and [STRIDE] this card on your (VC) from face down.\n[ACT](VC)1/Turn: [COST][Turn a card from G zone face up], choose one of your heart cards, and until end of turn, this unit gets all of the original abilities of that card.\n[CONT](VC): If you have three or more grade 2 or greater units, when your opponent would call cards from their hand to (GC), they must call three or more cards at the same time."
      },
      {
        name: "Aerial Divine Knight, Altmile",
        image: "assets/cards/aerial-divine-knight-altmile.webp",
        grade: "G (Stride/G unit)",
        section: "Stride",
        effect: "(This card cannot be in your main deck)\n[STRIDE]-Stride Step-[Choose one or more cards with the sum of their grades being 3 or greater from your hand, and discard them], and [STRIDE] this card on your (VC) from face down.\n[AUTO]: [Choose a face down card named \"Aerial Divine Knight, Altmile\" from your G zone, and turn it face up] When this unit is placed on (VC), you may pay the cost. If you do, until end of turn, this unit gets \"[CONT](VC): All of the units in your front row get [Power]+3000.\" Then, if the number of face up cards in your G zone is two or more, search your deck for up to one grade 2 card, call it to (RC), shuffle your deck, and that unit gets [Power]+5000 until end of turn."
      },
      {
        name: "Divine Knight of Condensed Light, Olbius Avalon",
        image: "assets/cards/divine-knight-of-condensed-light-olbius-avalon.webp",
        grade: "G (Stride/G unit)",
        section: "Stride",
        effect: "(This card cannot be in your main deck)\n[STRIDE]-Stride Step-[Choose one or more cards with the sum of their grades being 3 or greater from your hand, and discard them], and [STRIDE] this card on your (VC) from face down.\n[AUTO](VC)[GB8]: [COST][Counter Blast 1] When this unit attacks a vanguard, you may pay the cost. If you do, search your deck for up to five cards, call them to separate (RC), and until end of turn, they get [Power]+4000, and this unit gets [Critical]+1. Shuffle your deck."
      },
      {
        name: "Divine Knight of Twin Absolutes, Saint of Twin Sword",
        image: "assets/cards/divine-knight-of-twin-absolutes-saint-of-twin-sword.webp",
        grade: "G (Stride/G unit)",
        section: "Stride",
        effect: "(This card cannot be in your main deck)\n[STRIDE]-Stride Step-[Choose one or more cards with the sum of their grades being 3 or greater from your hand, and discard them], and [STRIDE] this card on your (VC) from face down.\n[AUTO](VC): When it attacks a vanguard while boosted, [COST][Counter Blast 1 & turn a card from your G zone face up], search your deck for up to two grade 2 cards, call them to (RC), and shuffle your deck.\n[AUTO](VC): When your rear-guard is placed from deck, that unit gets [Power]+5000 until end of turn for each face up card in your G zone."
      },
      {
        name: "Harmonics Messiah",
        image: "assets/cards/harmonics-messiah.webp",
        grade: "G (Stride/G unit)",
        section: "Stride",
        effect: "(This card cannot be in your main deck)\n[CONT]: You may only have one \"Harmonics Messiah\" G unit in a G deck.\n[STRIDE]-Stride Step-[Choose one or more cards from hand with the sum of their grades being 3 or greater, and discard them], and [STRIDE] this card on your (VC) from face down.\n[AUTO]: When this unit is placed on (VC), choose any number of your locked cards, and unlock them. Choose the same number of cards from your hand as the number of cards unlocked by this effect, and discard them.\n[AUTO](VC/G Zone): When this unit is placed on (VC), or at the beginning of your turn, if this card is face up, your damage zone has two or less cards, and no new card was put into your damage zone during your opponent's preceding turn, [COST][put the top card of the deck into damage zone], and draw a card.\n[AUTO](G Zone): When your grade 1 unit is placed by riding from a grade 0, if you went second, [COST][reveal this card], and put a Guardian Shield ticket into your hand."
      },
      {
        name: "Faithful Sacred Staff, Morgause",
        image: "assets/cards/faithful-sacred-staff-morgause.webp",
        grade: "G (Stride/G unit)",
        section: "Stride",
        effect: "(This card cannot be in your main deck)\n[G GUARDIAN]-Opponent Turn's Guard Step-[Discard a card with (Force) from your hand], and call this card to your (GC) from face down.\n[AUTO]: When this unit is put on (GC), choose one of your grade 2 units, and until end of turn, it gets [Shield]+10000, and \"[AUTO]: When this unit intercepts, [COST][Counter Blast 1 & Soul Blast 1], choose one of your units, and it cannot be hit until end of that battle.\"."
      },
      {
        name: "Vivid Sacred Staff, Andragius",
        image: "assets/cards/vivid-sacred-staff-andragius.webp",
        grade: "G (Stride/G unit)",
        section: "Stride",
        effect: "(This card cannot be in your main deck)\n[G GUARDIAN] (Usable when both fighters' vanguards are grade 3 or greater, and the number of face up G guardians in your G zone is three or less)-Opponent Turn's Guard Step-[Choose a card with \"Heal\" from your hand, and discard it] Call this card to your (GC) from face down.\n[CONT](GC): If you have two or more grade 2 rear-guards, this unit gets [Shield]+10000."
      },
      {
        name: "Mixed Element, Colburn",
        image: "assets/cards/mixed-element-colburn.webp",
        grade: "G (Stride/G unit)",
        section: "Stride",
        effect: "(This card cannot be in your main deck. This card is from all clans and nations.)\n[G GUARDIAN] (Usable when both fighters' vanguards are grade 3 or greater, and the number of face up G guardians in your G zone is three or less)-Opponent Turn's Guard Step-[Choose a card with \"Heal\" from your hand, and discard it] Call this card to your (GC) from face down.\n[AUTO]: [Choose a card from your hand, and discard it] When this unit is placed on (GC) during the battle that your opponent's vanguard attacked, you may pay the cost. If you do, this unit gets [Shield]+5000 until end of that battle for every two cards in your opponent's hand."
      },
      {
        name: "Holy Dragon, Laserguard Dragon",
        image: "assets/cards/holy-dragon-laserguard-dragon.webp",
        grade: "G (Stride/G unit)",
        section: "Stride",
        effect: "(This card cannot be in your main deck)\n[G GUARDIAN] (Usable when both fighters' vanguards are grade 3 or greater, and the number of face up G guardians in your G zone is three or less)-Opponent Turn's Guard Step-[Choose a card with \"Heal\" from your hand, and discard it] Call this card to your (GC) from face down.\n[AUTO]: When this unit is placed on (GC), if you have one or more grade 2 rear-guards, this unit gets [Shield]+5000 until end of that battle."
      },
      {
        name: "Holy Beast, Divine Maskkgal",
        image: "assets/cards/holy-beast-divine-maskkgal.webp",
        grade: "G (Stride/G unit)",
        section: "Stride",
        effect: "(This card cannot be in your main deck)\n[G GUARDIAN] (Usable when both fighters' vanguards are grade 3 or greater, and the number of face up G guardians in your G zone is three or less)-Opponent Turn's Guard Step-[Choose a card with \"Heal\" from your hand, and discard it] Call this card to your (GC) from face down.\n[AUTO][GB1]: [Choose a face down G guardian from your G zone, and turn it face up] When this unit is placed on (GC), if there is a rear-guard in your front row, you may pay the cost. If you do, this unit gets [Shield]+10000 until end of that battle."
      },
      {
        name: "Leading Jewel Knight, Salome (Crest)",
        image: "assets/cards/leading-jewel-knight-salome-crest.webp",
        grade: "Crest",
        section: "Stride",
        effect: "(This is a Crest — a support card tied to the G zone, not part of the 50-card main deck.)\n[CONT]: If your heart is a \"Leading Jewel Knight, Salome\" with the [LB4] ability, the \"Climax Jewel Knight Lord, Evangeline\" on your (VC) gets all of the original abilities of your heart, and when you would pay the cost for those acquired abilities for the first time each turn, reduce that cost by [Counter Blast]2.\n[CONT]: The original [Power] of your grade 3 cards with the [LB4] ability become 13000. (Including heart cards)\n[CONT]: Your vanguard's [LB4] abilities are active even if your damage zone has three or less cards."
      }
    ]
  },
  {
    id: "silver-thorn-deck",
    name: "Silver Thorn",
    clan: "Dark States",
    image: "assets/cards/silver-thorn-dragon-tamer-luquier-sv.webp",
    cards: [
      {
        name: "Silver Thorn Dragon Tamer, Luquier",
        image: "assets/cards/silver-thorn-dragon-tamer-luquier.webp",
        grade: "G3",
        section: "Main Deck",
        effect: "[CONT](VC/RC): During your turn, if you called two or more cards from your soul this turn, this unit gets [Power]+10000.\n[ACT](VC)1/Turn: [COST][Counter Blast 2 & Discard a card from your hand], call any number of cards with \"Silver Thorn\" in their card names from your soul to (RC), and all of your front row rear-guards get [Power]+3000 until end of turn."
      },
      {
        name: "Silver Thorn Dragon Empress, Venus Luquier",
        image: "assets/cards/silver-thorn-dragon-empress-venus-luquier.webp",
        grade: "G3",
        section: "Main Deck",
        effect: "[CONT](VC): During your turn, if all of your front row circles have units, all of your front row units get [Power]+5000.\n[ACT](VC)1/Turn: [COST][Counter Blast 1 & Discard a card from your hand], call any number of cards with \"Silver Thorn\" in their card names from your soul to front row (RC). At the end of that turn, [COST][you have four or more rear-guards, and put all of your rear-guards into your soul], and get an Imaginary Gift: Accel."
      },
      {
        name: "Silver Thorn Beast Tamer, Doriane",
        image: "assets/cards/silver-thorn-beast-tamer-doriane.webp",
        grade: "G3",
        section: "Main Deck",
        effect: "[AUTO](VC/RC): At the end of your turn, [COST][put all of your other rear-guards into your soul], and draw a card for every two cards put into your soul for this cost. If you put four or more cards, return a grade 3 card with \"Silver Thorn\" in its card name from your soul to your hand. Retire this unit if it is on (RC)."
      },
      {
        name: "Silver Thorn, Rising Dragon",
        image: "assets/cards/silver-thorn-rising-dragon.webp",
        grade: "G2",
        section: "Main Deck",
        effect: "[AUTO](RC): When this unit is placed on (RC), [COST][put a card from hand into soul], and draw a card.\n[CONT]: During your turn, if you have a vanguard with \"Luquier\" in its card name, and two or more of your units were placed on (RC) from soul this turn, this unit gets [Power]+10000, and if four or more were placed, it gets [Power]+10000 more."
      },
      {
        name: "Silver Thorn, Rising Dragon (V Series)",
        image: "assets/cards/silver-thorn-rising-dragon-v.webp",
        grade: "G2",
        section: "Main Deck",
        effect: "[CONT](RC): If you called two or more cards from your soul this turn, this unit gets [Power]+10000.\n(An earlier printing of Silver Thorn, Rising Dragon, kept as its own entry since its ability is simpler than the version above.)"
      },
      {
        name: "Silver Thorn Marionette, Lilian",
        image: "assets/cards/silver-thorn-marionette-lilian.webp",
        grade: "G2",
        section: "Main Deck",
        effect: "[AUTO](VC/RC): When placed from hand, [COST][Counter Blast 1], search your deck for up to one card with \"Silver Thorn\" in its card name, put it into your soul, and shuffle your deck.\n[AUTO](RC): When it attacks a vanguard, if your soul has four or more cards with \"Silver Thorn\" in their different card names, this unit gets [Power]+10000 until end of that battle."
      },
      {
        name: "Silver Thorn Beast Tamer, Shayda",
        image: "assets/cards/silver-thorn-beast-tamer-shayda.webp",
        grade: "G2",
        section: "Main Deck",
        effect: "[AUTO](RC): When placed, [COST][put this unit into your soul], and if your soul has four or more cards with \"Silver Thorn\" in their different card names, one of your units gets [Power]+15000 until end of that battle."
      },
      {
        name: "Silver Thorn Diva, Selvia",
        image: "assets/cards/silver-thorn-diva-selvia.webp",
        grade: "G2",
        section: "Main Deck",
        effect: "[AUTO](VC/RC): When placed, [COST][Counter Blast 1], choose up to two cards with \"Silver Thorn\" in their card names not named \"Silver Thorn Diva, Selvia\" from your soul, and call them to (RC)."
      },
      {
        name: "Silver Thorn Assistant, Irina",
        image: "assets/cards/silver-thorn-assistant-irina.webp",
        grade: "G1",
        section: "Main Deck",
        effect: "[AUTO](RC): When placed from hand, look at two cards from the top of your deck, put one card from among them into your soul, and put one card from among them on the bottom of your deck.\n[AUTO]: When rode upon, look at three cards from the top of your deck, put any number of cards with \"Silver Thorn\" in their card names from among them into your soul, and put the rest on the bottom of your deck in any order. If you put two or more cards into your soul, draw a card."
      },
      {
        name: "Silver Thorn, Breathing Dragon",
        image: "assets/cards/silver-thorn-breathing-dragon.webp",
        grade: "G1",
        section: "Main Deck",
        effect: "[AUTO](RC): At the end of the battle it boosted, if your soul has four or more cards with \"Silver Thorn\" in their different card names, [COST][Counter Blast 1 & put one rear-guard with \"Silver Thorn\" in its card name that this unit boosted into your soul], call a card with \"Silver Thorn\" in its card name from your soul to (RC)."
      },
      {
        name: "Silver Thorn Conjurer, Romy",
        image: "assets/cards/silver-thorn-conjurer-romy.webp",
        grade: "G1",
        section: "Main Deck",
        effect: "[ACT](RC): [COST][Retire this unit, and put it into your soul], look at three cards from the top of your deck, put any number of cards with \"Silver Thorn\" in their card names from among them into your soul, and put the rest on the bottom of your deck in any order."
      },
      {
        name: "Silver Thorn Handlegrip, Linnea",
        image: "assets/cards/silver-thorn-handlegrip-linnea.webp",
        grade: "G1",
        section: "Main Deck",
        effect: "[AUTO](VC/RC): When it attacks or boosts, [COST][Soul Charge 1], and this unit gets [Power]+5000 until end of turn."
      },
      {
        name: "Quick Shield",
        image: "assets/cards/quick-shield.webp",
        grade: "G0",
        section: "Main Deck",
        effect: "(This is a Blitz Order card — play it directly from hand instead of calling it as a unit.)\nChoose one of your attacked units, and it gets [Power]+5000 until end of that battle."
      },
      {
        name: "Silver Thorn Assistant, Dixie",
        image: "assets/cards/silver-thorn-assistant-dixie.webp",
        grade: "G0",
        section: "Main Deck",
        effect: "Critical Trigger: [Power]+5000, [Critical]+1.\n[ACT](RC): [COST][Put this unit on the top of your deck], if you have a vanguard with \"Luquier\" in its card name, choose up to one card with \"Silver Thorn\" in its card name from your soul, and call it to (RC). Shuffle your deck."
      },
      {
        name: "Silver Thorn Beast Tamer, Lolotte",
        image: "assets/cards/silver-thorn-beast-tamer-lolotte.webp",
        grade: "G0",
        section: "Main Deck",
        effect: "[AUTO]: Forerunner\n[AUTO](RC): [COST][Choose this unit and another of your rear-guards with \"Silver Thorn\" in its card name, and put them into your soul] At the end of your turn, if you have a vanguard with \"Silver Thorn\" in its card name, you may pay the cost. If you do, [COST][Soul Charge 1], choose up to one grade 3 card from your soul, and put it into your hand."
      },
      {
        name: "Hades Hypnotist",
        image: "assets/cards/hades-hypnotist.webp",
        grade: "G0",
        section: "Main Deck",
        effect: "Draw Trigger: [Power]+10000.\n[CONT]: Sentinel (You may only have up to four cards with \"[CONT]: Sentinel\" in a deck.)\n[AUTO](RC): When placed, [COST][discard a card from your hand], and one of your units cannot be hit until end of that battle."
      },
      {
        name: "Darkside Sword Master",
        image: "assets/cards/darkside-sword-master.webp",
        grade: "G0",
        section: "Main Deck",
        effect: "Critical Trigger: [Power]+10000, [Critical]+1.\n[CONT]: Sentinel (You may only have up to four cards with \"[CONT]: Sentinel\" in a deck.)"
      },
      {
        name: "Silver Thorn, Barking Dragon",
        image: "assets/cards/silver-thorn-barking-dragon.webp",
        grade: "G0",
        section: "Main Deck",
        effect: "Critical Trigger: [Power]+10000, [Critical]+1."
      },
      {
        name: "Silver Thorn Beast Tamer, Serge",
        image: "assets/cards/silver-thorn-beast-tamer-serge.webp",
        grade: "G0",
        section: "Main Deck",
        effect: "Front Trigger: [Power]+10000. (May only be given to a front row unit.)"
      },
      {
        name: "Silver Thorn Assistant, Ionela",
        image: "assets/cards/silver-thorn-assistant-ionela.webp",
        grade: "G0",
        section: "Main Deck",
        effect: "[AUTO]: When rode upon, draw a card. Then, if your opponent's vanguard is grade 1 or greater, put a Quick Shield ticket into your hand."
      },
      {
        name: "Nightmare Doll, Lindy",
        image: "assets/cards/nightmare-doll-lindy.webp",
        grade: "G3",
        section: "Main Deck",
        effect: "Heal Trigger: [Power]+10000.\n[AUTO](VC): When this unit is put on (VC) from hand, if you did not ride a grade 3 or greater unit this fight, perform one of the following.\n・Choose one of your vanguards, and it gets [Power]+10000 until end of turn.\n・Choose one of your opponent's units, and it gets [Critical]-2 until end of that battle.\n[AUTO](RC): When this unit is placed on (RC) from hand, if your damage zone has no cards, put the top card of your deck into your damage zone."
      },
      {
        name: "Dragon Masquerade, Harri",
        image: "assets/cards/dragon-masquerade-harri.webp",
        grade: "G (Stride/G unit)",
        section: "Stride",
        effect: "(This card cannot be in your main deck)\n[STRIDE]-Stride Step-[Choose one or more cards with the sum of their grades being 3 or greater from your hand, and discard them], and [STRIDE] this card on your (VC) from face down.\nMagia-[AUTO](VC)[GB3]: [COST][Counter Blast 2 & Choose one of your rear-guards, and put it into your soul] When this unit attacks a vanguard, you may pay the cost. If you do, choose up to three cards from your soul, and call them to separate (RC). Then, if you have five or more rear-guards, your opponent chooses two of his or her rear-guards, and puts them into his or her soul. At the end of that turn, put the units called with this effect into your soul."
      },
      {
        name: "Parallel Megatrick, Fairfield",
        image: "assets/cards/parallel-megatrick-fairfield.webp",
        grade: "G (Stride/G unit)",
        section: "Stride",
        effect: "(This card cannot be in your main deck)\n[STRIDE]-Stride Step-[Choose one or more cards with the sum of their grades being 3 or greater from your hand, and discard them], and [STRIDE] this card on your (VC) from face down.\nMagia-[ACT](VC)1/Turn[GB3]: [COST][Counter Blast 2 & Choose a card from your drop zone and soul, and return them to your deck] Choose a card from your soul, call it to (RC), and until end of turn, it gets [Power]+10000/[Critical]+1, \"[ACT](RC): [COST][Soul Blast 2] Until end of turn, this unit gets [Power]+5000, and cannot be chosen by card effects.\", and shuffle your deck. At the end of that turn, put that unit into your soul."
      },
      {
        name: "Scream Dragon Master, Droll Kimberly",
        image: "assets/cards/scream-dragon-master-droll-kimberly.webp",
        grade: "G (Stride/G unit)",
        section: "Stride",
        effect: "(This card cannot be in your main deck)\n[STRIDE]-Stride Step-[Choose one or more cards with the sum of their grades being 3 or greater from your hand, and discard them], and [STRIDE] this card on your (VC) from face down.\n[AUTO](VC)[GB8]: When this unit attacks a vanguard, choose up to five cards from your soul, call them to separate (RC), and until end of turn, they get [Power]+5000, and <Abyss Dragon>. Until end of that battle, this unit gets \"[CONT](VC): This unit gets [Power]+10000 for each <Abyss Dragon> on your (RC).\""
      },
      {
        name: "Masquerade Master, Harri",
        image: "assets/cards/masquerade-master-harri.webp",
        grade: "G (Stride/G unit)",
        section: "Stride",
        effect: "(This card cannot be in your main deck)\n[STRIDE]-Stride Step-[Choose one or more cards with the sum of their grades being 3 or greater from your hand, and discard them], and [STRIDE] this card on your (VC) from face down.\nMagia-[AUTO](VC): [COST][Counter Blast 1 & Choose a face down card with the same card name as this unit from your G zone, turn it face up, choose two cards in your other circles, and put them into your soul] When this unit attacks, you may pay the cost. If you do, choose up to three cards from your soul, call them to separate (RC), and at the end of that turn, put them into your soul.\n[CONT](VC): All of your rear-guards with the magia ability get [Power]+3000 for each face up card with \"Harri\" in its card name in your G zone."
      },
      {
        name: "Fancy Megatrick, Darklord Princess",
        image: "assets/cards/fancy-megatrick-darklord-princess.webp",
        grade: "G (Stride/G unit)",
        section: "Stride",
        effect: "(This card cannot be in your main deck)\n[STRIDE]-Stride Step-[Choose one or more cards with the sum of their grades being 3 or greater from your hand, and discard them], and [STRIDE] this card on your (VC) from face down.\n[AUTO](VC): At the end of the battle it attacked a vanguard, [COST][turn a card from your G zone face up], [STRIDE] a face up G unit with [Power]+ and the magia ability from your G zone on your (VC) as an additional stride, and that unit gets [Drive]-2 until end of turn. If you stride this way, call this card to (RC)."
      },
      {
        name: "Midair Megatrick, Yvette",
        image: "assets/cards/midair-megatrick-yvette.webp",
        grade: "G (Stride/G unit)",
        section: "Stride",
        effect: "(This card cannot be in your main deck)\n[STRIDE]-Stride Step-[Choose one or more cards with the sum of their grades being 3 or greater from your hand, and discard them], and [STRIDE] this card on your (VC) from face down.\nMagia-[AUTO](VC): [COST][put a card from your hand into your soul & turn a card from your G zone face up], get an Imaginary Gift: Accel. When it attacks, call a card from your soul to an additional (RC), that unit gets [Power]+15000 until end of turn, and at the end of that turn, put that called unit into your soul."
      },
      {
        name: "Trenchant Megatrick, Leontina",
        image: "assets/cards/trenchant-megatrick-leontina.webp",
        grade: "G (Stride/G unit)",
        section: "Stride",
        effect: "(This card cannot be in your main deck)\n[AUTO](VC): [COST][Counter Blast 1 & discard a card from your hand], put all of your rear-guards into your soul. For each card put into your soul, choose up to two unit cards from your soul, and call them to (RC). If you called four or more different grades, until end of turn, when your opponent would call cards from hand to (RC), they must call two or more at the same time."
      },
      {
        name: "Zeroth Dragon of End of the World, Dust",
        image: "assets/cards/zeroth-dragon-of-end-of-the-world-dust.webp",
        grade: "G (Stride/G unit)",
        section: "Stride",
        effect: "(This card cannot be in your main deck)\n[ULTIMATE STRIDE]-Stride Step-[COST][Choose a card with the same card name as your vanguard from your hand, and discard it], and [STRIDE] this card on your (VC) from face down.\n[AUTO]: When placed on (VC), [COST][Counter Blast 2], until end of turn, your opponent's vanguards and rear-guards lose all of their abilities, and their grade and [Power] increase or decrease to 1. If the number of cards in your opponent's damage zone is four or less, choose one of your opponent's vanguards, and deal one damage."
      },
      {
        name: "Jester Demonic Beast, Flection Chimera",
        image: "assets/cards/jester-demonic-beast-flection-chimera.webp",
        grade: "G (Guardian)",
        section: "Stride",
        effect: "(This card cannot be in your main deck)\n[G GUARDIAN]-Opponent Turn's Guard Step-[COST][Discard a card from your hand], call this card to your (GC) from face down.\n[AUTO]: When this unit is put on (GC), [COST][put one or more cards from your hand into your soul], and this unit gets [Shield]+10000 until end of that battle for each card put into your soul for this cost. If you put two or more cards into your soul for this cost, your opponent chooses one of their rear-guards, and puts it into their soul."
      },
      {
        name: "Jester Demonic Dragon, Wandering Dragon",
        image: "assets/cards/jester-demonic-dragon-wandering-dragon.webp",
        grade: "G (Guardian)",
        section: "Stride",
        effect: "(This card cannot be in your main deck)\n[G GUARDIAN](Usable when both fighters' vanguards are grade 3 or greater, and the number of face up G guardians in your G zone is three or less)-Opponent Turn's Guard Step-[COST][Discard a card with \"Heal\" in its card name from your hand], call this card to your (GC) from face down.\n[AUTO]: When this unit is placed on (GC), [COST][Soul Charge 1], choose a card from your soul, and call it to (GC)."
      },
      {
        name: "Chainsaw Megatrick, Furnival",
        image: "assets/cards/chainsaw-megatrick-furnival.webp",
        grade: "G (Guardian)",
        section: "Stride",
        effect: "(This card cannot be in your main deck)\n[G GUARDIAN](Usable when both fighters' vanguards are grade 3 or greater, and the number of face up G guardians in your G zone is three or less)-Opponent Turn's Guard Step-[COST][Discard a card with \"Heal\" in its card name from your hand], call this card to your (GC) from face down.\n[AUTO]: When this unit is placed on (GC), look at three cards from the top of your deck, search for one card from among them, put it into your soul, and put the rest on the bottom of your deck in any order. If the card put into your soul with this effect is grade 1 or greater, this unit gets [Shield]+5000 until end of that battle."
      },
      {
        name: "Kinesis Megatrick, Coulthard",
        image: "assets/cards/kinesis-megatrick-coulthard.webp",
        grade: "G (Guardian)",
        section: "Stride",
        effect: "(This card cannot be in your main deck)\n[G GUARDIAN]-Opponent Turn's Guard Step-[COST][Discard a card with \"Heal\" in its card name from your hand], call this card to your (GC) from face down.\n[AUTO]1/Turn: When placed on (GC), if there are cards of four or more different grades in your soul, [COST][choose a face down G Guardian from your G zone, and turn it face up], and this unit gets [Shield]+15000 until end of that battle."
      }
    ]
  },
  {
    id: "og-knight-deck",
    name: "OG Knight",
    clan: "Keter Sanctuary",
    image: "assets/cards/pure-heart-jewel-knight-ashlei-bt10.webp",
    cards: [
      {
        name: "Pure Heart Jewel Knight, Ashlei",
        image: "assets/cards/pure-heart-jewel-knight-ashlei-bt10.webp",
        grade: "G3",
        section: "Main Deck",
        effect: "[AUTO][LB4] (This ability is active if you have four or more damage): When a «Royal Paladin» rides this unit, choose your vanguard, and that unit gets [Power]+10000/[Critical]+1 until end of turn.\n[AUTO](VC): When this unit attacks a vanguard, this unit gets [Power]+2000 until end of that battle.\n[CONT](VC/RC): Lord (If you have a unit without a same clan as this unit, this unit cannot attack)"
      },
      {
        name: "Broken Heart Jewel Knight, Ashlei \"Reverse\"",
        image: "assets/cards/broken-heart-jewel-knight-ashlei-reverse-og.webp",
        grade: "G3",
        section: "Main Deck",
        effect: "[ACT](VC)[LB4] (This ability is active if you have four or more damage): [COST][Counter Blast 1 & Choose one of your rear-guards with \"Jewel Knight\" in its card name, and lock it] Choose up to one rear-guard in your opponent's front row, retire it, search your deck for up to one card with \"Jewel Knight\" in its card name, call it to (RC), and shuffle your deck. This ability cannot be used for the rest of that turn. (The locked card is turned face down, and cannot do anything. It turns face up at end of the owner's turn.)\n[CONT](VC): If you have a card named \"Pure Heart Jewel Knight, Ashlei\" in your soul, this unit gets [Power]+2000.\n[CONT](VC/RC): Lord (If you have a unit without a same clan as this unit, this unit cannot attack)"
      },
      {
        name: "Leading Jewel Knight, Salome",
        image: "assets/cards/leading-jewel-knight-salome.webp",
        grade: "G3",
        section: "Main Deck",
        effect: "[AUTO](VC)[LB4]: When this unit attacks, if you have four or more rear-guards with \"Jewel Knight\" in their card names, this unit gets [Power]+2000/[Critical]+1 until end of that battle.\n[ACT](VC): [COST][Counter Blast 2 cards with \"Jewel Knight\" in their card names], search your deck for up to one card with \"Jewel Knight\" in its card name, call it to (RC), and shuffle your deck."
      },
      {
        name: "Prevail Jewel Knight, Yvain",
        image: "assets/cards/prevail-jewel-knight-yvain.webp",
        grade: "G3",
        section: "Main Deck",
        effect: "[ACT](VC): Legion 20000 \"Jewel Knight, Swordmy\" (If your opponent's vanguard is grade 3 or greater, this unit may return four cards from your drop zone into your deck once, search your deck for the specified card, and Legion)\n[AUTO](VC): When this unit attacks a vanguard, if this unit is Legion, if you have six or more units with \"Jewel Knight\" in its card name, this unit gets [Power]+5000/[Critical]+1 until end of that battle.\n[AUTO](VC): When this unit attacks a vanguard, this unit gets [Power]+2000 until end of that battle."
      },
      {
        name: "Fellowship Jewel Knight, Tracie",
        image: "assets/cards/fellowship-jewel-knight-tracie.webp",
        grade: "G2",
        section: "Main Deck",
        effect: "[AUTO](RC): When this unit attacks, if the number of other rear-guards you have with \"Jewel Knight\" in its card name is three or more, this unit gets [Power]+3000 until end of that battle."
      },
      {
        name: "Banding Jewel Knight, Miranda",
        image: "assets/cards/banding-jewel-knight-miranda-bt14.webp",
        grade: "G2",
        section: "Main Deck",
        effect: "[AUTO](RC): When this unit attacks, if you have a vanguard with \"Ashlei\" in its card name, this unit gets [Power]+2000 until end of that battle.\n[AUTO](RC): When this unit's attack hits a vanguard, if you have a vanguard with \"Ashlei\" in its card name, choose one of your «Royal Paladin», and that unit gets [Power]+3000 until end of turn."
      },
      {
        name: "Pure Wind Jewel Knight, Kymbelinus",
        image: "assets/cards/pure-wind-jewel-knight-kymbelinus.webp",
        grade: "G2",
        section: "Main Deck",
        effect: "[AUTO]: [COST][Soul Blast 1 card with \"Jewel Knight\" in its card name] When this unit intercepts, if the number of other rear-guards with \"Jewel Knight\" in its card name is three or more, you may pay the cost. If you do, this unit gets [Shield]+10000 until end of that battle."
      },
      {
        name: "Jewel Knight, Swordmy",
        image: "assets/cards/jewel-knight-swordmy.webp",
        grade: "G2",
        section: "Main Deck",
        effect: "[AUTO]: [COST][Counter Blast 1 card with \"Jewel Knight\" in its card name] When this unit is placed on (RC), you may pay the cost. If you do, search your deck for up to one grade 1 or less card with \"Jewel Knight\" in its card name, call it to (RC), and shuffle your deck."
      },
      {
        name: "Flashing Jewel Knight, Iseult",
        image: "assets/cards/flashing-jewel-knight-iseult.webp",
        grade: "G1",
        section: "Main Deck",
        effect: "[CONT]: Sentinel (You may only have up to four cards with \"[CONT]: Sentinel\" in a deck.)\n[AUTO]: [COST][Choose a «Royal Paladin» from your hand, and discard it] When this unit is placed on (GC), you may pay the cost. If you do, choose one of your «Royal Paladin» that is being attacked, and that unit cannot be hit until end of that battle."
      },
      {
        name: "Jewel Knight, Prizmy",
        image: "assets/cards/jewel-knight-prizmy.webp",
        grade: "G1",
        section: "Main Deck",
        effect: "[AUTO]: [COST][Choose a card from your hand, and discard it] When this unit is placed on (RC), if the number of other rear-guards you have with \"Jewel Knight\" in its card name is three or more, you may pay the cost. If you do, draw a card."
      },
      {
        name: "Stinging Jewel Knight, Shellie",
        image: "assets/cards/stinging-jewel-knight-shellie.webp",
        grade: "G1",
        section: "Main Deck",
        effect: "[AUTO](RC): When this unit attacks, if the number of other rear-guards you have with \"Jewel Knight\" in its card name is three or more, this unit gets [Power]+3000 until end of that battle."
      },
      {
        name: "Jewel Knight, Sabremy",
        image: "assets/cards/jewel-knight-sabremy.webp",
        grade: "G1",
        section: "Main Deck",
        effect: "[CONT](RC): Your vanguard's \"[LB4]\" is active even when you have three or less damage."
      },
      {
        name: "Blazing Jewel Knight, Rachelle",
        image: "assets/cards/blazing-jewel-knight-rachelle.webp",
        grade: "G0",
        section: "Main Deck",
        effect: "Critical Trigger: [Power]+5000, [Critical]+1."
      },
      {
        name: "Devoting Jewel Knight, Tabitha",
        image: "assets/cards/devoting-jewel-knight-tabitha.webp",
        grade: "G0",
        section: "Main Deck",
        effect: "Draw Trigger: [Power]+5000, draw a card."
      },
      {
        name: "Ardent Jewel Knight, Polli",
        image: "assets/cards/ardent-jewel-knight-polli.webp",
        grade: "G0",
        section: "Main Deck",
        effect: "Heal Trigger: [Power]+5000. (You may only have up to four cards with \"[Heal]\" in a deck.)"
      },
      {
        name: "Desire Jewel Knight, Heloise",
        image: "assets/cards/desire-jewel-knight-heloise.webp",
        grade: "G0",
        section: "Main Deck",
        effect: "[AUTO]: Forerunner (When a unit of the same clan rides this unit, you may call this unit to (RC))\n[AUTO](RC): When this unit boosts, if the number of your other \"Jewel Knight\" rear-guards is three or more, the boosted unit gets [Power]+3000 until end of that battle."
      },
      {
        name: "Jewel Knight, Noble Stinger",
        image: "assets/cards/jewel-knight-noble-stinger.webp",
        grade: "G0",
        section: "Main Deck",
        effect: "Critical Trigger: [Power]+5000, [Critical]+1."
      },
      {
        name: "Shrouded Divine Knight, Gablade",
        image: "assets/cards/shrouded-divine-knight-gablade.webp",
        grade: "G (Stride/G unit)",
        section: "Stride",
        effect: "(This card cannot be in your main deck)\n[STRIDE]-Stride Step-[Choose one or more cards from hand with the sum of their grades being 3 or greater, and discard them], and [STRIDE] this card on your (VC) from face down.\n[ACT](G Zone)1/Turn: If your vanguard is a grade 3 \"Blue Sky Knight, Altmile\", and you did not get an Imaginary Gift this fight, [COST][choose one or more cards from hand with the sum of their grades being 3 or greater, and discard them], and [STRIDE] this card on your (VC) from face down. Then, [turn a card from G zone with the same card name as this unit face up], and you get two Imaginary Gift: Force.\n[CONT](VC): This unit's \"when attack hits\" effects activate even if the attack did not hit.\n[AUTO](VC): When this unit's attack hits a vanguard, search your deck for up to one grade 2 or greater card, call it to (RC), and shuffle your deck."
      }
    ]
  },
  {
    id: "harri-premium-deck",
    name: "Harri Premium",
    clan: "Dark States",
    image: "assets/cards/masked-magician-harri.jpg",
    cards: [
      {
        name: "Starry Pop Dragon",
        image: "assets/cards/starry-pop-dragon.webp",
        grade: "G4",
        section: "Main Deck",
        effect: "[CONT](VC): This unit gets [Power]+5000 for each of your rear-guards with \"Magia Doll\" in their different card names.\n[AUTO](VC): When placed on the stage, you get an Imaginary Gift: Accel.\n[AUTO](VC): When it attacks, if this unit's [Power] is 40000 or greater, until end of that battle, this unit gets [Critical]+1, and your opponent cannot call sentinels from their hand. At the end of that battle, retire this unit."
      },
      {
        name: "Masked Magician, Harri",
        nameJp: "仮面の奇術師 ハリー",
        image: "assets/cards/masked-magician-harri.jpg",
        grade: "G3",
        section: "Main Deck",
        effect: "[AUTO](VC): When placed, choose one of your additional (RC), and it becomes the stage until end of that fight. (Until end of this fight, the stage becomes your only additional (RC), and move all Accel markers to the stage)\n[ACT](VC) 1/Turn: COST[Counter Blast (1) & discard a card from your hand], call up to two cards with \"Magia Doll\" in their different card names from your soul to (RC), and they get [Power]+5000 until end of turn. If your opponent's vanguard is grade 3 or greater, you may call up to four cards instead of two cards."
      },
      {
        name: "Comicality Chimera",
        image: "assets/cards/comicality-chimera.webp",
        grade: "G3",
        section: "Main Deck",
        effect: "[AUTO](RC): When it attacks, COST[Soul Blast 1 & put one other rear-guard into your soul], this unit gets [Power]+5000 until end of that battle, and if you did not Charge into soul this turn, Soul Charge (1)."
      },
      {
        name: "Flying Peryton",
        image: "assets/cards/flying-peryton.webp",
        grade: "G2",
        section: "Main Deck",
        effect: "Magia-[AUTO][GB1]: When this unit is placed on (RC), COST[Counter Blast 1], choose up to one card from your soul, call it to a (RC) in the same column as this unit, and at the end of that turn, put the unit called with this effect into your soul."
      },
      {
        name: "Magia Doll, Lunatec Dragon",
        image: "assets/cards/magia-doll-lunatec-dragon.webp",
        grade: "G2",
        section: "Main Deck",
        effect: "[AUTO]: When retired from (RC), you may put this card into your soul.\n[AUTO](RC): When placed by the ability of your unit with \"Harri\" in its card name, choose up to one of your opponent's rear-guards, and your opponent puts that unit into their soul."
      },
      {
        name: "Knife Strike, Pardos",
        nameJp: "ナイフストライク パルドス",
        image: "assets/cards/knife-strike-pardos.webp",
        grade: "G2",
        section: "Main Deck",
        effect: "[AUTO](VC/RC) 1/Turn: When this unit attacks while boosted, COST[Counter Blast 1], Soul Charge (1), choose a unit card from your soul with a different card name from this unit, and call it to (RC).\n[AUTO](Hand): At the beginning of your ride phase, if your vanguard is grade 1 or less, COST[discard this card], look at the top five cards of your deck, choose up to one grade 2 or less card from among them, reveal it and put it into hand, and shuffle the deck."
      },
      {
        name: "Lore Pigeon, Pop",
        image: "assets/cards/lore-pigeon-pop.webp",
        grade: "G2",
        section: "Main Deck",
        effect: "[AUTO](RC): When placed, put up to one card with \"Magia Doll\" in its card name from your drop zone into your soul.\n[AUTO](RC): At the end of the battle it attacked, if this unit is on the stage, COST[Soul Blast 1 & return this unit to your hand], search your deck or soul or drop zone for up to one \"Starry Pop Dragon\", call it to the stage, and if you searched your deck, shuffle your deck."
      },
      {
        name: "Purple Trapezist",
        image: "assets/cards/purple-trapezist.webp",
        grade: "G1",
        section: "Main Deck",
        effect: "[AUTO][Choose another of your «Pale Moon» rear-guards, and put it into your soul]: When this unit is placed on (RC), if you have a «Pale Moon» vanguard, you may pay the cost. If you do, choose a «Pale Moon» other than a card named \"Purple Trapezist\" from your soul, and call it to (RC)."
      },
      {
        name: "Moonlight Melody Tamer, Betty",
        image: "assets/cards/moonlight-melody-tamer-betty.webp",
        grade: "G1",
        section: "Main Deck",
        effect: "[AUTO]: When this unit is placed by riding from \"Happiness Collector\", draw a card, and you get a \"Masked Magician, Harri\" crest."
      },
      {
        name: "Masquerade Bunny",
        image: "assets/cards/masquerade-bunny.webp",
        grade: "G1",
        section: "Main Deck",
        effect: "[CONT](Hand): While you are paying the cost for [Stride], this card may be discarded as a grade 3.\n[ACT](Hand): If you have a \"Masked Magician, Harri\" crest, COST[discard this card], search your deck or drop for up to one grade 3 card with \"Harri\" in its card name, reveal it and put it into hand, and if you searched the deck, shuffle the deck."
      },
      {
        name: "Juggle Technician",
        nameJp: "ジャッグル・テクニシャン",
        image: "assets/cards/juggle-technician.webp",
        grade: "G1",
        section: "Main Deck",
        effect: "[CONT](Hand): You may discard this card as a [Heal] for the cost of calling a G guardian.\n[AUTO]: When this unit is put on (GC) from hand, COST[remove a [Heal] from hand or drop], Soul Charge (2), choose up to two normal units without sentinel from your soul, call them to (GC), and they get [Shield]+10000 until end of that battle. If you called a grade 2 or greater unit, COST[Counter Blast (1)], choose one of your vanguards, and it gets [Power]+5000 until end of turn."
      },
      {
        name: "Magia Doll, Flying Peryton",
        image: "assets/cards/magia-doll-flying-peryton.webp",
        grade: "G1",
        section: "Main Deck",
        effect: "[AUTO]: When retired from (RC), you may put this card into your soul.\n[AUTO](RC): When placed by the ability of your unit with \"Harri\" in its card name, draw a card."
      },
      {
        name: "Magia Doll, Darkside Mirror Master",
        image: "assets/cards/magia-doll-darkside-mirror-master.webp",
        grade: "G1",
        section: "Main Deck",
        effect: "[AUTO]: When retired from (RC), you may put this card into your soul.\n[AUTO](RC): When placed by the ability of your unit with \"Harri\" in its card name, Soul Charge (1)."
      },
      {
        name: "Spiritual King of Ignition, Valnout",
        image: "assets/cards/spiritual-king-of-ignition-valnout.webp",
        grade: "G0",
        section: "Main Deck",
        effect: "Over Trigger: [Power]+100 Million.\n(You may only have one [Over] trigger in a deck.) When revealed as a trigger, remove that card, draw a card, choose one of your units, and it gets [Power]+100 Million until end of turn. If revealed during drive check, activate its additional effect instead.\nAdditional Effect - Choose one of your [Stand] rear-guards, and it gets \"[AUTO](RC) 1/Turn: At the end of the battle this unit attacked, [Stand] this unit.\" until end of turn. If you did not choose a card, draw a card, choose up to one unit card from your hand, and call it to (RC)."
      },
      {
        name: "Prankster Girl of Mirrorland",
        image: "assets/cards/prankster-girl-of-mirrorland.webp",
        grade: "G0",
        section: "Main Deck",
        effect: "Stand Trigger: [Power]+5000.\n[AUTO][GB1]: [Put this card on the top of your deck]: When this card is put into your soul, you may pay the cost. If you do, search your deck for up to one card not named \"Prankster Girl of Mirrorland\", put it into your soul, and shuffle your deck."
      },
      {
        name: "Hades Hypnotist",
        image: "assets/cards/hades-hypnotist.webp",
        grade: "G0",
        section: "Main Deck",
        effect: "Draw Trigger: [Power]+10000.\n[CONT]: Sentinel (You may only have up to four cards with \"[CONT]: Sentinel\" in a deck.)\n[AUTO](RC): When placed, [COST][discard a card from your hand], and one of your units cannot be hit until end of that battle."
      },
      {
        name: "Happiness Collector",
        image: "assets/cards/happiness-collector.webp",
        grade: "G0",
        section: "Main Deck",
        effect: "[AUTO]: When rode upon, draw a card. Then, if your opponent's vanguard is grade 1 or greater, put a Quick Shield ticket into your hand."
      },
      {
        name: "Convert Bunny",
        image: "assets/cards/convert-bunny.webp",
        grade: "G0",
        section: "Main Deck",
        effect: "Critical Trigger: [Power]+10000, [Critical]+1.\n[CONT](Hand): While paying the cost for [Stride], this card may be discarded as a grade 3."
      },
      {
        name: "Nightmare Doll, Lindy",
        image: "assets/cards/nightmare-doll-lindy.webp",
        grade: "G3",
        section: "Main Deck",
        effect: "Heal Trigger: [Power]+10000.\n[AUTO](VC): When this unit is put on (VC) from hand, if you did not ride a grade 3 or greater unit this fight, perform one of the following.\n・Choose one of your vanguards, and it gets [Power]+10000 until end of turn.\n・Choose one of your opponent's units, and it gets [Critical]-2 until end of that battle.\n[AUTO](RC): When this unit is placed on (RC) from hand, if your damage zone has no cards, put the top card of your deck into your damage zone."
      },
      {
        name: "Fancy Megatrick, Darklord Princess",
        image: "assets/cards/fancy-megatrick-darklord-princess.webp",
        grade: "G (Stride/G unit)",
        section: "Stride",
        effect: "(This card cannot be in your main deck)\n[STRIDE]-Stride Step-[Choose one or more cards with the sum of their grades being 3 or greater from your hand, and discard them], and [STRIDE] this card on your (VC) from face down.\n[AUTO](VC): At the end of the battle it attacked a vanguard, [COST][turn a card from your G zone face up], [STRIDE] a face up G unit with [Power]+ and the magia ability from your G zone on your (VC) as an additional stride, and that unit gets [Drive]-2 until end of turn. If you stride this way, call this card to (RC)."
      },
      {
        name: "Dragon Masquerade, Harri",
        nameJp: "仮面の神竜使い ハリー",
        image: "assets/cards/dragon-masquerade-harri-dz.webp",
        grade: "G (Stride/G unit)",
        section: "Stride",
        effect: "(This card cannot be in your main deck)\n[Stride]-Stride Step-COST[Discard a grade 3 card with \"Harri\" in its card name from your hand], and Stride this card on your (VC) from face down. (When you stride, your original vanguard becomes a heart card, and this unit gets that card's [Power] and card name. At the end of the turn, return this unit face up)\nMagia-[AUTO](VC) Generation Break 2: When this unit attacks a vanguard, COST[Counter Blast 2 & put two rear-guards into soul], choose up to two cards with different card names from your soul, call them to (RC), choose up to two of your opponent's rear-guards, and put them into soul. At the end of that turn, put that called unit into the soul."
      },
      {
        name: "Masquerade Master, Harri",
        image: "assets/cards/masquerade-master-harri.webp",
        grade: "G (Stride/G unit)",
        section: "Stride",
        effect: "(This card cannot be in your main deck)\n[STRIDE]-Stride Step-[Choose one or more cards with the sum of their grades being 3 or greater from your hand, and discard them], and [STRIDE] this card on your (VC) from face down.\nMagia-[AUTO](VC): [COST][Counter Blast 1 & Choose a face down card with the same card name as this unit from your G zone, turn it face up, choose two cards in your other circles, and put them into your soul] When this unit attacks, you may pay the cost. If you do, choose up to three cards from your soul, call them to separate (RC), and at the end of that turn, put them into your soul.\n[CONT](VC): All of your rear-guards with the magia ability get [Power]+3000 for each face up card with \"Harri\" in its card name in your G zone."
      },
      {
        name: "Parallel Megatrick, Fairfield",
        image: "assets/cards/parallel-megatrick-fairfield.webp",
        grade: "G (Stride/G unit)",
        section: "Stride",
        effect: "(This card cannot be in your main deck)\n[STRIDE]-Stride Step-[Choose one or more cards with the sum of their grades being 3 or greater from your hand, and discard them], and [STRIDE] this card on your (VC) from face down.\nMagia-[ACT](VC)1/Turn[GB3]: [COST][Counter Blast 2 & Choose a card from your drop zone and soul, and return them to your deck] Choose a card from your soul, call it to (RC), and until end of turn, it gets [Power]+10000/[Critical]+1, \"[ACT](RC): [COST][Soul Blast 2] Until end of turn, this unit gets [Power]+5000, and cannot be chosen by card effects.\", and shuffle your deck. At the end of that turn, put that unit into your soul."
      },
      {
        name: "Midair Megatrick, Yvette",
        image: "assets/cards/midair-megatrick-yvette.webp",
        grade: "G (Stride/G unit)",
        section: "Stride",
        effect: "(This card cannot be in your main deck)\n[STRIDE]-Stride Step-[Choose one or more cards with the sum of their grades being 3 or greater from your hand, and discard them], and [STRIDE] this card on your (VC) from face down.\nMagia-[AUTO](VC): [COST][put a card from your hand into your soul & turn a card from your G zone face up], get an Imaginary Gift: Accel. When it attacks, call a card from your soul to an additional (RC), that unit gets [Power]+15000 until end of turn, and at the end of that turn, put that called unit into your soul."
      },
      {
        name: "Trenchant Megatrick, Leontina",
        image: "assets/cards/trenchant-megatrick-leontina.webp",
        grade: "G (Stride/G unit)",
        section: "Stride",
        effect: "(This card cannot be in your main deck)\n[AUTO](VC): [COST][Counter Blast 1 & discard a card from your hand], put all of your rear-guards into your soul. For each card put into your soul, choose up to two unit cards from your soul, and call them to (RC). If you called four or more different grades, until end of turn, when your opponent would call cards from hand to (RC), they must call two or more at the same time."
      },
      {
        name: "Zeroth Dragon of End of the World, Dust",
        image: "assets/cards/zeroth-dragon-of-end-of-the-world-dust.webp",
        grade: "G (Stride/G unit)",
        section: "Stride",
        effect: "(This card cannot be in your main deck)\n[ULTIMATE STRIDE]-Stride Step-[COST][Choose a card with the same card name as your vanguard from your hand, and discard it], and [STRIDE] this card on your (VC) from face down.\n[AUTO]: When placed on (VC), [COST][Counter Blast 2], until end of turn, your opponent's vanguards and rear-guards lose all of their abilities, and their grade and [Power] increase or decrease to 1. If the number of cards in your opponent's damage zone is four or less, choose one of your opponent's vanguards, and deal one damage."
      },
      {
        name: "Jester Demonic Beast, Flection Chimera",
        image: "assets/cards/jester-demonic-beast-flection-chimera.webp",
        grade: "G (Guardian)",
        section: "Stride",
        effect: "(This card cannot be in your main deck)\n[G GUARDIAN]-Opponent Turn's Guard Step-[COST][Discard a card from your hand], call this card to your (GC) from face down.\n[AUTO]: When this unit is put on (GC), [COST][put one or more cards from your hand into your soul], and this unit gets [Shield]+10000 until end of that battle for each card put into your soul for this cost. If you put two or more cards into your soul for this cost, your opponent chooses one of their rear-guards, and puts it into their soul."
      },
      {
        name: "Jester Demonic Dragon, Wandering Dragon",
        image: "assets/cards/jester-demonic-dragon-wandering-dragon.webp",
        grade: "G (Guardian)",
        section: "Stride",
        effect: "(This card cannot be in your main deck)\n[G GUARDIAN](Usable when both fighters' vanguards are grade 3 or greater, and the number of face up G guardians in your G zone is three or less)-Opponent Turn's Guard Step-[COST][Discard a card with \"Heal\" in its card name from your hand], call this card to your (GC) from face down.\n[AUTO]: When this unit is placed on (GC), [COST][Soul Charge 1], choose a card from your soul, and call it to (GC)."
      },
      {
        name: "Chainsaw Megatrick, Furnival",
        image: "assets/cards/chainsaw-megatrick-furnival.webp",
        grade: "G (Guardian)",
        section: "Stride",
        effect: "(This card cannot be in your main deck)\n[G GUARDIAN](Usable when both fighters' vanguards are grade 3 or greater, and the number of face up G guardians in your G zone is three or less)-Opponent Turn's Guard Step-[COST][Discard a card with \"Heal\" in its card name from your hand], call this card to your (GC) from face down.\n[AUTO]: When this unit is placed on (GC), look at three cards from the top of your deck, search for one card from among them, put it into your soul, and put the rest on the bottom of your deck in any order. If the card put into your soul with this effect is grade 1 or greater, this unit gets [Shield]+5000 until end of that battle."
      },
      {
        name: "Kinesis Megatrick, Coulthard",
        image: "assets/cards/kinesis-megatrick-coulthard.webp",
        grade: "G (Guardian)",
        section: "Stride",
        effect: "(This card cannot be in your main deck)\n[G GUARDIAN]-Opponent Turn's Guard Step-[COST][Discard a card with \"Heal\" in its card name from your hand], call this card to your (GC) from face down.\n[AUTO]1/Turn: When placed on (GC), if there are cards of four or more different grades in your soul, [COST][choose a face down G Guardian from your G zone, and turn it face up], and this unit gets [Shield]+15000 until end of that battle."
      }
    ]
  },
  {
    id: "thavas-deck",
    name: "Thavas",
    clan: "Stoicheia",
    image: "assets/cards/one-who-surpasses-the-storm-thavas.webp",
    cards: [
      {
        name: "Marine General of Heavenly Silk, Lambros",
        image: "assets/cards/marine-general-of-heavenly-silk-lambros-vr.webp",
        grade: "G4",
        section: "Main Deck",
        effect: "[CONT][Hand]: If you have a vanguard with \"Thavas\" in its card name, this card gets grade -1.\n[AUTO][Stand]: When placed, choose any number of your rear-guards, and [Stand] them.\n[AUTO][Stand]: When it attacks, [COST][Counter Blast 1 & Soul Blast 1], choose a column, [Stand] all of your rear-guards in that column, and if your opponent's vanguard is grade 3 or greater, those rear-guards get [Power]+5000 until end of turn."
      },
      {
        name: "One Who Surpasses the Storm, Thavas",
        image: "assets/cards/one-who-surpasses-the-storm-thavas.webp",
        grade: "G3",
        section: "Main Deck",
        effect: "[ACT][Stand/Rest] 1/Turn: [COST][Rest a rear-guard], choose up to one of your opponent's rear-guards, and retire it.\n[AUTO][Stand]: At the beginning of your battle phase, if three or more of your rear-guards are [Rest], [COST][discard a card from your hand], search your deck for up to one grade 4 card, ride it as [Stand], shuffle your deck, and that unit gets [Power]+10000/drive+1 until end of turn. At the end of this turn, retire that unit, and ride a grade 3 card from your soul as [Stand]."
      },
      {
        name: "Supreme Ruler of the Storm, Thavas",
        image: "assets/cards/supreme-ruler-of-the-storm-thavas.webp",
        grade: "G3",
        section: "Main Deck",
        effect: "[AUTO][Stand]: When your G unit Stride, choose up to one card from your hand, call it to [Rest], choose one of your rear-guards, until end of turn, it gets \"[CONT][Rest]: Resist\", and if that rear-guard has the wave ability, it gets \"[CONT][Rest]: This unit can attack from the back row.\"\n[AUTO][Rest] 1/Turn (GB2) Wave-1st or 4th time (Active during the specified battles of each turn): [COST][Soul Blast 1] At the end of the battle that this unit attacked, you may pay the cost. If you do, [Stand] this unit."
      },
      {
        name: "Kelpie Rider, Denis",
        image: "assets/cards/kelpie-rider-denis.webp",
        grade: "G2",
        section: "Main Deck",
        effect: "[ACT][Stand/Rest]: [COST][Rest another rear-guard], look at the top card of your deck, and call it to [Rest]. This ability may only be used by a card with the same card name once a turn."
      },
      {
        name: "Terrific Coil Dragon",
        image: "assets/cards/terrific-coil-dragon.webp",
        grade: "G2",
        section: "Main Deck",
        effect: "[AUTO][Rest] 1/Turn: When [Stand] by a card's ability, you may have this unit get [Power]+5000 until end of turn.\n[AUTO][Rest]: When it attacks, if it is the first battle of this turn, [COST][Soul Blast 1], and [Stand] this unit."
      },
      {
        name: "Marine General of Courageous Battles, Agias",
        image: "assets/cards/marine-general-of-courageous-battles-agias.webp",
        grade: "G2",
        section: "Main Deck",
        effect: "[ACT][Rest] 1/Turn: [COST][Counter Blast 1 & Rest two rear-guards], and this unit gets [Power]+10000 until end of turn."
      },
      {
        name: "Coral Assault",
        image: "assets/cards/coral-assault.webp",
        grade: "G2",
        section: "Main Deck",
        effect: "[CONT][Rest]: During the battle it attacked, if four or more of your other units are [Rest], this unit gets [Power]+15000.\n[AUTO][Rest]: At the end of your turn, if the total number of attacks this turn is four or more, [COST][put this unit into your soul], and draw a card."
      },
      {
        name: "Kelpie Rider, Nikki",
        image: "assets/cards/kelpie-rider-nikki.webp",
        grade: "G1",
        section: "Main Deck",
        effect: "[AUTO][Stand]: When placed, look at seven cards from the top of your deck, reveal up to one \"One Who Surpasses the Storm, Thavas\" or \"Kelpie Rider, Denis\" from among them and put it into your hand, and shuffle your deck.\n[ACT][Rest]: [COST][Rest this unit & put a normal unit from your drop zone on the bottom of your deck], and Soul Charge 1."
      },
      {
        name: "Battle Siren, Orthia",
        image: "assets/cards/battle-siren-orthia.webp",
        grade: "G1",
        section: "Main Deck",
        effect: "[AUTO][Rest] 1/Turn (GB1) (This ability is active if you have one or more face up G units in total on your (VC) or G zone): [COST][Rest & Counter Blast 1] At the end of the battle that this unit boosted [Stand] a rear-guard, you may pay the cost. If you do, choose one of the boosted [Stand] units, [Rest] it, and that unit gets [Power]-5000 until end of that turn. (Even if you do not pay the cost, this ability cannot be used for the rest of that turn)\n[CONT][Stand/Rest/G]: Resist (This unit cannot be chosen by the effects of your opponent's cards)"
      },
      {
        name: "Light Signals Penguin Soldier",
        image: "assets/cards/light-signals-penguin-soldier.webp",
        grade: "G1",
        section: "Main Deck",
        effect: "[ACT][Rest]: [COST][Rest this unit], and one of your units in the same column as this unit gets [Power]+5000 until end of turn.\n[AUTO][Rest]: When your other unit attacks, if it is the fourth battle of that turn, [COST][retire this unit], and Soul Charge 1."
      },
      {
        name: "Wheel Assault",
        image: "assets/cards/wheel-assault.webp",
        grade: "G1",
        section: "Main Deck",
        effect: "[AUTO][Stand]: At the end of the battle it boosted, choose two of your rear-guards, and you may exchange their positions.\n[AUTO]: When rode upon, [COST][Counter Blast 1], draw a card, and call a card from your hand to [Rest]."
      },
      {
        name: "Blue Wave Soldier Senior, Beragios",
        image: "assets/cards/blue-wave-soldier-senior-beragios.webp",
        grade: "G1",
        section: "Main Deck",
        effect: "[CONT][Stand/Rest]: During your turn, if you have four or more [Rest] rear-guards, this unit gets [Power]+5000.\n[AUTO][Stand/Rest]: When placed from hand, look at five cards from the top of your deck, reveal up to one grade 3 from among them and put it into your hand, shuffle your deck, and if you put a card, discard a card from your hand."
      },
      {
        name: "Battle Siren, Nerissa",
        image: "assets/cards/battle-siren-nerissa.webp",
        grade: "G1",
        section: "Main Deck",
        effect: "[AUTO][Rest]: When [Rest] by another card's ability, [COST][Soul Blast 1], [Stand] this unit, and this unit gets [Power]+10000 until end of turn.\n[AUTO][Rest]: At the end of your turn, if you have four or more [Rest] rear-guards, [COST][put this unit into your soul], and draw a card."
      },
      {
        name: "Activate Dracokid",
        image: "assets/cards/activate-dracokid.webp",
        grade: "G0",
        section: "Main Deck",
        effect: "Heal Trigger +10000.\n(You may only have up to four cards with \"Heal\" in a deck.)"
      },
      {
        name: "Spiritual King of Tempestorm, Violeurm",
        image: "assets/cards/spiritual-king-of-tempestorm-violeurm.webp",
        grade: "G0",
        section: "Main Deck",
        effect: "OVER Trigger. (You may only have one OVER Trigger in a deck. When revealed as a trigger, remove that card, draw a card, choose one of your units, and it gets [Power]+100 Million until end of turn! If revealed during drive check, activate its additional effect!)\nAdditional Effect - Choose one of your attacking units, and it gets [Critical]+1/drive+1 until end of that battle."
      },
      {
        name: "Emerald Shield, Paschal",
        image: "assets/cards/emerald-shield-paschal.webp",
        grade: "G0",
        section: "Main Deck",
        effect: "Draw Trigger +10000.\n[CONT]: Sentinel (You may only have up to four cards with \"CONT: Sentinel\" in a deck.)\n[AUTO][Stand]: When placed, [COST][discard a card from your hand], and one of your units cannot be hit until end of that battle."
      },
      {
        name: "Direct Strike Brave Shooter",
        image: "assets/cards/direct-strike-brave-shooter.webp",
        grade: "G0",
        section: "Main Deck",
        effect: "Critical Trigger +10000.\n[AUTO][Rest] (GB1): When your vanguard attacks, [COST][put this unit into your soul], draw a card, and one of your vanguards gets [Power]+10000 until end of that battle."
      },
      {
        name: "Bumper Shooter",
        image: "assets/cards/bumper-shooter.webp",
        grade: "G0",
        section: "Main Deck",
        effect: "Critical Trigger +10000.\n[CONT][Hand]: While paying the cost for Stride, this card may be discarded as a grade 3."
      },
      {
        name: "Kelpie Rider, Mitros",
        image: "assets/cards/kelpie-rider-mitros.webp",
        grade: "G0",
        section: "Main Deck",
        effect: "[AUTO]: When rode upon, draw a card. Then, if your opponent's vanguard is grade 1 or greater, put a Quick Shield ticket into your hand."
      },
      {
        name: "Torrent of Determination, Valeos Revive",
        image: "assets/cards/torrent-of-determination-valeos-revive.webp",
        grade: "G (Stride/G unit)",
        section: "Stride",
        effect: "(This card cannot be in your main deck)\n[STRIDE]-Stride Step-[COST][Choose one or more cards with the sum of their grades being 3 or greater from your hand, and discard them], and Stride this card on your (VC) from face down.\n[AUTO][Stand]: When it attacks, [COST][Counter Blast 1 & turn a card from your G zone face up], call up to two cards from your hand to [Rest] for each face up card in your G zone. Draw cards equal to the number of cards called. If your G zone has two or more face up cards, choose one of your opponent's vanguards, and until end of turn, increase or decrease its power to 11000, and its [Power] cannot increase or decrease other than by this effect and guardians'."
      },
      {
        name: "Blue Storm Steel Dragon, Genbold Dragon",
        image: "assets/cards/blue-storm-steel-dragon-genbold-dragon.webp",
        grade: "G (Stride/G unit)",
        section: "Stride",
        effect: "(This card cannot be in your main deck)\n[STRIDE]-Stride Step-[COST][Choose one or more cards with the sum of their grades being 3 or greater from your hand, and discard them], and Stride this card on your (VC) from face down.\n[AUTO][Stand]: When placed, look at seven cards from the top of your deck, call up to two cards from among them to [Rest] as [Stand], and shuffle your deck.\n[AUTO][Stand]: When it attacks, [COST][Soul Blast 1 & turn a card from your G zone face up], for every two of your [Stand] rear-guards, draw a card, choose one of your opponent's rear-guards, and retire it. If you drew three or more cards, [Stand] two of your rear-guards."
      },
      {
        name: "Marine General of Heavenly Silk, Lambros",
        image: "assets/cards/marine-general-of-heavenly-silk-lambros-stride.webp",
        grade: "G (Stride/G unit)",
        section: "Stride",
        effect: "(This card cannot be in your main deck)\n[STRIDE]-Stride Step-[COST][Choose a face down card named \"Marine General of Heavenly Silk, Lambros\" from your G zone, and turn it face up], and Stride this card on your (VC) from face down.\n[AUTO][Stand]: When this unit attacks a vanguard, if it is the fourth battle of that turn or more, you may pay the cost. If you do, choose up to two of your rear-guards, and [Stand] them. Then, if the number of face up cards in your G zone is two or more, the units that [Stand] by this effect get [Power]+10000 until end of turn."
      },
      {
        name: "Marshal General of Surging Seas, Alexandros",
        image: "assets/cards/marshal-general-of-surging-seas-alexandros.webp",
        grade: "G (Stride/G unit)",
        section: "Stride",
        effect: "(This card cannot be in your main deck)\n[STRIDE]-Stride Step-[COST][Choose one or more cards with the sum of their grades being 3 or greater from your hand, and discard them], and Stride this card on your (VC) from face down.\n[AUTO][Rest] Wave-2nd or 3rd time: At the end of the battle that this unit attacked, [COST][Counter Blast 1 & choose a face down card from your G zone, and turn it face up], choose two of your rear-guards, [Stand] them, and they get [Power]+5000 until end of turn for each face up card in your G zone."
      },
      {
        name: "Zeroth Dragon of Distant Sea, Megiddo",
        image: "assets/cards/zeroth-dragon-of-distant-sea-megiddo.webp",
        grade: "G (Stride/G unit)",
        section: "Stride",
        effect: "(This card cannot be in your main deck)\n[ULTIMATE STRIDE]-Stride Step-[COST][Choose a card with the same card name as your vanguard from your hand, and discard it], and Stride this card on your (VC) from face down.\n[AUTO]: When placed on (VC), [COST][Counter Blast 2], choose up to five cards in total from your hand or drop zone, call them to separate [Rest], and until end of turn, they get [Power]+5000, and \"[AUTO][Rest]: At the end of the battle that this unit attacked, choose one of your other rear-guards, and you may exchange positions with this unit.\"\n(This unit's clan is Magallanica, Zeroth Dragon — included as off-clan Stride fodder.)"
      },
      {
        name: "Blue Storm Deterrence Dragon, Ice Barrier Dragon",
        image: "assets/cards/blue-storm-deterrence-dragon-ice-barrier-dragon.webp",
        grade: "G (Guardian)",
        section: "Stride",
        effect: "(This card cannot be in your main deck)\n[G GUARDIAN] (Usable when both fighters' vanguards are grade 3 or greater, and the number of face up G guardians in your G zone is three or less)-Opponent Turn's Guard Step-[COST][Discard a card with \"Heal\" in its card name from your hand], call this card to your (GC) from face down.\n[AUTO] Wave-1st time or 4th time or more (Active during the specified battles of each turn): When this unit is placed on (GC), this unit gets [Shield]+10000 until end of that battle."
      },
      {
        name: "Guard Leader of Sky and Water, Ihoannes",
        image: "assets/cards/guard-leader-of-sky-and-water-ihoannes.webp",
        grade: "G (Guardian)",
        section: "Stride",
        effect: "(This card cannot be in your main deck)\n[G GUARDIAN]-Opponent Turn's Guard Step-[COST][Discard a card with \"Heal\" in its card name from your hand], call this card to your (GC) from face down.\n[AUTO][Rest]: When placed on (GC), [COST][Counter Blast 1 & choose a face down [G GUARDIAN] from your G zone, and turn it face up], choose up to five of your rear-guards, until end of turn, they get \"[CONT][Stand]: Resist\" & \"[CONT][Stand]: This unit cannot be hit\", and this unit gets [Shield]+5000 for each chosen unit."
      },
      {
        name: "Dark Element, Dizmel",
        image: "assets/cards/dark-element-dizmel.webp",
        grade: "G (Guardian)",
        section: "Stride",
        effect: "(This card cannot be in your main deck)\n[G GUARDIAN] (Usable when both fighters' vanguards are grade 3 or greater, and the number of face up G guardians in your G zone is three or less)-Opponent Turn's Guard Step-[COST][Discard a card with \"Heal\" in its card name from your hand], call this card to your (GC) from face down.\n[CONT][Rest]: Resist (This unit cannot be chosen by the effects of your opponent's cards)\n[AUTO]: When this unit is placed on (GC), choose one of your rear-guards, and until end of turn, it gets \"[CONT][Rest]: This unit cannot be hit, and cannot be chosen by the effects of your opponent's cards.\"\n[CONT]: This card is from all clans and nations."
      },
      {
        name: "Blue Wave Armor General, Galfilia",
        image: "assets/cards/blue-wave-armor-general-galfilia.webp",
        grade: "G (Guardian)",
        section: "Stride",
        effect: "(This card cannot be in your main deck)\n[G GUARDIAN]-Opponent Turn's Guard Step-[COST][Discard a card with \"Heal\" in its card name from your hand], call this card to your (GC) from face down.\n[CONT][Rest] Wave-2nd or 3rd time: This unit gets [Shield]+5000.\n[ACT][G zone]: [COST][Counter Blast 1 & turn this card face down], choose a card on your circle or in your damage zone, and turn it face up."
      }
    ]
  },
  {
    id: "nightrose-premium-deck",
    name: "Nightrose Premium",
    clan: "Stoicheia",
    image: "assets/cards/vampire-princess-of-night-fog-nightrose-bt09.webp",
    cards: [
      {
        name: "Vampire Princess of Night Fog, Nightrose",
        image: "assets/cards/vampire-princess-of-night-fog-nightrose-bt09.webp",
        grade: "G3",
        section: "Main Deck",
        effect: "[AUTO](VC): When your rear-guard attacks or boosts, that unit gets [Power]+5000 until end of that battle, and retire that unit at the end of that battle.\n[AUTO](VC): When it attacks, [COST][Counter Blast 1], choose a column, call up to two cards from your drop zone to (RC) in that column, and if your opponent's vanguard is grade 3 or greater, this unit gets [Power]+10000 until end of that battle."
      },
      {
        name: "Ghostie Leader, Beatrice",
        image: "assets/cards/ghostie-leader-beatrice.webp",
        grade: "G3",
        section: "Main Deck",
        effect: "[AUTO](VC/RC): When placed, [COST][Soul Blast 1], and call a card not named \"Ghostie Leader, Beatrice\" from your drop zone to (RC).\n[CONT](VC): All of your units with \"Ghostie\" in their card names on your (VC) or (RC) get \"Intercept\" and [Power]+5000/[Shield]+5000.\n[AUTO](VC): When your rear-guard is retired by a card's ability during your turn, [COST][Counter Blast 1], and call a card with \"Ghostie\" in its card name and grade less than the grade of the retired unit from your drop zone to (RC)."
      },
      {
        name: "Mighty Rogue, Nightstorm",
        image: "assets/cards/mighty-rogue-nightstorm-ss09.webp",
        grade: "G3",
        section: "Main Deck",
        effect: "[AUTO]: Hollow (When this unit is placed on (RC), you may have it become hollowed. If you do, retire it at the end of turn)\n[AUTO](RC) 1/Turn: [COST][Counter Blast 1 & Soul Blast 1], at the end of the battle that this unit attacked a vanguard, if this unit is hollowed, you may pay the cost. If you do, choose up to one card not named \"Mighty Rogue, Nightstorm\" from your drop zone, and call it to (RC), and this unit is not on (RC).\n[AUTO](VC/RC): [COST][Soul Blast 1 & Counter Blast 1], when this unit is placed on (RC), you may pay the cost. If you do, look at the top five cards of your deck, search for up to one card with the hollow ability from among them, reveal it to your opponent, put it into hand, and shuffle the deck."
      },
      {
        name: "Dragon Undead, Skull Dragon",
        image: "assets/cards/dragon-undead-skull-dragon.webp",
        grade: "G3",
        section: "Main Deck",
        effect: "[CONT](Hand): This card cannot be normal called.\n[CONT](VC/RC): During your turn, this unit gets [Power]+2000 for each card in your drop zone.\n[AUTO](VC/RC): At the end of the battle that it attacked, retire this unit."
      },
      {
        name: "Forbidoll Surrogate",
        image: "assets/cards/forbidoll-surrogate.webp",
        grade: "G3",
        section: "Main Deck",
        effect: "(Regalis Piece) (You may only have one Regalis Piece in your deck, and use it a total of once in a fight)\nSearch your deck or drop for up to a total of two grade 3 or 4 unit cards with different card names and reveal them, call all revealed grade 3 cards to (RC), and put all revealed grade 4 cards into hand. If you searched the deck, shuffle the deck. (You may also search for only one card)"
      },
      {
        name: "Skeleton Cannoneer",
        image: "assets/cards/skeleton-cannoneer.webp",
        grade: "G2",
        section: "Main Deck",
        effect: "[AUTO]: Hollow (When this unit is placed on (RC), you may have it become hollowed. If you do, retire it at the end of turn)\n[AUTO](GB1): [COST][Soul Blast 1], when this unit is placed on (RC) from your drop zone, you may pay the cost. If you do, choose up to one of your opponent's rear-guards, and retire it. Then, if this unit is hollowed, draw a card."
      },
      {
        name: "King Serpent",
        image: "assets/cards/king-serpent.webp",
        grade: "G2",
        section: "Main Deck",
        effect: "[AUTO]: When this unit is placed on (RC) from your drop zone, [COST][Soul Blast 1], choose a card in your damage zone, and turn it face up."
      },
      {
        name: "Greed Shade",
        image: "assets/cards/greed-shade.webp",
        grade: "G2",
        section: "Main Deck",
        effect: "[CONT](VC/RC): During your turn, if your drop zone has ten or more cards, this unit gets [Power]+5000.\n[AUTO](RC): When placed, [COST][discard a card from your hand], put two cards from the top of your deck into your drop zone, and return a card not named \"Greed Shade\" from your drop zone to your hand."
      },
      {
        name: "Pirate Swordsman, Colombard",
        image: "assets/cards/pirate-swordsman-colombard-ss10.webp",
        grade: "G2",
        section: "Main Deck",
        effect: "[AUTO]: When this unit is placed on (VC) or (RC), [COST][Soul Blast 1], search your deck for up to one card, discard it, and shuffle your deck. Then, call up to one card from your drop zone to (RC). This ability may only be used by a card with the same card name once a turn."
      },
      {
        name: "Stormride Ghost Ship",
        image: "assets/cards/stormride-ghost-ship.webp",
        grade: "G2",
        section: "Main Deck",
        effect: "[CONT](Hand): This card cannot be normal called. (Cannot be called to (RC) either)\n[AUTO](RC): When this unit attacks, this unit gets [Power]+15000 until end of that battle. At the end of that battle, draw a card, and retire this unit."
      },
      {
        name: "Witch Doctor of Languor, Negrolazy",
        image: "assets/cards/witch-doctor-of-languor-negrolazy.webp",
        grade: "G2",
        section: "Main Deck",
        effect: "[AUTO]: Hollow (When placed on (RC), you may have it become hollowed. If you do, retire it at the end of turn)\n[AUTO](RC): When this unit becomes hollowed other than during battle phase, if you have a grade 3 or greater vanguard with \"Nightrose\" in its card name, [COST][Soul Blast 1], choose a card from your drop zone, and call it to (RC).\n[AUTO](RC)(GB1): When this hollowed unit is retired from (RC), if you have a grade 3 or greater vanguard with \"Nightrose\" in its card name, and you did not [Counter Blast] this turn, [COST][Counter Blast 1]."
      },
      {
        name: "Ransack Shade",
        image: "assets/cards/ransack-shade.webp",
        grade: "G2",
        section: "Main Deck",
        effect: "(Not yet officially released in English at time of writing - translated from the Japanese DZ-BT15 printing)\n[CONT]: Hollow (When placed on (RC), you may have it become hollowed. If you do, retire it at the end of turn)\n[AUTO](RC): [COST][Counter Blast 1] (This cost can be paid as [Counter Blast 0] if this unit was placed by the ability of a heart card with \"Nightrose\" in its card name), when this unit is placed on (RC) during your ride phase or main phase, if your vanguard belongs to Granblue only, choose one of the following.\n・Draw a card.\n・If your vanguard is grade 3 or greater, choose a card from your drop zone, and call it to (RC).\n[AUTO]: When this unit becomes hollowed, if you have a \"Vampire Princess of Night Fog, Nightrose\" crest, this unit gets [Power]+5000 until end of that turn."
      },
      {
        name: "Witch Doctor of Powdered Bone, Negrobone",
        image: "assets/cards/witch-doctor-of-powdered-bone-negrobone-bt09.webp",
        grade: "G1",
        section: "Main Deck",
        effect: "[ACT](Drop zone): [COST][Discard a card from your hand & put this card on the bottom of your deck], and call a grade 1 from your drop zone to (RC). If your drop zone has ten or more cards, you may call any grade instead."
      },
      {
        name: "Skeleton Sea Navigator",
        image: "assets/cards/skeleton-sea-navigator.webp",
        grade: "G1",
        section: "Main Deck",
        effect: "[ACT](RC): [COST][Rest two rear-guards], and put five cards from the top of your deck into the drop zone."
      },
      {
        name: "Damian the Ghostie",
        image: "assets/cards/damian-the-ghostie.webp",
        grade: "G1",
        section: "Main Deck",
        effect: "[AUTO](VC/RC): When placed from hand, search your deck for up to one card with \"Ghostie\" in its card name, put it into your drop zone, and shuffle your deck.\n[AUTO](RC): At the end of the battle it attacked, if you have a vanguard with \"Ghostie\" in its card name, [COST][retire this unit], and if you did not [Charge] from the ability of \"Damian the Ghostie\" this turn, [Charge] 1."
      },
      {
        name: "Witch Doctor of Powdered Bone, Negrobone",
        image: "assets/cards/witch-doctor-of-powdered-bone-negrobone-gbt06.webp",
        grade: "G1",
        section: "Main Deck",
        effect: "[AUTO](GB1): [COST][Soul Blast 1], at the end of the battle that this unit boosted a rear-guard, if you have a vanguard with \"Nightrose\" in its card name, you may pay the cost. If you do, retire the unit that was boosted during that battle, choose up to one card with the hollow ability from your drop zone, and call it to (RC)."
      },
      {
        name: "Parting Shade",
        image: "assets/cards/parting-shade.webp",
        grade: "G1",
        section: "Main Deck",
        effect: "[AUTO]: When this unit is placed by riding from \"Undying Departed, Grenache\", draw a card, and you get a \"Vampire Princess of Night Fog, Nightrose\" crest."
      },
      {
        name: "Tommy the Ghostie Brothers",
        image: "assets/cards/tommy-the-ghostie-brothers.webp",
        grade: "G1",
        section: "Main Deck",
        effect: "[CONT](Hand): While paying the cost for Stride, this card may be discarded as a grade 3.\n[ACT](Hand): If you have a \"Vampire Princess of Night Fog, Nightrose\" crest, [COST][discard this card], search your deck or drop zone for up to one grade 3 card with \"Nightrose\" in its card name, reveal it and put it into hand, and if you searched the deck, shuffle the deck."
      },
      {
        name: "Witch Doctor of Powdered Bone, Negrobone",
        nameJp: "粉骨の呪術師 ネグロボーン",
        image: "assets/cards/witch-doctor-of-powdered-bone-negrobone-dzss03.webp",
        grade: "G1",
        section: "Main Deck",
        effect: "[AUTO](RC): At the end of the battle that this unit, placed from your drop zone this turn, boosted, if you have a \"Vampire Princess of Night Fog, Nightrose\" crest, [COST][retire this unit], and draw a card."
      },
      {
        name: "Rampage Shade",
        image: "assets/cards/rampage-shade.webp",
        grade: "G0",
        section: "Main Deck",
        effect: "[CONT]: Sentinel (You may only have up to four cards with \"[CONT]: Sentinel\" in a deck.)"
      },
      {
        name: "Gust Djinn",
        image: "assets/cards/gust-djinn.webp",
        grade: "G0",
        section: "Main Deck",
        effect: "[CONT]: Sentinel (You may only have up to four cards with \"[CONT]: Sentinel\" in a deck.)\n[AUTO](GC): When placed, [COST][discard a card from your hand], and one of your units cannot be hit until end of that battle."
      },
      {
        name: "Rick the Ghostie",
        image: "assets/cards/rick-the-ghostie.webp",
        grade: "G0",
        section: "Main Deck",
        effect: "(You may only have up to four cards with \"[Heal]\" in a deck.)"
      },
      {
        name: "Rough Seas Banshee",
        image: "assets/cards/rough-seas-banshee.webp",
        grade: "G0",
        section: "Main Deck",
        effect: "(This is a trigger unit. Front row: 10000, Back row: 5000.)"
      },
      {
        name: "Wild Seas Banshee",
        image: "assets/cards/wild-seas-banshee.webp",
        grade: "G0",
        section: "Main Deck",
        effect: "[AUTO](RC)(GB1): When your vanguard attacks, [COST][put this unit into your soul], draw a card, and one of your vanguards gets [Power]+10000 until end of that battle."
      },
      {
        name: "Chad the Ghostie",
        image: "assets/cards/chad-the-ghostie.webp",
        grade: "G0",
        section: "Main Deck",
        effect: "[CONT](Hand): While paying the cost for Stride, this card may be discarded as a grade 3."
      },
      {
        name: "Undying Departed, Grenache",
        image: "assets/cards/undying-departed-grenache-bt09.webp",
        grade: "G0",
        section: "Main Deck",
        effect: "[AUTO]: When rode upon, draw a card. Then, if your opponent's vanguard is grade 1 or greater, put a Quick Shield ticket into your hand."
      },
      {
        name: "Ghostie Great Emperor, Big Obadiah",
        image: "assets/cards/ghostie-great-emperor-big-obadiah.webp",
        grade: "G (Stride/G unit)",
        section: "Stride",
        effect: "(This card cannot be in your main deck)\n[STRIDE]-Stride Step-[COST][Choose one or more cards with the sum of their grades being 3 or greater from your hand, and discard them], [STRIDE] this card on your (VC) from face down.\n[ACT](VC) 1/Turn: [COST][Soul Blast 1 & turn a card from your G zone face up], search your deck for up to five cards, put them into your drop zone, shuffle your deck, call up to two cards from your drop zone to (RC) for each face up card in your G zone, and they get [Power]+5000 until end of turn."
      },
      {
        name: "Wight Legion Sailing Ship, Bad Bounty",
        image: "assets/cards/wight-legion-sailing-ship-bad-bounty.webp",
        grade: "G (Stride/G unit)",
        section: "Stride",
        effect: "(This card cannot be in your main deck)\n[STRIDE]-Stride Step-[COST][Choose one or more cards with the sum of their grades being 3 or greater from your hand, and discard them], [STRIDE] this card on your (VC) from face down.\n[AUTO](VC): At the end of the battle it attacked, [COST][Counter Blast 1 & discard three cards from your hand], put this unit into your G zone face up, and ride up to one grade 3 card from your drop zone as (VC)."
      },
      {
        name: "Pirate King of Everlasting Darkness, Bartholomew",
        image: "assets/cards/pirate-king-of-everlasting-darkness-bartholomew.webp",
        grade: "G (Stride/G unit)",
        section: "Stride",
        effect: "(This card cannot be in your main deck)\n[STRIDE]-Stride Step-[COST][Choose one or more cards with the sum of their grades being 3 or greater from your hand, and discard them], [STRIDE] this card on your (VC) from face down.\n[AUTO](VC): When this unit attacks, [COST][Soul Blast 1], choose up to three cards with different card names from your drop zone, call them to (RC), and those called units get [Power]+5000 until end of turn.\n[CONT](VC): If your drop zone has thirty or more cards, when your opponent would call cards from hand to (GC), they must call three or more at the same time."
      },
      {
        name: "Mist Phantasm Pirate King, Nightrose",
        nameJp: "霧幻の海賊王 ナイトローズ",
        image: "assets/cards/mist-phantasm-pirate-king-nightrose.webp",
        grade: "G (Stride/G unit)",
        section: "Stride",
        effect: "(This card cannot be in your main deck)\n[STRIDE]-Stride Step-[COST][Discard a grade 3 card with \"Nightrose\" in its card name from your hand], [STRIDE] this card on your (VC) from face down. (When you Stride, your original vanguard becomes a heart card, and this unit gets that card's power and card name. At the end of the turn, return this unit face up.)\n[AUTO](VC): [GB2] When this unit attacks a vanguard, [COST][Counter Blast 1 & retire two rear-guards], choose up to two grade 2 or greater cards with different card names from your drop zone, and call them to (RC). If your drop zone has ten or more cards, this unit gets [Critical]+1 until end of that battle, and if your drop zone has fifteen or more cards, all of those called units get [Power]+10000 until end of turn."
      },
      {
        name: "Ghostie Great King, Obadiah",
        nameJp: "亡霊大帝 オバディア",
        image: "assets/cards/ghostie-great-king-obadiah.webp",
        grade: "G (Stride/G unit)",
        section: "Stride",
        effect: "(This card cannot be in your main deck)\n[STRIDE]-Stride Step-[COST][Choose one or more cards from your hand with the sum of their grades being 3 or greater, and discard them], [STRIDE] this card on your (VC) from face down. (When you Stride, your original vanguard becomes a heart card, and this unit gets that card's power and card name. At the end of the turn, return this unit face up.)\n[ACT](VC) 1/Turn: [COST][turn a card from your G zone face down], look at the top five cards of your deck, choose up to one card from among them, discard it, and shuffle the deck. Choose up to one card from your drop zone, and call it to (RC). If you called a unit with the hollow ability, that unit gets [Power]+5000 until end of turn."
      },
      {
        name: "Unfading Ship, Immortal Galleon",
        image: "assets/cards/unfading-ship-immortal-galleon.webp",
        grade: "G (Stride/G unit)",
        section: "Stride",
        effect: "(This card cannot be in your main deck)\n[STRIDE]-Stride Step-[COST][Choose one or more cards with the sum of their grades being 3 or greater from your hand, and discard them], [STRIDE] this card on your (VC) from face down.\n[AUTO](GB8): When this unit is placed on (VC), choose up to five cards from your drop zone, call them to separate (RC), they get [Power]+10000 until end of turn, and at the end of that turn, retire the units called with this effect."
      },
      {
        name: "Zeroth Dragon of Distant Sea, Megiddo",
        image: "assets/cards/zeroth-dragon-of-distant-sea-megiddo.webp",
        grade: "G (Stride/G unit)",
        section: "Stride",
        effect: "(This card cannot be in your main deck)\n[ULTIMATE STRIDE]-Stride Step-[COST][Choose a card with the same card name as your vanguard from your hand, and discard it], [STRIDE] this card on your (VC) from face down.\n[AUTO]: When placed on (VC), [COST][Counter Blast 2], choose up to five cards in total from your hand or drop zone, call them to separate (RC), and until end of turn, they get [Power]+5000, and \"[AUTO](RC): At the end of the battle that this unit attacked, choose one of your other rear-guards, and you may exchange positions with this unit.\""
      },
      {
        name: "Pirate King of the Roseate Twilight, Nightrose",
        image: "assets/cards/pirate-king-of-the-roseate-twilight-nightrose.webp",
        grade: "G (Stride/G unit)",
        section: "Stride",
        effect: "(This card cannot be in your main deck)\n[STRIDE]-Stride Step-[COST][Choose one or more cards with the sum of their grades being 3 or greater from your hand, and discard them], [STRIDE] this card on your (VC) from face down.\n[ACT](VC) 1/Turn: [COST][Soul Blast 1 & choose a face down card with the same card name as this unit from your G zone, and turn it face up], choose up to the number of cards in your drop zone as the number of face up cards in your G zone +1, call them to separate (RC) as hollowed, and if you called three or more cards, this unit gets [Critical]+1.\n[AUTO](VC): At the beginning of your battle phase, choose one of your units for each card with \"Nightrose\" in its card name in your drop zone, and they get [Power]+5000 until end of turn."
      },
      {
        name: "Diabolist of Solicitation, Negronora",
        image: "assets/cards/diabolist-of-solicitation-negronora.webp",
        grade: "G (Guardian)",
        section: "Stride",
        effect: "(This card cannot be in your main deck)\n[G GUARDIAN] (Usable when both fighters' vanguards are grade 3 or greater, and the number of face up G guardians in your G zone is three or less)-Opponent Turn's Guard Step-[COST][Choose a card with \"Heal\" from your hand, and discard it], call this card to your (GC) from face down.\n[AUTO](GB1): [COST][Counter Blast 1 & choose a face down G guardian from your G zone, and turn it face up], when this unit is placed on (GC), you may pay the cost. If you do, choose two cards of different grades from your drop zone, and you may call them to (RC)."
      },
      {
        name: "Great Witch Doctor of Banquets, Negrolily",
        image: "assets/cards/great-witch-doctor-of-banquets-negrolily.webp",
        grade: "G (Guardian)",
        section: "Stride",
        effect: "(This card cannot be in your main deck)\n[G GUARDIAN] (Usable when both fighters' vanguards are grade 3 or greater, and the number of face up G guardians in your G zone is three or less)-Opponent Turn's Guard Step-[COST][Choose a card with \"Heal\" from your hand, and discard it], call this card to your (GC) from face down.\n[AUTO]: [COST][Counter Blast 1 & choose one of your rear-guards, and retire it], when this unit is placed on (GC), you may pay the cost. If you do, choose up to one normal unit with \"Ghostie\" in its card name from your drop zone, call it to an open (RC), and this unit gets [Shield]+10000 until end of that battle."
      },
      {
        name: "Diabolist of Tombs, Negromode",
        image: "assets/cards/diabolist-of-tombs-negromode.webp",
        grade: "G (Guardian)",
        section: "Stride",
        effect: "(This card cannot be in your main deck)\n[G GUARDIAN] (Usable when both fighters' vanguards are grade 3 or greater, and the number of face up G guardians in your G zone is three or less)-Opponent Turn's Guard Step-[COST][Choose a card with \"Heal\" from your hand, and discard it], call this card to your (GC) from face down.\n[AUTO][COST][Soul Blast 1]: When this unit is placed on (GC), if the number of cards in your drop zone is five or more, you may pay the cost. If you do, this unit gets [Shield]+5000 until end of that battle, then, if it is ten or more, this unit gets [Shield]+5000, then, if it is fifteen or more, this unit gets [Shield]+5000."
      },
      {
        name: "Eclipse Dragonhulk, Deep Corpse Dragon",
        image: "assets/cards/eclipse-dragonhulk-deep-corpse-dragon.webp",
        grade: "G (Guardian)",
        section: "Stride",
        effect: "(This card cannot be in your main deck)\n[G GUARDIAN] (Usable when both fighters' vanguards are grade 3 or greater, and the number of face up G guardians in your G zone is three or less)-Opponent Turn's Guard Step-[COST][Choose a card with \"Heal\" from your hand, and discard it], call this card to your (GC) from face down.\n[AUTO][COST][Put two cards from the top of your deck into your drop zone]: When this unit is placed on (GC), you may pay the cost. If you do, this unit gets [Shield]+5000 until end of that battle."
      },
      {
        name: "Vampire Princess of Night Fog, Nightrose (Crest)",
        image: "assets/cards/vampire-princess-of-night-fog-nightrose-crest.webp",
        grade: "Crest",
        section: "Stride",
        effect: "(This is a Crest — a support card tied to the G zone, not part of the 50-card main deck.)\n[CONT]: You can perform Stride, and cannot ride grade 3 or greater cards without \"Nightrose\" in their card names.\n[CONT]: The original [Power] of your grade 3 cards with \"Nightrose\" in their card names become 13000. (Including heart cards)\n[CONT]: During your turn, if you have a grade 3 or greater vanguard with \"Nightrose\" in its card name, all of your front row units get [Power]+5000 for each face up card in your G zone.\n[AUTO]: When three or more of your cards are discarded at the same time by your vanguard's ability, choose a card from among the discarded cards, and you may put it on the bottom of the deck."
      }
    ]
  },
  {
    id: "harri-standard-deck",
    name: "Harri Standard",
    clan: "Dark States",
    image: "assets/cards/masked-magician-harri-ss02.webp",
    cards: [
      {
        name: "Masked Magician, Harri",
        image: "assets/cards/masked-magician-harri-ss02.webp",
        grade: "G3",
        section: "Ride Line",
        effect: "[AUTO](VC)[Counter Blast 2]: When this unit attacks a vanguard, choose up to one card from your soul, call it to (RC), and that unit and this unit get [Power]+3000 until end of turn.\nMagia-[AUTO](VC): When your G unit Strides during your turn, [COST][Soul Blast 1], choose up to one card from your soul, call it to (RC), and it gets [Power]+5000 until end of turn. At the end of that turn, put that called unit into the soul."
      },
      {
        name: "Card Dealer, Jacqueline",
        image: "assets/cards/card-dealer-jacqueline.webp",
        grade: "G2",
        section: "Ride Line",
        effect: "[AUTO]: When this unit is rode upon by a grade 3 with \"Harri\" in its card name, [COST][Soul Blast 1], look at the top seven cards of your deck, choose up to two normal units without sentinel from among them, reveal them, choose one of the revealed cards, put it into hand, put the rest of the revealed cards into soul, and shuffle the deck.\n[AUTO]: When this unit is placed on (RC) from soul, this unit gets [Power]+5000 until end of turn."
      },
      {
        name: "Moonlight Melody Tamer, Betty",
        image: "assets/cards/moonlight-melody-tamer-betty.webp",
        grade: "G1",
        section: "Ride Line",
        effect: "[AUTO]: When this unit is placed by riding from \"Happiness Collector\", draw a card, and you get a \"Masked Magician, Harri\" crest."
      },
      {
        name: "Happiness Collector",
        image: "assets/cards/happiness-collector-ss02.webp",
        grade: "G0",
        section: "Ride Line",
        effect: "[AUTO]: When this unit is rode upon, if you went second, draw a card."
      },
      {
        name: "Dragon Masquerade, Harri",
        image: "assets/cards/dragon-masquerade-harri-ss02.webp",
        grade: "G (Stride/G unit)",
        section: "Stride",
        effect: "(This card cannot be in your main deck)\n[STRIDE]-Stride Step-[COST][Discard a grade 3 card with \"Harri\" in its card name from your hand], [STRIDE] this card on your (VC) from face down. (When you Stride, your original vanguard becomes a heart card, and this unit gets that card's power and card name. At the end of the turn, return this unit face up.)\nMagia-[AUTO](VC)[Soul Blast 1 & 2]: When this unit attacks a vanguard, [COST][Soul Blast 1], choose up to two cards with different card names from your soul, put two rear-guards into soul, choose up to two of your opponent's rear-guards, and put them into soul. At the end of that turn, put that called unit into the soul."
      },
      {
        name: "Jester Demonic Dragon, Lunatec Dragon",
        image: "assets/cards/jester-demonic-dragon-lunatec-dragon.webp",
        grade: "G (Stride/G unit)",
        section: "Stride",
        effect: "(This card cannot be in your main deck)\n[STRIDE]-Stride Step-[COST][Choose one or more cards with the sum of their grades being 3 or greater from your hand, and discard them], [STRIDE] this card on your (VC) from face down. (When you Stride, your original vanguard becomes a heart card, and this unit gets that card's power and card name. At the end of the turn, return this unit face up.)\nMagia-[ACT](VC)[Turn a card from G zone face up] 1/Turn: [COST][Soul Blast 1], look at the top five cards of your deck, choose up to one card from among them, put it into soul, and shuffle the deck. Choose up to one card from your soul, and call it to (RC). At the end of that turn, put that called unit into the soul."
      },
      {
        name: "Great Illusion Technique of the Other World, Fairfield",
        nameJp: "異界の大奇術 フェアフィールド",
        image: "assets/cards/great-illusion-technique-of-the-other-world-fairfield.webp",
        grade: "G (Stride/G unit)",
        section: "Stride",
        effect: "(Not yet officially released in English at time of writing - translated from the Japanese DZ-BT15 printing)\n(This card cannot be in your main deck)\n[STRIDE]-Stride Step-[COST][Choose one or more cards with the sum of their grades being 3 or greater from your hand, and discard them], [STRIDE] this card on your (VC) from face down. (When you Stride, your original vanguard becomes a heart card, and this unit gets that card's power and card name. At the end of the turn, return this unit face up.)\nMagia-[ACT](VC) 1/Turn: [COST][Choose up to two cards from your G zone with the same card name, and turn them face down], [Counter Blast] equal to your soul and each of those unit cards' combined cost, and call those cards to separate (RC). If your G zone has three or more face up cards, choose one of the units called with this effect, and it gets [Power]+10000. At the end of that turn, put the units called with this ability into your soul."
      },
      {
        name: "Sparkling Megatrick of the Crescent Moon",
        image: "assets/cards/sparkling-megatrick-of-the-crescent-moon.webp",
        grade: "G3",
        section: "Main Deck",
        effect: "This card can be played from drop, and play this if you have a \"Masked Magician, Harri\" crest. Bind this card, and perform one of the following.\n・Look at the top seven cards of your deck, choose up to one card from among them, put it into soul, shuffle the deck, and your vanguard gets [Power]+5000 until end of turn.\n・Choose a card from your soul, call it to (RC), and it gets [Power]+5000 until end of turn.\n[AUTO]: When this card is discarded from hand while paying the cost for Stride, choose one of your vanguards or hearts, and until end of turn, reduce the next [Soul Blast] cost you pay for that card's abilities by 1."
      },
      {
        name: "Showered Applause Dragon",
        nameJp: "シャワードアプローズ・ドラゴン",
        image: "assets/cards/showered-applause-dragon.webp",
        grade: "G3",
        section: "Main Deck",
        effect: "[CONT]: If your vanguard's clan is only Pale Moon, this card is only Pale Moon.\n[CONT]: When this unit is placed on (RC), if your vanguard's clan is only Pale Moon, choose a card from your drop zone, and put it into soul.\n[AUTO][Soul Blast 1] 1/Turn: During your turn, if this unit was placed on (RC) from soul this turn, this unit gets [Power]+5000. If your opponent's vanguard is grade 3 or greater, it gets [Power]+10000 instead of +5000."
      },
      {
        name: "Jazzy Juggler",
        nameJp: "ジャジィー・ジャグラー",
        image: "assets/cards/jazzy-juggler.webp",
        grade: "G3",
        section: "Main Deck",
        effect: "[AUTO]: When this card is discarded from hand during your ride phase, if you have a \"Masked Magician, Harri\" crest, you may put this card into soul.\n[CONT]: If you have a \"Masked Magician, Harri\" crest, this card gets all of the following.\n・[AUTO](Soul): When your vanguard is attacked, this turn, if a card with the same card name as this card has not been called to (RC), you may call this card to (RC).\n・[CONT](RC): This unit gets [Power]+10000."
      },
      {
        name: "Upstream Dragon",
        image: "assets/cards/upstream-dragon-ss03.webp",
        grade: "G2",
        section: "Main Deck",
        effect: "[AUTO](RC)(GB1) (Active if you have one or more face up G units in total on your (VC) or G zone): When this unit attacks a vanguard, this unit gets [Power]+5000 until end of that battle. At the end of that battle, [COST][put this unit on the bottom of the deck], search your deck for up to one grade 1 card, call it to a back row (RC), and shuffle your deck."
      },
      {
        name: "Protection: Twincast",
        image: "assets/cards/protection-twincast.webp",
        grade: "G2",
        section: "Main Deck",
        effect: "(Regalis Piece) (You may only have one Regalis Piece in your deck, and use it a total of once in a fight)\nChoose one of your units being attacked, and it gets [Power]+10000 until end of that battle.\n[CONT]: This card's [AUTO] ability can be resolved even if you have resolved a Regalis Piece ability this fight.\n[AUTO][Drop]: When your unit is attacked, [COST][remove this card from drop], choose one of your units being attacked, and it gets [Power]+5000 until end of that battle for each grade of that unit."
      },
      {
        name: "Spike Wildmaster, Farnchit",
        image: "assets/cards/spike-wildmaster-farnchit.webp",
        grade: "G2",
        section: "Main Deck",
        effect: "[AUTO]: When this unit is placed on (RC), if you have a \"Masked Magician, Harri\" crest, [COST][Counter Blast 1] or put a card from hand into soul, and draw a card.\n[CONT](RC): If you have a grade 3 or greater vanguard with \"Harri\" in its card name, this unit gets \"Boost\".\nMagia-[AUTO](RC): At the end of the battle this unit attacked, if you have a grade 3 or greater vanguard with \"Harri\" in its card name, and you did not call a unit from your soul this battle phase, [COST][Counter Blast 3 & put this unit into soul], choose up to one card with a different card name from this card from your soul, and call it to (RC). At the end of that turn, put that called unit into the soul."
      },
      {
        name: "Steam Performer, Tougue",
        image: "assets/cards/steam-performer-tougue.webp",
        grade: "G2",
        section: "Main Deck",
        effect: "[AUTO]: When this card is put into the soul by your card's ability, if you have a vanguard with only Pale Moon for its clan, [COST][bind this card], search your deck or drop zone for up to one grade 3, and put it into the soul. If you searched the deck, shuffle the deck."
      },
      {
        name: "Dream Sky Mutual Love, Naama & Samael",
        image: "assets/cards/dream-sky-mutual-love-naama-samael.webp",
        grade: "G2",
        section: "Main Deck",
        effect: "[AUTO]: When this unit is placed on (RC) other than during the battle phase, perform one of the following.\n・[COST][Energy Charge 1], choose a card from your damage zone, put it into hand, and put the top card of your deck into the damage zone face down.\n・[COST][Energy Charge 1], look at the top five cards of your deck, choose up to one grade 3 card without Regalis Piece from among them, reveal it and put it into hand, and shuffle the deck.\n[AUTO](VC): When this unit attacks, if your opponent's vanguard is grade 3 or greater, this unit gets [Power]+5000 until end of that battle. If you have a vanguard with only one clan, it gets [Power]+5000 until end of that battle if your opponent's vanguard is grade 2 or greater instead of grade 3 or greater."
      },
      {
        name: "Opener of Heart, Philya",
        image: "assets/cards/opener-of-heart-philya.webp",
        grade: "G1",
        section: "Main Deck",
        effect: "[AUTO](RC): When this unit boosts, if your opponent has one or less rear-guards, or you played an order this turn, this unit gets [Power]+5000 until end of that battle, and at the end of that battle, [COST][put this unit into soul], and draw a card."
      },
      {
        name: "Illusory Lantern Demonic Lady, Forcalor",
        nameJp: "幻燈魔嬢 フォルカロル",
        image: "assets/cards/illusory-lantern-demonic-lady-forcalor.webp",
        grade: "G1",
        section: "Main Deck",
        effect: "[AUTO]: When this unit is placed on (RC) from hand, [COST][Energy Charge 1].\n[AUTO][Energy Blast 3] 1/Turn: When this unit's boosted battle ends, if you paid the cost for your card's abilities totaling [Energy Blast]3 or more at the same time this turn, you may pay the cost. If you do, [COST][retire this unit], and draw a card."
      },
      {
        name: "Cutie Paratrooper",
        image: "assets/cards/cutie-paratrooper.webp",
        grade: "G1",
        section: "Main Deck",
        effect: "Magia-[AUTO]: When this unit is placed on (RC) other than during the battle phase, if you have a grade 3 or greater vanguard with \"Harri\" in its card name, [COST][put a rear-guard with a different card name from this unit into soul], choose a card with a different card name from the card put for this cost from your soul, and you may call it to (RC). At the end of that turn, put that called unit into the soul."
      },
      {
        name: "Masquerade Bunny",
        image: "assets/cards/masquerade-bunny.webp",
        grade: "G1",
        section: "Main Deck",
        effect: "[CONT](Hand): While you are paying the cost for Stride, this card may be discarded as a grade 3.\n[ACT](Hand): If you have a \"Masked Magician, Harri\" crest, [COST][discard this card], search your deck or drop zone for up to one grade 3 card with \"Harri\" in its card name, reveal it and put it into hand, and if you searched the deck, shuffle the deck."
      },
      {
        name: "Darkside Mirror Master",
        nameJp: "ダークサイド・ミラーマスター",
        image: "assets/cards/darkside-mirror-master.webp",
        grade: "G1",
        section: "Main Deck",
        effect: "[CONT]: Sentinel (You may only have up to four cards with \"[CONT]: Sentinel\" in a deck.)\n[AUTO]: When this unit is put on (GC), choose one of your units, and it cannot be hit until end of that battle. If your hand has two or more cards, choose a card from your hand, and discard it."
      },
      {
        name: "Stem Deviate Dragon",
        image: "assets/cards/stem-deviate-dragon.webp",
        grade: "G0",
        section: "Main Deck",
        effect: "(This is a trigger unit. Front row: 10000, Back row: 5000.)\n[AUTO](RC): At the end of the battle this unit boosted, [COST][put this unit into soul], choose one of your units, and it gets [Power]+2000 until end of turn."
      },
      {
        name: "Terrifying Wicked Dragon King, Vamfrieze",
        image: "assets/cards/terrifying-wicked-dragon-king-vamfrieze.webp",
        grade: "G0",
        section: "Main Deck",
        effect: "(This is an OVER trigger. Front row: +10000/Critical+1, Back row: +5000/Critical+1.)\nAdditional Effect - You get \"During your turn, all of your vanguards get [Power]+10000/[Critical]+1\" until end of this fight!"
      },
      {
        name: "Swanky Enthraller",
        image: "assets/cards/swanky-enthraller.webp",
        grade: "G0",
        section: "Main Deck",
        effect: "(This is a trigger unit. Front row: 10000, Back row: 5000.)"
      },
      {
        name: "Intrepid Spinner",
        image: "assets/cards/intrepid-spinner.webp",
        grade: "G0",
        section: "Main Deck",
        effect: "(This is a trigger unit. Front row: 10000, Back row: 5000.)"
      },
      {
        name: "Gambling Juggler",
        image: "assets/cards/gambling-juggler.webp",
        grade: "G0",
        section: "Main Deck",
        effect: "(You may only have up to four [Heal] triggers in a deck.)"
      }
    ]
  },
  {
    id: "altmile-deck",
    name: "Altmile",
    clan: "Keter Sanctuary",
    image: "assets/cards/blue-sky-knight-altmile.webp",
    cards: [
      {
        name: "Blue Sky Knight, Altmile",
        nameJp: "青天の騎士 アルトマイル",
        image: "assets/cards/blue-sky-knight-altmile.webp",
        grade: "G3",
        section: "Ride Line",
        effect: "(Not yet officially released in English at time of writing - unofficial translation of the Japanese DZ-SS20 printing)\n[CONT](VC)(GB2): During your turn, all of your front row units get [Power]+5000.\n[AUTO](VC): When your G unit Strides during your turn, [COST][Counter Blast 1], choose up to two cards from your hand, and call them to (RC). Choose up to two of your units, and they get [Power]+5000 until end of turn."
      },
      {
        name: "Absolute Blade Knight, Livarot",
        nameJp: "絶剣の騎士 リヴァーロ",
        image: "assets/cards/absolute-blade-knight-livarot.webp",
        grade: "G2",
        section: "Ride Line",
        effect: "(Not yet officially released in English at time of writing - unofficial translation of the Japanese DZ-SS20 printing. The \"different card name\" wording follows the Japanese card and differs from the proxy image)\n[AUTO]: When this unit is rode upon by a grade 3 with \"Altmile\" in its card name, [COST][Soul Blast 1], search your deck for up to one grade 2 card with only Royal Paladin for its clan, reveal it and put it into hand, and shuffle your deck.\n[AUTO](RC): When this unit attacks, if you have a grade 3 or greater vanguard with \"Altmile\" in its card name, and you did not call a unit by the ability of your rear-guard this battle phase, and either you did not Stride this turn or there are two or more face up cards in your G zone, [COST][Counter Blast 1], search your deck for up to one grade 2 card with only Royal Paladin for its clan and a different card name from this unit, call it to (RC), and shuffle your deck.\n[AUTO](Soul/Drop): When your G unit Strides, [COST][put this card on the bottom of your deck], choose one of your hearts with \"Altmile\" in its card name, and until end of turn, reduce the next [Counter Blast] cost you pay for that card's abilities by 1.\n[CONT](RC): If there are two or more face up cards in your G zone, this unit gets [Power]+5000. (Active on your opponent's turn too)"
      },
      {
        name: "Lunar Crescent Knight, Felax",
        nameJp: "繊月の騎士 フェレックス",
        image: "assets/cards/lunar-crescent-knight-felax.webp",
        grade: "G1",
        section: "Ride Line",
        effect: "(Not yet officially released in English at time of writing - unofficial translation of the Japanese DZ-SS20 printing)\n[AUTO]: When this unit is placed by riding from \"Shining Knight, Millius\", draw a card, and you get a \"Blue Sky Knight, Altmile\" crest."
      },
      {
        name: "Shining Knight, Millius",
        nameJp: "閃きの騎士 ミーリウス",
        image: "assets/cards/shining-knight-millius.webp",
        grade: "G0",
        section: "Ride Line",
        effect: "(Not yet officially released in English at time of writing - unofficial translation of the Japanese DZ-SS20 printing)\n[AUTO]: When this unit is rode upon, if you went second, draw a card."
      },
      {
        name: "Aerial Divine Knight, Altmile",
        nameJp: "飛天の聖騎士 アルトマイル",
        image: "assets/cards/aerial-divine-knight-altmile-ss20.webp",
        grade: "G (Stride/G unit)",
        section: "Stride",
        effect: "(Not yet officially released in English at time of writing - unofficial translation of the Japanese DZ-SS20 printing. \"During your turn\" follows the Japanese card and is missing from the proxy image)\n(This card cannot be in your main deck)\n[STRIDE]-Stride Step-[COST][Discard a grade 3 card with \"Altmile\" in its card name from your hand], [STRIDE] this card on your (VC) from face down. (When you Stride, your original vanguard becomes a heart card, and this unit gets that card's power and card name. At the end of the turn, return this unit face up.)\n[CONT](VC)(GB2): During your turn, if you have two or more grade 2 rear-guards, all of your front row units get [Power]+5000.\n[AUTO](VC)(GB2): When this unit attacks, [COST][Counter Blast 1], search your deck for up to two grade 2 cards with different names from each other, call them to (RC), and shuffle your deck."
      },
      {
        name: "Shrouded Divine Knight, Gablade",
        nameJp: "朧の聖騎士 ガブレード",
        image: "assets/cards/shrouded-divine-knight-gablade-ss20.webp",
        grade: "G (Stride/G unit)",
        section: "Stride",
        effect: "(Not yet officially released in English at time of writing - unofficial translation of the Japanese DZ-SS20 printing)\n(This card cannot be in your main deck)\n[STRIDE]-Stride Step-[COST][Choose one or more cards with the sum of their grades being 3 or greater from your hand, and discard them], [STRIDE] this card on your (VC) from face down. (When you Stride, your original vanguard becomes a heart card, and this unit gets that card's power and card name. At the end of the turn, return this unit face up.)\n[AUTO](VC): When this unit attacks, [COST][Counter Blast 1 & turn a card from your G zone face up], search your deck for up to one grade 2 or greater card with only Royal Paladin for its clan, call it to (RC), it gets [Power]+5000 until end of turn, and shuffle your deck."
      },
      {
        name: "Blue Sky Knight, Altmile",
        nameJp: "青天の騎士 アルトマイル",
        image: "assets/cards/blue-sky-knight-altmile-crest.webp",
        grade: "Crest",
        section: "Stride",
        effect: "(Not yet officially released in English at time of writing - unofficial translation of the Japanese DZ-SS20 printing)\n(This is a Crest — a support card tied to the G zone, not part of the 50-card main deck.)\n[CONT]: You can perform Stride, and cannot ride grade 3 or greater cards without \"Altmile\" in their card names.\n[CONT]: The original [Power] of your grade 3 cards with \"Altmile\" in their card names become 13000. (Including heart cards)\n[CONT]: During your turn, if you have a grade 3 or greater vanguard with \"Altmile\" in its card name, all of your front row units get [Power]+5000 for each face up card in your G zone.\n[AUTO] 1/Turn: When you call a rear-guard to a circle with a unit on it by the ability of your card with \"Altmile\" in its card name, if the unit retired from that circle is grade 2, choose one of those retired cards, and put it into hand. (Add only one to your hand if two or more were put into drop at the same time by that call)"
      },
      {
        name: "Knight of Greatspear",
        nameJp: "ナイト・オブ・グレートスピア",
        image: "assets/cards/knight-of-greatspear.webp",
        grade: "G3",
        section: "Main Deck",
        effect: "(Not yet officially released in English at time of writing - unofficial translation of the Japanese DZ-SS20 printing)\n[CONT](Deck/Drop): If you have a \"Blue Sky Knight, Altmile\" crest, this card is regarded as a grade 2.\n[AUTO]: When this unit is placed on (RC), [COST][Energy Blast 3], search your deck for up to one card with the same name as this unit, reveal it and put it into hand, and shuffle your deck.\n[AUTO](RC)(GB1): When this unit attacks, this unit gets [Power]+5000 until end of that battle.\n[AUTO]: When this card is discarded from hand for the cost of Stride, draw a card."
      },
      {
        name: "The Nebula Knight's Path to Reach for the Stars",
        image: "assets/cards/nebula-knights-path-to-reach-for-the-stars.jpg",
        grade: "G3",
        section: "Main Deck",
        effect: "(This is a Normal Order card — play it from hand instead of calling it as a unit.)\nThis card can be played from drop!\nBind this card, and perform one of the following.\n・Look at the top seven cards of your deck, choose up to one unit card with grade less than or equal to your vanguard from among them, call it to (RC), and shuffle the deck.\n・If you have a vanguard with \"Nebula Knight\" in its card name, [COST][Counter Blast 1], look at the top three cards of your deck, choose a card from among them, put it into hand, choose a card from among them, put it on top of the deck, and discard the remaining. If your opponent's vanguard is grade 3 or greater, choose two of your rear-guards, and they get [Power]+5000 until end of turn."
      },
      {
        name: "Knight of Twin Swords",
        nameJp: "ナイト・オブ・ツインソード",
        image: "assets/cards/knight-of-twin-swords.webp",
        grade: "G2",
        section: "Main Deck",
        effect: "(Not yet officially released in English at time of writing - unofficial translation of the Japanese DZ-SS20 printing. \"This battle phase\" and \"different card name\" follow the Japanese card and differ from the proxy image)\n[AUTO]: When this unit is placed on (RC), if you have a \"Blue Sky Knight, Altmile\" crest, [COST][Counter Blast 1 or Soul Blast 2], and draw a card.\n[AUTO](RC): When this unit attacks, if you have a grade 3 or greater vanguard with \"Altmile\" in its card name, and you did not call a unit by the ability of your rear-guard this battle phase, and either you did not Stride this turn or there are two or more face up cards in your G zone, [COST][Counter Blast 1], search your deck for up to one grade 2 card with only Royal Paladin for its clan and a different card name from this unit, call it to (RC), and shuffle your deck.\n[CONT](RC)(GC): If you have a \"Blue Sky Knight, Altmile\" crest, this unit gets [Shield]+5000. Then, if there are two or more face up cards in your G zone, it also gets [Power]+5000. (Active on your opponent's turn too)"
      },
      {
        name: "Soaring Knight, Whitfred",
        nameJp: "雄飛の騎士 ウィフトレッド",
        image: "assets/cards/soaring-knight-whitfred.webp",
        grade: "G2",
        section: "Main Deck",
        effect: "(Not yet officially released in English at time of writing - unofficial translation of the Japanese DZ-SS20 printing)\n[CONT]: If you have a vanguard with only Royal Paladin for its clan, this card is only Royal Paladin.\n[AUTO](RC): When this unit attacks, if you have a grade 3 or greater vanguard with \"Altmile\" in its card name, this unit gets [Power]+5000 until end of that battle. If this unit was placed by your card's ability this turn, [Power]+10000 instead of +5000.\n[AUTO](Drop): When your vanguard is attacked, if you have a \"Blue Sky Knight, Altmile\" crest, [COST][put this card on the bottom of your deck], and that vanguard gets [Power]+10000 until end of that battle. You cannot put cards with the same name as this card from drop on the bottom of your deck until end of turn."
      },
      {
        name: "Knight of Starry Skies, Zero",
        image: "assets/cards/knight-of-starry-skies-zero.webp",
        grade: "G2",
        section: "Main Deck",
        effect: "[CONT]: This card is regarded as \"Knight of Silence, Gallatin\".\n[AUTO]: If you have a vanguard with only Royal Paladin for its clan, this cost can be paid with \"[Energy Blast 3]\". When this unit is placed on (RC), if you do not have another rear-guard with the same card name as this unit, [COST][Counter Blast 1], and draw a card.\n[AUTO](RC): When this unit attacks a grade 3 or greater unit, this unit gets [Power]+5000 until end of that battle. If you have four or more units, it gets [Power]+10000 instead of +5000.\n[AUTO](RC) 1/Turn: When this unit attacks, if you have a vanguard with only Royal Paladin for its clan, you persona rode this turn, and this unit [Stand] by your vanguard's ability this turn, [COST][Counter Blast 1], and your opponent cannot activate their card's [AUTO] abilities until end of that battle."
      },
      {
        name: "Laurel Knight, Sicilus",
        nameJp: "月桂の騎士 シシルス",
        image: "assets/cards/laurel-knight-sicilus.webp",
        grade: "G1",
        section: "Main Deck",
        effect: "(Not yet officially released in English at time of writing - unofficial translation of the Japanese DZ-SS20 printing)\n[CONT](Hand): While you are paying the cost for Stride, this card may be discarded as a grade 3.\n[ACT](Hand): If you have a \"Blue Sky Knight, Altmile\" crest, [COST][discard this card], search your deck or drop zone for up to one grade 3 card with \"Altmile\" in its card name, reveal it and put it into hand, and if you searched your deck, shuffle your deck."
      },
      {
        name: "Knight of Reform, Pir",
        nameJp: "変革の騎士 ピール",
        image: "assets/cards/knight-of-reform-pir.webp",
        grade: "G1",
        section: "Main Deck",
        effect: "(Not yet officially released in English at time of writing - unofficial translation of the Japanese DZ-SS20 printing)\n[ACT](RC) 1/Turn: If you have a \"Blue Sky Knight, Altmile\" crest, [COST][reveal a grade 2 card from your hand and put it on the bottom of your deck, or put a grade 2 card from your drop zone on the bottom of your deck], and this unit gets [Power]+2000 until end of turn. If you put a card from your hand for this cost, draw a card."
      },
      {
        name: "Laceration Dragon",
        nameJp: "ラストレイション・ドラゴン",
        image: "assets/cards/laceration-dragon.webp",
        grade: "G1",
        section: "Main Deck",
        effect: "(Not yet officially released in English at time of writing - unofficial translation of the Japanese DZ-SS20 printing)\n[CONT]: If you have a \"Blue Sky Knight, Altmile\" crest, this card gets all of the following.\n・[AUTO](RC): When this unit boosts, [COST][put a grade 2 card from your drop zone on the bottom of your deck], and this unit gets [Power]+5000 until end of that battle.\n・[AUTO]: When this unit is put on (GC), [COST][put up to two grade 2 cards with different names from your drop zone on the bottom of your deck in any order], and this unit gets [Shield]+5000 until end of that battle for each card put on the bottom of the deck for this cost."
      }
    ]
  }
];
