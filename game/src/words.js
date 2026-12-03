// Wordgraft's word data: every affix with the real words it builds, written by hand.
// A graft is legal only when the joined word appears in WORDS, which is built from
// exactly these pairs plus the seed words below. Nothing here is copied from another
// game: each pair is a plain English word-formation the author wrote out.
//
// Shape: AFFIXES is a list of { affix, side, pairs }, where side 'pre' means the affix
// goes in front (RE- + PLAY = REPLAY) and 'suf' means it goes behind (PLAY + -ER).
// Second-level pairs (a derived word as the base, e.g. HOPEFUL + -LY = HOPEFULLY) let
// the tree keep growing past the first graft, so tall trees are possible. Compound
// tails (-HOUSE, -FALL, -LIGHT ...) are affixes too: a whole word grafted on as a
// tail, same rule, bigger jump. Every seed word below has at least two first-level
// grafts, so no game opens in a dead end.

export const SEEDS = [
  'PLAY', 'CARE', 'KIND', 'HOPE', 'SUN', 'WORK', 'READ', 'SING', 'DANCE', 'HAPPY',
  'QUICK', 'FAST', 'DARK', 'MOVE', 'ACT', 'TEACH', 'FARM', 'LOVE', 'LIKE', 'JUMP',
  'WALK', 'TALK', 'COOK', 'PAINT', 'DREAM', 'BUILD', 'GROW', 'FLOW', 'SHINE', 'SMILE',
  'CLOUD', 'RAIN', 'WIND', 'SNOW', 'STAR', 'MOON', 'LIGHT', 'SOUND', 'WATER', 'FIRE',
  'STONE', 'WOOD', 'BOOK', 'GAME', 'WORD', 'SONG', 'KING', 'FRIEND', 'HEART', 'MIND',
  'TIME', 'DAY', 'NIGHT', 'YEAR', 'HAND', 'EYE', 'FOOT', 'HEAD', 'HAIR', 'TREE',
  'LEAF', 'FLOWER', 'BIRD', 'FISH', 'DOG', 'CAT', 'HORSE', 'APPLE', 'BREAD', 'MILK',
  'RICE', 'CAKE', 'SHOP', 'ROAD', 'TOWN', 'SCHOOL', 'HOUSE', 'DOOR', 'TABLE', 'CHAIR',
  'BED', 'CLOCK', 'PHONE', 'MUSIC', 'STORY', 'WORLD', 'PLACE', 'POWER', 'PEACE', 'GRACE',
  'TRUST', 'FAITH', 'LUCK', 'JOY', 'CALM', 'BRAVE', 'TRUE', 'FREE', 'SAFE', 'WARM',
  'COLD', 'BRIGHT', 'SOFT', 'HARD', 'DEEP', 'HIGH', 'LOW', 'SLOW', 'NEW', 'OLD',
  'BIG', 'SMALL', 'LONG', 'SHORT', 'TALL', 'RICH', 'WILD', 'QUIET', 'PROUD', 'GLAD',
  'SAD', 'NEAR', 'CLEAR', 'THICK', 'FRESH', 'WEAK', 'LAZY', 'ILL', 'SLEEP', 'EASY',
  'HEAVY', 'BUSY', 'ANGRY', 'ART', 'PIANO', 'GUITAR', 'SCIENCE', 'JOURNAL',
  'BORE', 'WISE',
];

export const AFFIXES = [
  { affix: 'RE-', side: 'pre', pairs: [
    ['PLAY', 'REPLAY'], ['DO', 'REDO'], ['READ', 'REREAD'], ['WRITE', 'REWRITE'],
    ['MAKE', 'REMAKE'], ['BUILD', 'REBUILD'], ['NEW', 'RENEW'], ['TURN', 'RETURN'],
    ['USE', 'REUSE'], ['START', 'RESTART'], ['THINK', 'RETHINK'], ['VIEW', 'REVIEW'],
    ['CALL', 'RECALL'], ['FORM', 'REFORM'], ['COUNT', 'RECOUNT'], ['LIVE', 'RELIVE'],
    ['FRESH', 'REFRESH'], ['CHARGE', 'RECHARGE'], ['ACT', 'REACT'], ['APPEAR', 'REAPPEAR'],
    ['COVER', 'RECOVER'], ['TELL', 'RETELL'], ['PAY', 'REPAY'], ['PRINT', 'REPRINT'],
    ['SEAL', 'RESEAL'], ['FILL', 'REFILL'], ['HEAT', 'REHEAT'], ['JOIN', 'REJOIN'],
    ['LOAD', 'RELOAD'], ['OPEN', 'REOPEN'],
  ] },
  { affix: 'UN-', side: 'pre', pairs: [
    ['HAPPY', 'UNHAPPY'], ['LUCKY', 'UNLUCKY'], ['KIND', 'UNKIND'], ['FAIR', 'UNFAIR'],
    ['DONE', 'UNDONE'], ['TIE', 'UNTIE'], ['LOCK', 'UNLOCK'], ['PACK', 'UNPACK'],
    ['COVER', 'UNCOVER'], ['FOLD', 'UNFOLD'], ['SAFE', 'UNSAFE'], ['SURE', 'UNSURE'],
    ['KNOWN', 'UNKNOWN'], ['SEEN', 'UNSEEN'], ['PAID', 'UNPAID'], ['TRUE', 'UNTRUE'],
    ['ABLE', 'UNABLE'], ['WIND', 'UNWIND'], ['WRAP', 'UNWRAP'], ['PLUG', 'UNPLUG'],
    ['DRESS', 'UNDRESS'], ['HOOK', 'UNHOOK'], ['ZIP', 'UNZIP'], ['BUTTON', 'UNBUTTON'],
    ['DO', 'UNDO'],
  ] },
  { affix: 'PRE-', side: 'pre', pairs: [
    ['VIEW', 'PREVIEW'], ['PAY', 'PREPAY'], ['HEAT', 'PREHEAT'], ['SET', 'PRESET'],
    ['SCHOOL', 'PRESCHOOL'], ['GAME', 'PREGAME'], ['ORDER', 'PREORDER'], ['PLAN', 'PREPLAN'],
    ['COOK', 'PRECOOK'], ['TEXT', 'PRETEXT'], ['DATE', 'PREDATE'], ['TEST', 'PRETEST'],
    ['WARM', 'PREWARM'], ['WASH', 'PREWASH'], ['RECORD', 'PRERECORD'],
  ] },
  { affix: 'DIS-', side: 'pre', pairs: [
    ['LIKE', 'DISLIKE'], ['AGREE', 'DISAGREE'], ['APPEAR', 'DISAPPEAR'], ['TRUST', 'DISTRUST'],
    ['HONEST', 'DISHONEST'], ['ORDER', 'DISORDER'], ['ARM', 'DISARM'], ['CONNECT', 'DISCONNECT'],
    ['COVER', 'DISCOVER'], ['PLAY', 'DISPLAY'], ['COUNT', 'DISCOUNT'], ['PROVE', 'DISPROVE'],
    ['MOUNT', 'DISMOUNT'], ['PLEASE', 'DISPLEASE'], ['GRACE', 'DISGRACE'],
  ] },
  { affix: 'OVER-', side: 'pre', pairs: [
    ['COOK', 'OVERCOOK'], ['SLEEP', 'OVERSLEEP'], ['TAKE', 'OVERTAKE'], ['LOOK', 'OVERLOOK'],
    ['HEAR', 'OVERHEAR'], ['DO', 'OVERDO'], ['WORK', 'OVERWORK'], ['LOAD', 'OVERLOAD'],
    ['FLOW', 'OVERFLOW'], ['CAST', 'OVERCAST'], ['COME', 'OVERCOME'], ['DRIVE', 'OVERDRIVE'],
    ['EAT', 'OVEREAT'], ['STAY', 'OVERSTAY'], ['PRICED', 'OVERPRICED'],
  ] },
  { affix: 'MIS-', side: 'pre', pairs: [
    ['TAKE', 'MISTAKE'], ['READ', 'MISREAD'], ['LEAD', 'MISLEAD'], ['PLACE', 'MISPLACE'],
    ['SPELL', 'MISSPELL'], ['COUNT', 'MISCOUNT'], ['USE', 'MISUSE'], ['PRINT', 'MISPRINT'],
    ['TRUST', 'MISTRUST'], ['FIRE', 'MISFIRE'], ['STEP', 'MISSTEP'], ['JUDGE', 'MISJUDGE'],
  ] },
  { affix: '-ER', side: 'suf', pairs: [
    ['PLAY', 'PLAYER'], ['TEACH', 'TEACHER'], ['SING', 'SINGER'], ['WORK', 'WORKER'],
    ['READ', 'READER'], ['WRITE', 'WRITER'], ['BUILD', 'BUILDER'], ['FARM', 'FARMER'],
    ['BAKE', 'BAKER'], ['DANCE', 'DANCER'], ['DRIVE', 'DRIVER'], ['LEAD', 'LEADER'],
    ['DREAM', 'DREAMER'], ['PAINT', 'PAINTER'], ['CLEAN', 'CLEANER'], ['SPEAK', 'SPEAKER'],
    ['RUN', 'RUNNER'], ['SWIM', 'SWIMMER'], ['WIN', 'WINNER'], ['FIGHT', 'FIGHTER'],
    ['GARDEN', 'GARDENER'], ['FISH', 'FISHER'], ['HUNT', 'HUNTER'], ['SELL', 'SELLER'],
    ['BUY', 'BUYER'], ['LONG', 'LONGER'], ['GROW', 'GROWER'], ['COLD', 'COLDER'],
    ['HIGH', 'HIGHER'], ['BIG', 'BIGGER'],
  ] },
  { affix: '-ING', side: 'suf', pairs: [
    ['PLAY', 'PLAYING'], ['SING', 'SINGING'], ['READ', 'READING'], ['SWIM', 'SWIMMING'],
    ['RUN', 'RUNNING'], ['DANCE', 'DANCING'], ['JUMP', 'JUMPING'], ['COOK', 'COOKING'],
    ['WALK', 'WALKING'], ['TALK', 'TALKING'], ['LOOK', 'LOOKING'], ['WORK', 'WORKING'],
    ['BUILD', 'BUILDING'], ['PAINT', 'PAINTING'], ['DREAM', 'DREAMING'], ['LEARN', 'LEARNING'],
    ['GROW', 'GROWING'], ['FLOW', 'FLOWING'], ['SHINE', 'SHINING'], ['SMILE', 'SMILING'],
    ['SLEEP', 'SLEEPING'], ['EAT', 'EATING'], ['DRINK', 'DRINKING'], ['WRITE', 'WRITING'],
    ['FISH', 'FISHING'], ['FARM', 'FARMING'], ['SHOP', 'SHOPPING'],
    // Second level: re- words that take -ING again.
    ['REDO', 'REDOING'], ['REPLAY', 'REPLAYING'], ['REREAD', 'REREADING'],
    ['REWRITE', 'REWRITING'], ['REBUILD', 'REBUILDING'], ['RESTART', 'RESTARTING'],
  ] },
  { affix: '-ED', side: 'suf', pairs: [
    ['PLAY', 'PLAYED'], ['WALK', 'WALKED'], ['TALK', 'TALKED'], ['JUMP', 'JUMPED'],
    ['LOOK', 'LOOKED'], ['COOK', 'COOKED'], ['WORK', 'WORKED'], ['PAINT', 'PAINTED'],
    ['DANCE', 'DANCED'], ['LIKE', 'LIKED'], ['LOVE', 'LOVED'], ['LIVE', 'LIVED'],
    ['MOVE', 'MOVED'], ['CLOSE', 'CLOSED'], ['HELP', 'HELPED'], ['ASK', 'ASKED'],
    ['WANT', 'WANTED'], ['CALL', 'CALLED'], ['TURN', 'TURNED'], ['START', 'STARTED'],
  ] },
  { affix: '-LY', side: 'suf', pairs: [
    ['QUICK', 'QUICKLY'], ['SLOW', 'SLOWLY'], ['SOFT', 'SOFTLY'], ['KIND', 'KINDLY'],
    ['SAD', 'SADLY'], ['GLAD', 'GLADLY'], ['BAD', 'BADLY'], ['TRUE', 'TRULY'],
    ['FREE', 'FREELY'], ['NEAR', 'NEARLY'], ['CLEAR', 'CLEARLY'], ['BRIGHT', 'BRIGHTLY'],
    ['QUIET', 'QUIETLY'], ['RAPID', 'RAPIDLY'], ['SAFE', 'SAFELY'], ['PROUD', 'PROUDLY'],
    ['BRAVE', 'BRAVELY'], ['WARM', 'WARMLY'], ['DEEP', 'DEEPLY'], ['FAIR', 'FAIRLY'],
    ['HAPPY', 'HAPPILY'], ['LUCKY', 'LUCKILY'], ['EASY', 'EASILY'], ['HEAVY', 'HEAVILY'],
    ['BUSY', 'BUSILY'], ['ANGRY', 'ANGRILY'], ['TIME', 'TIMELY'], ['YEAR', 'YEARLY'],
    ['LIGHT', 'LIGHTLY'], ['SOUND', 'SOUNDLY'], ['CALM', 'CALMLY'], ['HARD', 'HARDLY'],
    ['LOW', 'LOWLY'], ['RICH', 'RICHLY'], ['WILD', 'WILDLY'], ['THICK', 'THICKLY'],
    ['FRESH', 'FRESHLY'], ['WEAK', 'WEAKLY'], ['LAZY', 'LAZILY'], ['WISE', 'WISELY'],
    ['NEW', 'NEWLY'], ['FRIEND', 'FRIENDLY'], ['WORLD', 'WORLDLY'],
    // Second level: -FUL and -LESS words that take -LY.
    ['HOPEFUL', 'HOPEFULLY'], ['PLAYFUL', 'PLAYFULLY'], ['CAREFUL', 'CAREFULLY'],
    ['POWERFUL', 'POWERFULLY'], ['BEAUTIFUL', 'BEAUTIFULLY'], ['FEARLESS', 'FEARLESSLY'],
    ['PAINLESS', 'PAINLESSLY'], ['GRACEFUL', 'GRACEFULLY'], ['PEACEFUL', 'PEACEFULLY'],
    ['THANKFUL', 'THANKFULLY'], ['WONDERFUL', 'WONDERFULLY'], ['JOYFUL', 'JOYFULLY'],
    ['RESTFUL', 'RESTFULLY'], ['SKILLFUL', 'SKILLFULLY'], ['HELPFUL', 'HELPFULLY'],
    ['ENDLESS', 'ENDLESSLY'], ['HELPLESS', 'HELPLESSLY'],
  ] },
  { affix: '-FUL', side: 'suf', pairs: [
    ['CARE', 'CAREFUL'], ['HOPE', 'HOPEFUL'], ['PLAY', 'PLAYFUL'], ['PEACE', 'PEACEFUL'],
    ['GRACE', 'GRACEFUL'], ['THANK', 'THANKFUL'], ['COLOR', 'COLORFUL'], ['POWER', 'POWERFUL'],
    ['WONDER', 'WONDERFUL'], ['HELP', 'HELPFUL'], ['PAIN', 'PAINFUL'], ['USE', 'USEFUL'],
    ['FEAR', 'FEARFUL'], ['JOY', 'JOYFUL'], ['BEAUTY', 'BEAUTIFUL'], ['SUCCESS', 'SUCCESSFUL'],
    ['REST', 'RESTFUL'], ['SKILL', 'SKILLFUL'], ['MIND', 'MINDFUL'], ['TRUST', 'TRUSTFUL'],
    ['FAITH', 'FAITHFUL'], ['ART', 'ARTFUL'], ['HAND', 'HANDFUL'],
  ] },
  { affix: '-LESS', side: 'suf', pairs: [
    ['CARE', 'CARELESS'], ['HOPE', 'HOPELESS'], ['FEAR', 'FEARLESS'], ['PAIN', 'PAINLESS'],
    ['HOME', 'HOMELESS'], ['USE', 'USELESS'], ['END', 'ENDLESS'], ['NAME', 'NAMELESS'],
    ['SLEEP', 'SLEEPLESS'], ['HELP', 'HELPLESS'], ['POWER', 'POWERLESS'], ['COLOR', 'COLORLESS'],
    ['SENSE', 'SENSELESS'], ['AGE', 'AGELESS'], ['LIMIT', 'LIMITLESS'], ['HARM', 'HARMLESS'],
    ['GRACE', 'GRACELESS'], ['MIND', 'MINDLESS'], ['FAITH', 'FAITHLESS'], ['LUCK', 'LUCKLESS'],
    ['LEAF', 'LEAFLESS'], ['TIME', 'TIMELESS'], ['CLOUD', 'CLOUDLESS'],
  ] },
  { affix: '-NESS', side: 'suf', pairs: [
    ['KIND', 'KINDNESS'], ['DARK', 'DARKNESS'], ['HAPPY', 'HAPPINESS'], ['SAD', 'SADNESS'],
    ['SOFT', 'SOFTNESS'], ['WILD', 'WILDNESS'], ['ILL', 'ILLNESS'], ['RICH', 'RICHNESS'],
    ['LAZY', 'LAZINESS'], ['THICK', 'THICKNESS'], ['FRESH', 'FRESHNESS'], ['QUIET', 'QUIETNESS'],
    ['WEAK', 'WEAKNESS'], ['BRAVE', 'BRAVENESS'], ['CALM', 'CALMNESS'], ['FAIR', 'FAIRNESS'],
    ['QUICK', 'QUICKNESS'], ['LIGHT', 'LIGHTNESS'], ['SLOW', 'SLOWNESS'], ['NEW', 'NEWNESS'],
    ['SMALL', 'SMALLNESS'], ['TALL', 'TALLNESS'], ['GLAD', 'GLADNESS'], ['CLEAR', 'CLEARNESS'],
    ['BUSY', 'BUSYNESS'],
    // Second level: -FUL and -LESS words that take -NESS.
    ['GRACEFUL', 'GRACEFULNESS'], ['PEACEFUL', 'PEACEFULNESS'],
    ['CAREFUL', 'CAREFULNESS'], ['HELPFUL', 'HELPFULNESS'], ['USEFUL', 'USEFULNESS'],
    ['CARELESS', 'CARELESSNESS'], ['HOPELESS', 'HOPELESSNESS'],
    ['FEARLESS', 'FEARLESSNESS'], ['PAINLESS', 'PAINLESSNESS'],
    ['USELESS', 'USELESSNESS'], ['HOMELESS', 'HOMELESSNESS'],
    ['UNHAPPY', 'UNHAPPINESS'], ['COLD', 'COLDNESS'], ['HIGH', 'HIGHNESS'],
  ] },
  { affix: '-EST', side: 'suf', pairs: [
    ['FAST', 'FASTEST'], ['TALL', 'TALLEST'], ['SMALL', 'SMALLEST'], ['LONG', 'LONGEST'],
    ['SHORT', 'SHORTEST'], ['HIGH', 'HIGHEST'], ['LOW', 'LOWEST'], ['BIG', 'BIGGEST'],
    ['OLD', 'OLDEST'], ['NEW', 'NEWEST'], ['HARD', 'HARDEST'], ['SOFT', 'SOFTEST'],
    ['WARM', 'WARMEST'], ['COLD', 'COLDEST'], ['BRIGHT', 'BRIGHTEST'], ['DEEP', 'DEEPEST'],
    ['RICH', 'RICHEST'], ['WEAK', 'WEAKEST'], ['KIND', 'KINDEST'], ['BRAVE', 'BRAVEST'],
    ['SAFE', 'SAFEST'], ['SLOW', 'SLOWEST'], ['QUIET', 'QUIETEST'], ['PROUD', 'PROUDEST'],
    ['SAD', 'SADDEST'], ['NEAR', 'NEAREST'], ['CLEAR', 'CLEAREST'], ['THICK', 'THICKEST'],
    ['LAZY', 'LAZIEST'], ['EASY', 'EASIEST'], ['HEAVY', 'HEAVIEST'], ['BUSY', 'BUSIEST'],
    ['ANGRY', 'ANGRIEST'], ['WISE', 'WISEST'], ['DARK', 'DARKEST'],
  ] },
  { affix: '-Y', side: 'suf', pairs: [
    ['SUN', 'SUNNY'], ['RAIN', 'RAINY'], ['WIND', 'WINDY'], ['CLOUD', 'CLOUDY'],
    ['SNOW', 'SNOWY'], ['DUST', 'DUSTY'], ['SAND', 'SANDY'], ['STORM', 'STORMY'],
    ['SMELL', 'SMELLY'], ['SLEEP', 'SLEEPY'], ['DIRT', 'DIRTY'], ['HAIR', 'HAIRY'],
    ['LUCK', 'LUCKY'], ['FUN', 'FUNNY'], ['NOISE', 'NOISY'], ['BREEZE', 'BREEZY'],
    ['FROST', 'FROSTY'], ['MIST', 'MISTY'], ['SALT', 'SALTY'], ['SPICE', 'SPICY'],
    ['DOG', 'DOGGY'], ['CAT', 'CATTY'], ['SHINE', 'SHINY'], ['SMILE', 'SMILEY'],
    ['CAKE', 'CAKEY'],
  ] },
  { affix: '-MENT', side: 'suf', pairs: [
    ['MOVE', 'MOVEMENT'], ['PAY', 'PAYMENT'], ['STATE', 'STATEMENT'], ['AGREE', 'AGREEMENT'],
    ['ARGUE', 'ARGUMENT'], ['DEVELOP', 'DEVELOPMENT'], ['TREAT', 'TREATMENT'], ['EXCITE', 'EXCITEMENT'],
    ['AMUSE', 'AMUSEMENT'], ['REPLACE', 'REPLACEMENT'], ['ENJOY', 'ENJOYMENT'], ['GOVERN', 'GOVERNMENT'],
    ['EQUIP', 'EQUIPMENT'], ['ANNOUNCE', 'ANNOUNCEMENT'], ['PUNISH', 'PUNISHMENT'],
    ['PLACE', 'PLACEMENT'], ['DISAGREE', 'DISAGREEMENT'],
  ] },
  { affix: '-TION', side: 'suf', pairs: [
    ['ACT', 'ACTION'], ['CREATE', 'CREATION'], ['EDUCATE', 'EDUCATION'], ['IMAGINE', 'IMAGINATION'],
    ['INVENT', 'INVENTION'], ['INVITE', 'INVITATION'], ['LOCATE', 'LOCATION'], ['OPERATE', 'OPERATION'],
    ['POPULATE', 'POPULATION'], ['SITUATE', 'SITUATION'], ['TRANSLATE', 'TRANSLATION'],
    ['COLLECT', 'COLLECTION'], ['DIRECT', 'DIRECTION'], ['CONNECT', 'CONNECTION'],
    ['PROTECT', 'PROTECTION'],
  ] },
  { affix: '-ABLE', side: 'suf', pairs: [
    ['READ', 'READABLE'], ['LOVE', 'LOVABLE'], ['WASH', 'WASHABLE'], ['BREAK', 'BREAKABLE'],
    ['TEACH', 'TEACHABLE'], ['DRINK', 'DRINKABLE'], ['ENJOY', 'ENJOYABLE'], ['VALUE', 'VALUABLE'],
    ['REASON', 'REASONABLE'], ['COMFORT', 'COMFORTABLE'], ['RELY', 'RELIABLE'],
    ['NOTICE', 'NOTICEABLE'], ['MANAGE', 'MANAGEABLE'],
  ] },
  { affix: '-DOM', side: 'suf', pairs: [
    ['FREE', 'FREEDOM'], ['KING', 'KINGDOM'], ['WISE', 'WISDOM'], ['BORE', 'BOREDOM'],
  ] },
  { affix: '-SHIP', side: 'suf', pairs: [
    ['FRIEND', 'FRIENDSHIP'], ['MEMBER', 'MEMBERSHIP'], ['LEADER', 'LEADERSHIP'],
    ['OWNER', 'OWNERSHIP'], ['HARD', 'HARDSHIP'], ['KING', 'KINGSHIP'], ['TOWN', 'TOWNSHIP'],
    ['LEADER', 'LEADERSHIP'],
  ] },
  { affix: '-IST', side: 'suf', pairs: [
    ['ART', 'ARTIST'], ['PIANO', 'PIANIST'], ['GUITAR', 'GUITARIST'], ['SCIENCE', 'SCIENTIST'],
    ['JOURNAL', 'JOURNALIST'],
  ] },
  { affix: '-EN', side: 'suf', pairs: [
    ['WOOD', 'WOODEN'], ['OLD', 'OLDEN'], ['SHORT', 'SHORTEN'], ['FRESH', 'FRESHEN'],
    ['WEAK', 'WEAKEN'], ['FAST', 'FASTEN'], ['DARK', 'DARKEN'],
  ] },
  { affix: '-TH', side: 'suf', pairs: [['GROW', 'GROWTH']] },
  { affix: '-OUS', side: 'suf', pairs: [['JOY', 'JOYOUS']] },
  { affix: '-AL', side: 'suf', pairs: [['MUSIC', 'MUSICAL']] },
  { affix: '-IAN', side: 'suf', pairs: [['MUSIC', 'MUSICIAN']] },
  { affix: '-ISM', side: 'suf', pairs: [['JOURNAL', 'JOURNALISM']] },
  { affix: '-AGE', side: 'suf', pairs: [['SHORT', 'SHORTAGE']] },
  { affix: '-BY', side: 'suf', pairs: [['NEAR', 'NEARBY']] },
  { affix: '-WORTHY', side: 'suf', pairs: [['TRUST', 'TRUSTWORTHY']] },
  // Compound words: a whole word grafted on as a tail. Same rule, bigger jump.
  { affix: '-FLOWER', side: 'suf', pairs: [['SUN', 'SUNFLOWER'], ['WILD', 'WILDFLOWER']] },
  { affix: '-LIGHT', side: 'suf', pairs: [
    ['MOON', 'MOONLIGHT'], ['STAR', 'STARLIGHT'], ['SUN', 'SUNLIGHT'], ['DAY', 'DAYLIGHT'],
  ] },
  { affix: '-BOW', side: 'suf', pairs: [['RAIN', 'RAINBOW']] },
  { affix: '-MAN', side: 'suf', pairs: [
    ['SNOW', 'SNOWMAN'], ['FIRE', 'FIREMAN'], ['HORSE', 'HORSEMAN'], ['MILK', 'MILKMAN'],
    ['CHAIR', 'CHAIRMAN'],
  ] },
  { affix: '-BALL', side: 'suf', pairs: [['FOOT', 'FOOTBALL'], ['SNOW', 'SNOWBALL'], ['EYE', 'EYEBALL']] },
  { affix: '-WORK', side: 'suf', pairs: [
    ['FIRE', 'FIREWORK'], ['HOME', 'HOMEWORK'], ['WOOD', 'WOODWORK'], ['CLOCK', 'CLOCKWORK'],
    ['STONE', 'STONEWORK'], ['SCHOOL', 'SCHOOLWORK'], ['HOUSE', 'HOUSEWORK'], ['ART', 'ARTWORK'],
    ['HAND', 'HANDWORK'],
  ] },
  { affix: '-TIME', side: 'suf', pairs: [
    ['DAY', 'DAYTIME'], ['NIGHT', 'NIGHTTIME'], ['BED', 'BEDTIME'],
  ] },
  { affix: '-HOUSE', side: 'suf', pairs: [
    ['TREE', 'TREEHOUSE'], ['LIGHT', 'LIGHTHOUSE'], ['SCHOOL', 'SCHOOLHOUSE'],
    ['BIRD', 'BIRDHOUSE'], ['DOG', 'DOGHOUSE'],
  ] },
  { affix: '-FALL', side: 'suf', pairs: [
    ['WATER', 'WATERFALL'], ['RAIN', 'RAINFALL'], ['SNOW', 'SNOWFALL'], ['NIGHT', 'NIGHTFALL'],
  ] },
  { affix: '-SHINE', side: 'suf', pairs: [['SUN', 'SUNSHINE'], ['MOON', 'MOONSHINE']] },
  { affix: '-SET', side: 'suf', pairs: [['SUN', 'SUNSET'], ['MOON', 'MOONSET']] },
  { affix: '-RISE', side: 'suf', pairs: [['SUN', 'SUNRISE'], ['MOON', 'MOONRISE']] },
  { affix: '-FLY', side: 'suf', pairs: [['FIRE', 'FIREFLY']] },
  { affix: '-MARK', side: 'suf', pairs: [['BOOK', 'BOOKMARK']] },
  { affix: '-FISH', side: 'suf', pairs: [['STAR', 'STARFISH'], ['CAT', 'CATFISH']] },
  { affix: '-ROOM', side: 'suf', pairs: [['BED', 'BEDROOM']] },
  { affix: '-SHOP', side: 'suf', pairs: [['WORK', 'WORKSHOP'], ['BOOK', 'BOOKSHOP']] },
  { affix: '-DROP', side: 'suf', pairs: [['RAIN', 'RAINDROP'], ['SNOW', 'SNOWDROP']] },
  { affix: '-STORM', side: 'suf', pairs: [
    ['SNOW', 'SNOWSTORM'], ['RAIN', 'RAINSTORM'], ['SAND', 'SANDSTORM'],
  ] },
  { affix: '-SHOE', side: 'suf', pairs: [['HORSE', 'HORSESHOE']] },
  { affix: '-TREE', side: 'suf', pairs: [['APPLE', 'APPLETREE']] },
  { affix: '-CRUMB', side: 'suf', pairs: [['BREAD', 'BREADCRUMB']] },
  { affix: '-CAKE', side: 'suf', pairs: [['RICE', 'RICECAKE']] },
  { affix: '-WALK', side: 'suf', pairs: [['CAKE', 'CAKEWALK'], ['SLEEP', 'SLEEPWALK']] },
  { affix: '-KEEPER', side: 'suf', pairs: [['SHOP', 'SHOPKEEPER']] },
  { affix: '-WAY', side: 'suf', pairs: [['ROAD', 'ROADWAY'], ['DOOR', 'DOORWAY'], ['HIGH', 'HIGHWAY']] },
  { affix: '-SIDE', side: 'suf', pairs: [['ROAD', 'ROADSIDE'], ['BED', 'BEDSIDE']] },
  { affix: '-STEP', side: 'suf', pairs: [['DOOR', 'DOORSTEP'], ['FOOT', 'FOOTSTEP']] },
  { affix: '-BELL', side: 'suf', pairs: [['DOOR', 'DOORBELL']] },
  { affix: '-SPOON', side: 'suf', pairs: [['TABLE', 'TABLESPOON']] },
  { affix: '-CLOTH', side: 'suf', pairs: [['TABLE', 'TABLECLOTH']] },
  { affix: '-LIFT', side: 'suf', pairs: [['CHAIR', 'CHAIRLIFT'], ['SHOP', 'SHOPLIFT']] },
  { affix: '-CALL', side: 'suf', pairs: [['PHONE', 'PHONECALL']] },
  { affix: '-BOOK', side: 'suf', pairs: [
    ['STORY', 'STORYBOOK'], ['YEAR', 'YEARBOOK'], ['SCHOOL', 'SCHOOLBOOK'], ['PHONE', 'PHONEBOOK'],
  ] },
  { affix: '-WIDE', side: 'suf', pairs: [['WORLD', 'WORLDWIDE']] },
  { affix: '-BEAT', side: 'suf', pairs: [['HEART', 'HEARTBEAT']] },
  { affix: '-ACHE', side: 'suf', pairs: [['HEART', 'HEARTACHE'], ['HEAD', 'HEADACHE']] },
  { affix: '-SHAKE', side: 'suf', pairs: [['MILK', 'MILKSHAKE'], ['HAND', 'HANDSHAKE']] },
  { affix: '-MADE', side: 'suf', pairs: [['HAND', 'HANDMADE']] },
  { affix: '-PRINT', side: 'suf', pairs: [['FOOT', 'FOOTPRINT']] },
  { affix: '-CUT', side: 'suf', pairs: [['HAIR', 'HAIRCUT']] },
  { affix: '-BRUSH', side: 'suf', pairs: [['HAIR', 'HAIRBRUSH']] },
  { affix: '-TOP', side: 'suf', pairs: [['TREE', 'TREETOP']] },
  { affix: '-LET', side: 'suf', pairs: [['LEAF', 'LEAFLET']] },
  { affix: '-BED', side: 'suf', pairs: [['FLOWER', 'FLOWERBED']] },
  { affix: '-POT', side: 'suf', pairs: [['FLOWER', 'FLOWERPOT']] },
  { affix: '-HOLD', side: 'suf', pairs: [['HOUSE', 'HOUSEHOLD']] },
  { affix: '-BOAT', side: 'suf', pairs: [['HOUSE', 'HOUSEBOAT']] },
  { affix: '-WISE', side: 'suf', pairs: [['CLOCK', 'CLOCKWISE']] },
  { affix: '-TELLER', side: 'suf', pairs: [['STORY', 'STORYTELLER']] },
  { affix: '-BIRD', side: 'suf', pairs: [['SONG', 'SONGBIRD']] },
  { affix: '-WRITER', side: 'suf', pairs: [['SONG', 'SONGWRITER']] },
  { affix: '-PLAY', side: 'suf', pairs: [['GAME', 'GAMEPLAY'], ['WORD', 'WORDPLAY']] },
  { affix: '-SMITH', side: 'suf', pairs: [['WORD', 'WORDSMITH']] },
  { affix: '-DREAM', side: 'suf', pairs: [['DAY', 'DAYDREAM']] },
  { affix: '-MARE', side: 'suf', pairs: [['NIGHT', 'NIGHTMARE']] },
  { affix: '-SONG', side: 'suf', pairs: [['BIRD', 'BIRDSONG']] },
  { affix: '-BOWL', side: 'suf', pairs: [['FISH', 'FISHBOWL']] },
  { affix: '-HOOK', side: 'suf', pairs: [['FISH', 'FISHHOOK']] },
  { affix: '-BACK', side: 'suf', pairs: [['HORSE', 'HORSEBACK']] },
  { affix: '-SAUCE', side: 'suf', pairs: [['APPLE', 'APPLESAUCE']] },
  { affix: '-BOX', side: 'suf', pairs: [['BREAD', 'BREADBOX']] },
  { affix: '-TRACK', side: 'suf', pairs: [['SOUND', 'SOUNDTRACK']] },
  { affix: '-PROOF', side: 'suf', pairs: [['WATER', 'WATERPROOF']] },
  { affix: '-MELON', side: 'suf', pairs: [['WATER', 'WATERMELON']] },
  { affix: '-WALL', side: 'suf', pairs: [['STONE', 'STONEWALL']] },
  { affix: '-HAT', side: 'suf', pairs: [['HARD', 'HARDHAT']] },
  { affix: '-WARE', side: 'suf', pairs: [['HARD', 'HARDWARE']] },
  { affix: '-CASE', side: 'suf', pairs: [['BOOK', 'BOOKCASE']] },
  { affix: '-BROW', side: 'suf', pairs: [['EYE', 'EYEBROW']] },
  { affix: '-LASH', side: 'suf', pairs: [['EYE', 'EYELASH']] },
  { affix: '-SIGHT', side: 'suf', pairs: [['EYE', 'EYESIGHT']] },
  { affix: '-LINE', side: 'suf', pairs: [['HEAD', 'HEADLINE']] },
  { affix: '-PHONE', side: 'suf', pairs: [['HEAD', 'HEADPHONE']] },
  { affix: '-FIELD', side: 'suf', pairs: [['RICE', 'RICEFIELD']] },
  { affix: '-HALL', side: 'suf', pairs: [['TOWN', 'TOWNHALL']] },
  { affix: '-MAKER', side: 'suf', pairs: [['PEACE', 'PEACEMAKER']] },
  { affix: '-SHOT', side: 'suf', pairs: [['BIG', 'BIGSHOT']] },
  { affix: '-HEALTH', side: 'suf', pairs: [['ILL', 'ILLHEALTH']] },
  { affix: '-FORTE', side: 'suf', pairs: [['PIANO', 'PIANOFORTE']] },
  { affix: '-PICK', side: 'suf', pairs: [['GUITAR', 'GUITARPICK']] },
  { affix: '-FICTION', side: 'suf', pairs: [['SCIENCE', 'SCIENCEFICTION']] },
  { affix: '-SOME', side: 'suf', pairs: [['BORE', 'BORESOME']] },
  // The plural tail: it grafts onto almost every noun and verb the tree grows,
  // so a grown word is rarely a dead end. Irregular plurals live in IRREGULAR.
  { affix: '-S', side: 'suf', pairs: [
    ['PLAY', 'PLAYS'], ['WORK', 'WORKS'], ['READ', 'READS'], ['SING', 'SINGS'],
    ['DANCE', 'DANCES'], ['JUMP', 'JUMPS'], ['WALK', 'WALKS'], ['TALK', 'TALKS'],
    ['COOK', 'COOKS'], ['PAINT', 'PAINTS'], ['DREAM', 'DREAMS'], ['BUILD', 'BUILDS'],
    ['GROW', 'GROWS'], ['FLOW', 'FLOWS'], ['SHINE', 'SHINES'], ['SMILE', 'SMILES'],
    ['LOVE', 'LOVES'], ['LIKE', 'LIKES'], ['MOVE', 'MOVES'], ['ACT', 'ACTS'],
    ['FARM', 'FARMS'], ['SLEEP', 'SLEEPS'], ['RAIN', 'RAINS'], ['WIND', 'WINDS'],
    ['SNOW', 'SNOWS'], ['LIGHT', 'LIGHTS'], ['SOUND', 'SOUNDS'], ['WATER', 'WATERS'],
    ['FIRE', 'FIRES'], ['WOOD', 'WOODS'], ['BOOK', 'BOOKS'], ['GAME', 'GAMES'],
    ['WORD', 'WORDS'], ['SONG', 'SONGS'], ['KING', 'KINGS'], ['FRIEND', 'FRIENDS'],
    ['HEART', 'HEARTS'], ['MIND', 'MINDS'], ['TIME', 'TIMES'], ['DAY', 'DAYS'],
    ['NIGHT', 'NIGHTS'], ['YEAR', 'YEARS'], ['HAND', 'HANDS'], ['EYE', 'EYES'],
    ['FOOT', 'FEET'], ['HEAD', 'HEADS'], ['TREE', 'TREES'], ['FLOWER', 'FLOWERS'],
    ['BIRD', 'BIRDS'], ['DOG', 'DOGS'], ['CAT', 'CATS'], ['HORSE', 'HORSES'],
    ['APPLE', 'APPLES'], ['HOUSE', 'HOUSES'], ['DOOR', 'DOORS'], ['TABLE', 'TABLES'],
    ['CHAIR', 'CHAIRS'], ['BED', 'BEDS'], ['CLOCK', 'CLOCKS'], ['PHONE', 'PHONES'],
    ['STAR', 'STARS'], ['MOON', 'MOONS'], ['CLOUD', 'CLOUDS'], ['ROAD', 'ROADS'],
    ['TOWN', 'TOWNS'], ['SHOP', 'SHOPS'], ['SCHOOL', 'SCHOOLS'], ['STONE', 'STONES'],
    ['CAKE', 'CAKES'], ['PLACE', 'PLACES'], ['POWER', 'POWERS'], ['JOY', 'JOYS'],
    ['CARE', 'CARES'], ['HOPE', 'HOPES'], ['SUN', 'SUNS'], ['FREE', 'FREES'],
    ['WARM', 'WARMS'], ['LOW', 'LOWS'], ['SLOW', 'SLOWS'], ['WILD', 'WILDS'],
    ['CLEAR', 'CLEARS'], ['ART', 'ARTS'], ['PIANO', 'PIANOS'], ['GUITAR', 'GUITARS'],
    ['JOURNAL', 'JOURNALS'], ['BORE', 'BORES'], ['GRACE', 'GRACES'], ['WORLD', 'WORLDS'],
    ['TRUST', 'TRUSTS'], ['CALM', 'CALMS'], ['LEAF', 'LEAVES'],
    ['NEAR', 'NEARS'], ['FAST', 'FASTS'], ['HIGH', 'HIGHS'], ['SAFE', 'SAFES'],
    ['COLD', 'COLDS'], ['NEW', 'NEWS'], ['LONG', 'LONGS'], ['SHORT', 'SHORTS'],
    ['RICH', 'RICHES'], ['QUIET', 'QUIETS'], ['ILL', 'ILLS'], ['HAIR', 'HAIRS'],
    ['REDO', 'REDOS'], ['REPLAY', 'REPLAYS'], ['REREAD', 'REREADS'], ['REWRITE', 'REWRITES'],
    ['REBUILD', 'REBUILDS'], ['RENEW', 'RENEWS'], ['RETURN', 'RETURNS'], ['REUSE', 'REUSES'],
    ['RESTART', 'RESTARTS'], ['RETHINK', 'RETHINKS'], ['REVIEW', 'REVIEWS'], ['RECALL', 'RECALLS'],
    ['REFORM', 'REFORMS'], ['RECOUNT', 'RECOUNTS'], ['RELIVE', 'RELIVES'], ['RECHARGE', 'RECHARGES'],
    ['REACT', 'REACTS'], ['REAPPEAR', 'REAPPEARS'], ['RECOVER', 'RECOVERS'], ['RETELL', 'RETELLS'],
    ['REPAY', 'REPAYS'], ['REPRINT', 'REPRINTS'], ['RESEAL', 'RESEALS'], ['REFILL', 'REFILLS'],
    ['REHEAT', 'REHEATS'], ['REJOIN', 'REJOINS'], ['RELOAD', 'RELOADS'], ['REOPEN', 'REOPENS'],
    ['REMAKE', 'REMAKES'],
    ['UNLOCK', 'UNLOCKS'], ['UNPACK', 'UNPACKS'], ['UNCOVER', 'UNCOVERS'], ['UNFOLD', 'UNFOLDS'],
    ['UNWIND', 'UNWINDS'], ['UNWRAP', 'UNWRAPS'], ['UNPLUG', 'UNPLUGS'], ['UNHOOK', 'UNHOOKS'],
    ['UNZIP', 'UNZIPS'], ['UNBUTTON', 'UNBUTTONS'],
    ['DISLIKE', 'DISLIKES'], ['DISAGREE', 'DISAGREES'], ['DISAPPEAR', 'DISAPPEARS'],
    ['DISTRUST', 'DISTRUSTS'], ['DISORDER', 'DISORDERS'], ['DISARM', 'DISARMS'],
    ['DISCONNECT', 'DISCONNECTS'], ['DISCOVER', 'DISCOVERS'], ['DISPLAY', 'DISPLAYS'],
    ['DISCOUNT', 'DISCOUNTS'], ['DISPROVE', 'DISPROVES'], ['DISMOUNT', 'DISMOUNTS'],
    ['DISPLEASE', 'DISPLEASES'], ['DISGRACE', 'DISGRACES'],
    ['PREVIEW', 'PREVIEWS'], ['PREPAY', 'PREPAYS'], ['PREHEAT', 'PREHEATS'], ['PRESET', 'PRESETS'],
    ['PRESCHOOL', 'PRESCHOOLS'], ['PREGAME', 'PREGAMES'], ['PREORDER', 'PREORDERS'],
    ['PREPLAN', 'PREPLANS'], ['PRECOOK', 'PRECOOKS'], ['PRETEXT', 'PRETEXTS'],
    ['PREDATE', 'PREDATES'], ['PRETEST', 'PRETESTS'], ['PREWARM', 'PREWARMS'],
    ['PRERECORD', 'PRERECORDS'],
    ['OVERCOOK', 'OVERCOOKS'], ['OVERSLEEP', 'OVERSLEEPS'], ['OVERTAKE', 'OVERTAKES'],
    ['OVERLOOK', 'OVERLOOKS'], ['OVERHEAR', 'OVERHEARS'], ['OVERWORK', 'OVERWORKS'],
    ['OVERLOAD', 'OVERLOADS'], ['OVERFLOW', 'OVERFLOWS'], ['OVERCAST', 'OVERCASTS'],
    ['OVERCOME', 'OVERCOMES'], ['OVERDRIVE', 'OVERDRIVES'], ['OVEREAT', 'OVEREATS'],
    ['OVERSTAY', 'OVERSTAYS'],
    ['MISTAKE', 'MISTAKES'], ['MISREAD', 'MISREADS'], ['MISLEAD', 'MISLEADS'],
    ['MISPLACE', 'MISPLACES'], ['MISSPELL', 'MISSPELLS'], ['MISCOUNT', 'MISCOUNTS'],
    ['MISUSE', 'MISUSES'], ['MISPRINT', 'MISPRINTS'], ['MISTRUST', 'MISTRUSTS'],
    ['MISFIRE', 'MISFIRES'], ['MISSTEP', 'MISSTEPS'], ['MISJUDGE', 'MISJUDGES'],
    ['PLAYER', 'PLAYERS'], ['TEACHER', 'TEACHERS'], ['SINGER', 'SINGERS'], ['WORKER', 'WORKERS'],
    ['READER', 'READERS'], ['WRITER', 'WRITERS'], ['BUILDER', 'BUILDERS'], ['FARMER', 'FARMERS'],
    ['BAKER', 'BAKERS'], ['DANCER', 'DANCERS'], ['DRIVER', 'DRIVERS'], ['LEADER', 'LEADERS'],
    ['DREAMER', 'DREAMERS'], ['PAINTER', 'PAINTERS'], ['CLEANER', 'CLEANERS'],
    ['SPEAKER', 'SPEAKERS'], ['RUNNER', 'RUNNERS'], ['SWIMMER', 'SWIMMERS'],
    ['WINNER', 'WINNERS'], ['FIGHTER', 'FIGHTERS'], ['GARDENER', 'GARDENERS'],
    ['FISHER', 'FISHERS'], ['HUNTER', 'HUNTERS'], ['SELLER', 'SELLERS'], ['BUYER', 'BUYERS'],
    ['GROWER', 'GROWERS'],
    ['ACTION', 'ACTIONS'], ['CREATION', 'CREATIONS'], ['INVENTION', 'INVENTIONS'],
    ['INVITATION', 'INVITATIONS'], ['LOCATION', 'LOCATIONS'], ['OPERATION', 'OPERATIONS'],
    ['POPULATION', 'POPULATIONS'], ['SITUATION', 'SITUATIONS'], ['TRANSLATION', 'TRANSLATIONS'],
    ['COLLECTION', 'COLLECTIONS'], ['DIRECTION', 'DIRECTIONS'], ['CONNECTION', 'CONNECTIONS'],
    ['PROTECTION', 'PROTECTIONS'],
    ['MOVEMENT', 'MOVEMENTS'], ['PAYMENT', 'PAYMENTS'], ['STATEMENT', 'STATEMENTS'],
    ['AGREEMENT', 'AGREEMENTS'], ['ARGUMENT', 'ARGUMENTS'], ['DEVELOPMENT', 'DEVELOPMENTS'],
    ['TREATMENT', 'TREATMENTS'], ['AMUSEMENT', 'AMUSEMENTS'], ['REPLACEMENT', 'REPLACEMENTS'],
    ['ENJOYMENT', 'ENJOYMENTS'], ['GOVERNMENT', 'GOVERNMENTS'], ['ANNOUNCEMENT', 'ANNOUNCEMENTS'],
    ['PUNISHMENT', 'PUNISHMENTS'], ['PLACEMENT', 'PLACEMENTS'], ['DISAGREEMENT', 'DISAGREEMENTS'],
    ['FREEDOM', 'FREEDOMS'], ['KINGDOM', 'KINGDOMS'],
    ['FRIENDSHIP', 'FRIENDSHIPS'], ['MEMBERSHIP', 'MEMBERSHIPS'], ['HARDSHIP', 'HARDSHIPS'],
    ['TOWNSHIP', 'TOWNSHIPS'],
    ['ARTIST', 'ARTISTS'], ['PIANIST', 'PIANISTS'], ['GUITARIST', 'GUITARISTS'],
    ['SCIENTIST', 'SCIENTISTS'], ['JOURNALIST', 'JOURNALISTS'],
    ['DARKEN', 'DARKENS'], ['FASTEN', 'FASTENS'], ['SHORTEN', 'SHORTENS'],
    ['FRESHEN', 'FRESHENS'], ['WEAKEN', 'WEAKENS'],
    ['MUSICAL', 'MUSICALS'], ['MUSICIAN', 'MUSICIANS'], ['SHORTAGE', 'SHORTAGES'],
    ['SUNFLOWER', 'SUNFLOWERS'], ['RAINBOW', 'RAINBOWS'], ['SNOWMAN', 'SNOWMEN'],
    ['FIREMAN', 'FIREMEN'], ['FOOTBALL', 'FOOTBALLS'], ['SNOWBALL', 'SNOWBALLS'],
    ['FIREWORK', 'FIREWORKS'], ['ARTWORK', 'ARTWORKS'], ['BEDTIME', 'BEDTIMES'],
    ['TREEHOUSE', 'TREEHOUSES'], ['LIGHTHOUSE', 'LIGHTHOUSES'], ['SCHOOLHOUSE', 'SCHOOLHOUSES'],
    ['BIRDHOUSE', 'BIRDHOUSES'], ['DOGHOUSE', 'DOGHOUSES'], ['WATERFALL', 'WATERFALLS'],
    ['RAINFALL', 'RAINFALLS'], ['SNOWFALL', 'SNOWFALLS'], ['SUNSET', 'SUNSETS'],
    ['MOONSET', 'MOONSETS'], ['SUNRISE', 'SUNRISES'], ['MOONRISE', 'MOONRISES'],
    ['BOOKMARK', 'BOOKMARKS'], ['BEDROOM', 'BEDROOMS'], ['WORKSHOP', 'WORKSHOPS'],
    ['BOOKSHOP', 'BOOKSHOPS'], ['RAINDROP', 'RAINDROPS'], ['SNOWDROP', 'SNOWDROPS'],
    ['SNOWSTORM', 'SNOWSTORMS'], ['RAINSTORM', 'RAINSTORMS'], ['SANDSTORM', 'SANDSTORMS'],
    ['HORSESHOE', 'HORSESHOES'], ['APPLETREE', 'APPLETREES'], ['BREADCRUMB', 'BREADCRUMBS'],
    ['RICECAKE', 'RICECAKES'], ['CAKEWALK', 'CAKEWALKS'], ['SHOPKEEPER', 'SHOPKEEPERS'],
    ['ROADWAY', 'ROADWAYS'], ['DOORWAY', 'DOORWAYS'], ['ROADSIDE', 'ROADSIDES'],
    ['BEDSIDE', 'BEDSIDES'], ['DOORSTEP', 'DOORSTEPS'], ['FOOTSTEP', 'FOOTSTEPS'],
    ['DOORBELL', 'DOORBELLS'], ['TABLESPOON', 'TABLESPOONS'], ['TABLECLOTH', 'TABLECLOTHS'],
    ['CHAIRLIFT', 'CHAIRLIFTS'], ['PHONECALL', 'PHONECALLS'], ['STORYBOOK', 'STORYBOOKS'],
    ['YEARBOOK', 'YEARBOOKS'], ['SCHOOLBOOK', 'SCHOOLBOOKS'], ['PHONEBOOK', 'PHONEBOOKS'],
    ['HEARTBEAT', 'HEARTBEATS'], ['HEARTACHE', 'HEARTACHES'], ['HEADACHE', 'HEADACHES'],
    ['MILKSHAKE', 'MILKSHAKES'], ['HANDSHAKE', 'HANDSHAKES'], ['FOOTPRINT', 'FOOTPRINTS'],
    ['HAIRCUT', 'HAIRCUTS'], ['TREETOP', 'TREETOPS'], ['LEAFLET', 'LEAFLETS'],
    ['FLOWERBED', 'FLOWERBEDS'], ['FLOWERPOT', 'FLOWERPOTS'], ['HOUSEHOLD', 'HOUSEHOLDS'],
    ['HOUSEBOAT', 'HOUSEBOATS'], ['STORYTELLER', 'STORYTELLERS'], ['SONGBIRD', 'SONGBIRDS'],
    ['SONGWRITER', 'SONGWRITERS'], ['WORDSMITH', 'WORDSMITHS'], ['DAYDREAM', 'DAYDREAMS'],
    ['NIGHTMARE', 'NIGHTMARES'], ['BIRDSONG', 'BIRDSONGS'], ['FISHBOWL', 'FISHBOWLS'],
    ['FISHHOOK', 'FISHHOOKS'], ['SOUNDTRACK', 'SOUNDTRACKS'], ['WATERMELON', 'WATERMELONS'],
    ['STONEWALL', 'STONEWALLS'], ['HARDHAT', 'HARDHATS'], ['BOOKCASE', 'BOOKCASES'],
    ['EYEBALL', 'EYEBALLS'], ['EYEBROW', 'EYEBROWS'], ['HEADLINE', 'HEADLINES'],
    ['HEADPHONE', 'HEADPHONES'], ['RICEFIELD', 'RICEFIELDS'], ['TOWNHALL', 'TOWNHALLS'],
    ['PEACEMAKER', 'PEACEMAKERS'], ['BIGSHOT', 'BIGSHOTS'], ['PIANOFORTE', 'PIANOFORTES'],
    ['GUITARPICK', 'GUITARPICKS'], ['CHAIRMAN', 'CHAIRMEN'],
  ] },
  { affix: '-ES', side: 'suf', pairs: [
    ['STORY', 'STORIES'], ['FIREFLY', 'FIREFLIES'], ['HAIRBRUSH', 'HAIRBRUSHES'],
    ['BREADBOX', 'BREADBOXES'], ['EYELASH', 'EYELASHES'], ['UNTIE', 'UNTIES'],
    ['UNDO', 'UNDOES'], ['OVERDO', 'OVERDOES'], ['PREWASH', 'PREWASHES'],
    ['REFRESH', 'REFRESHES'], ['UNDRESS', 'UNDRESSES'], ['TEACH', 'TEACHES'],
    ['BUSY', 'BUSIES'],
  ] },
];

/** Every word the game accepts: each pair's base and result, plus every seed word. */
export function buildWordSet() {
  const words = new Set(SEEDS);
  for (const entry of AFFIXES) {
    for (const [base, made] of entry.pairs) {
      words.add(base);
      words.add(made);
    }
  }
  return words;
}

/** Join an affix onto a word: 'RE-' + 'PLAY' = 'REPLAY', 'PLAY' + '-ER' = 'PLAYER'.
 * English spelling is honoured, so the card never lies: a silent e drops before a
 * vowel-initial tail (WRITE + -ER = WRITER), a short vowel doubles its consonant
 * (RUN + -ER = RUNNER), a consonant + y turns to i (HAPPY + -NESS = HAPPINESS),
 * -TION builds on -ION (CREATE + -TION = CREATION), and the few famous irregulars
 * (PIANO + -IST = PIANIST) are listed, not guessed. */
const VOWELS = new Set(['A', 'E', 'I', 'O', 'U']);
const IRREGULAR = {
  'TRUE|-LY': 'TRULY',
  'WISE|-DOM': 'WISDOM',
  'PIANO|-IST': 'PIANIST',
  'SCIENCE|-IST': 'SCIENTIST',
  'CAKE|-Y': 'CAKEY',
  'SMILE|-Y': 'SMILEY',
  'BUSY|-NESS': 'BUSYNESS',
  'LEAF|-S': 'LEAVES',
  'FOOT|-S': 'FEET',
  'SNOWMAN|-S': 'SNOWMEN',
  'FIREMAN|-S': 'FIREMEN',
  'CHAIRMAN|-S': 'CHAIRMEN',
  'UNDO|-ES': 'UNDOES',
  'OVERDO|-ES': 'OVERDOES',
};

function dropFinalE(word) {
  return word.endsWith('E') ? word.slice(0, -1) : word;
}

/** Word ends in one consonant after one vowel after a consonant, in a single
 * syllable: RUN, BIG, SHOP. GARDEN looks the same at the end but its first
 * syllable takes the stress, so it never doubles. */
function endsShortCVC(word) {
  if (word.length < 3) return false;
  const last = word[word.length - 1];
  const mid = word[word.length - 2];
  const first = word[word.length - 3];
  if (!VOWELS.has(last) && last !== 'W' && last !== 'X' && last !== 'Y'
    && VOWELS.has(mid) && !VOWELS.has(first)) {
    // One vowel group in the whole word: a single syllable.
    let groups = 0;
    let inVowel = false;
    for (const letter of word) {
      if (VOWELS.has(letter)) {
        if (!inVowel) groups += 1;
        inVowel = true;
      } else inVowel = false;
    }
    return groups === 1;
  }
  return false;
}

export function joinAffix(affix, word) {
  const key = `${word}|${affix.affix}`;
  if (IRREGULAR[key] !== undefined) return IRREGULAR[key];
  if (affix.side === 'pre') return affix.affix.slice(0, -1) + word;
  const tail = affix.affix.slice(1);
  if (affix.affix === '-TION') {
    // CREATE + -TION = CREATION; IMAGINE and INVITE take -ATION instead.
    if (word.endsWith('INE') || word.endsWith('ITE')) return word.slice(0, -1) + 'ATION';
    return dropFinalE(word) + 'ION';
  }
  if (affix.affix === '-S') {
    // Plurals: BOX + -S = BOXES, HORSE + -S = HORSES, BOOK + -S = BOOKS.
    if (/(S|X|CH|SH)$/.test(word)) return word + 'ES';
    return word + 'S';
  }
  if (affix.affix === '-ES') {
    // STORY + -ES = STORIES, UNTIE + -ES = UNTIES, BRUSH + -ES = BRUSHES.
    if (/[BCDFGHJKLMNPQRSTVWXZ]Y$/.test(word)) return word.slice(0, -1) + 'IES';
    if (word.endsWith('E')) return word.slice(0, -1) + 'ES';
    return word + 'ES';
  }
  let stem = word;
  if (/[BCDFGHJKLMNPQRSTVWXZ]Y$/.test(word) && ['NESS', 'EST', 'LY', 'FUL', 'ABLE'].includes(tail)) {
    stem = word.slice(0, -1) + 'I';
  } else if (word.endsWith('E') && (VOWELS.has(tail[0]) || tail === 'Y')) {
    // Silent e goes before a vowel-initial tail (WRITE + -ER = WRITER), but a
    // -CE or -GE word keeps it before -ABLE (NOTICE + -ABLE = NOTICEABLE).
    if (!(tail === 'ABLE' && /(CE|GE)$/.test(word))) stem = dropFinalE(word);
  } else if (affix.affix === '-MENT' && word.endsWith('UE')) {
    // ARGUE + -MENT = ARGUMENT; EXCITE keeps its e (EXCITEMENT).
    stem = dropFinalE(word);
  }
  // A short vowel doubles its consonant, but never after a dropped silent e:
  // RUN + -ER = RUNNER, but WRITE + -ER = WRITER.
  if (stem === word && endsShortCVC(stem) && (VOWELS.has(tail[0]) || tail === 'Y')) {
    stem += stem[stem.length - 1];
  }
  return stem + tail;
}

/** One worked example for an affix card, e.g. 'RE- + PLAY = REPLAY'. */
export function exampleFor(affix) {
  const [base, made] = affix.pairs[0];
  return affix.side === 'pre'
    ? `${affix.affix} + ${base} = ${made}`
    : `${base} + ${affix.affix} = ${made}`;
}
