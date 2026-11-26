/* Guess My Name: the words.
   Tale text is retold from the Grimms' "Rumpelstilzchen" (KHM 55, 1857), keeping close to
   Margaret Hunt's public-domain translation of 1884. Notes marked k:'tale' are about the tale and
   its editions. Notes marked k:'world' are facts about our world; each has a source on the About page. */
(function () {
  'use strict';

  // The name. It is left out of every note until the player says it.
  var N = '<span class="rn" data-n="fossil fuels"></span>';

  var ART = {
    emblem:   { src: 'assets/img/emblem.webp',   ratio: '1381/725',  alt: 'An engraving of a little bearded man dancing inside a ring of letters that spell RUMPELSTILTSKIN, framed by ears of wheat and a bundle of straw.', caption: 'Walter Crane, 1882. The ring of letters spells the name everyone knows.' },
    spinning: { src: 'assets/img/spinning.webp', ratio: '1310/376',  alt: 'An engraving of a young woman sitting on the floor among heaps of straw beside a spinning wheel, while a hunched little man with a long nose leans on a stick and watches her.', caption: 'Walter Crane, headpiece to “Rumpelstiltskin” in Household Stories, 1882.' },
    fire:     { src: 'assets/img/fire.webp',     ratio: '1500/829',  alt: 'A pen drawing: a messenger in a brimmed hat hides behind a tree and watches a small dark figure hop on one leg beside a fire, in front of a thatched cottage in the hills.', caption: 'Otto Ubbelohde, 1909. The messenger is the one behind the tree.' },
    court:    { src: 'assets/img/court.webp',    ratio: '1300/1516', alt: 'An etching of the queen on her throne with her baby and laughing courtiers, while the little man bends double trying to pull his foot out of the floor.', caption: 'After George Cruikshank’s etching for the first English Grimm, 1823 (this printing 1876). The picture comes apart the way the 1857 ending says he does, and then does not.' }
  };

  var scenes = [];

  /* ------------------------------------------------------------------ cover */
  scenes.push({
    id: 'cover', kind: 'cover', theme: 'night', rail: false, next: 'boast',
    h1: '<span>Guess</span><span>My</span><span>Name</span>',
    lede: 'A short game that retells the fairy tale Rumpelstiltskin as a story about climate change. You play the miller’s daughter, and you have to find out the little man’s name.',
    begin: 'Begin the tale',
    byline: 'After tale no. 55 of the Brothers Grimm. A fractured fairy tale about the climate crisis, made for GMST 121.',
    art: ART.emblem
  });

  /* ------------------------------------------------------------------ the boast */
  scenes.push({
    id: 'boast', theme: 'night', title: 'Once Upon a Time', next: 'night-1',
    steps: [{
      tale: [
        '<p class="aside-line primer">The story is on the left. Press the button under it to go on. The notes on the right connect it to the real world: a plain line is about the old fairy tale, and a gold line is about today.</p>',
        'There was once a miller who was poor, but who had a beautiful daughter. One day he came to speak with the king, and to make himself seem important he said, “I have a daughter who can spin straw into gold.”',
        '“That is an art I like,” said the king. “Bring her to my castle tomorrow, and I will put her to the test.”'
      ],
      notes: [
        { k: 'tale', y: '1857', h: 'This is how the tale opens in the Grimms’ last edition, and almost nothing on this page has been changed yet.' },
        { k: 'tale', y: '1812', h: 'One of the Grimms’ sources for it was Dortchen Wild, a pharmacist’s daughter from Kassel who later married Wilhelm. The “folk” behind this folk tale was a young middle-class woman.' },
        { k: 'world', h: 'The miller promises wealth from nothing, and he is not the one who gets locked in the room. Keep an eye on the straw, because what straw is made of matters later.' }
      ],
      act: { t: 'go', label: 'Go to the castle' }
    }]
  });

  /* ------------------------------------------------------------------ three nights */
  scenes.push({
    id: 'night-1', theme: 'night', title: 'The First Night', next: 'night-2', art: ART.spinning,
    steps: [{
      tale: [
        'The king led the miller’s daughter into a room that was filled with straw. He gave her a spinning wheel and a reel and said, “Now get to work. If by morning you have not spun this straw into gold, you must die.” Then he locked the door himself, and she was alone.',
        'She sat there and for her life did not know what to do. She had no idea how straw could be spun into gold, and she grew more and more afraid, until at last she began to cry.',
        'Then the door opened, and a little man stepped in.',
        '<p><span class="said">“Good evening, Mistress Miller. What will you give me if I spin it for you?”</span></p>'
      ],
      widget: { type: 'rooms', n: 1 },
      notes: [
        { k: 'tale', y: '1812', h: 'The first edition has no spinning wheel. The straw simply turns to gold, and the Grimms added the machine in later editions.' },
        { k: 'world', y: '1900', h: 'The first room is drawn to scale. In 1900, burning ' + N + ' put about 2 billion tonnes of carbon dioxide into the air.' }
      ],
      act: { t: 'choose', options: [{ label: 'Give him your necklace', spin: true }] }
    }, {
      tale: ['The little man took the necklace and sat down at the wheel, and by morning all the straw was spun and every spool was full of gold.'],
      act: { t: 'go', label: 'Wait for morning' }
    }]
  });

  scenes.push({
    id: 'night-2', theme: 'night', title: 'The Second Night', next: 'night-3',
    steps: [{
      tale: [
        'At sunrise the king came, and when he saw the gold he was astonished and glad. But his heart only grew greedier. He had the miller’s daughter taken to a second room filled with straw, a much larger one, and ordered her to spin that too in a single night, if she valued her life.',
        'She did not know what to do, and she wept. Once more the door opened.',
        '<p><span class="said">“What will you give me if I spin this straw into gold for you?”</span></p>'
      ],
      widget: { type: 'rooms', n: 2 },
      notes: [
        { k: 'tale', y: '1812', h: '“His heart only grew greedier” is already in the first edition. The king is never punished for it, and he ends the tale richer and married.' },
        { k: 'world', y: '1960', h: 'The second room, to the same scale: about 9 billion tonnes in a year.' }
      ],
      act: { t: 'choose', options: [{ label: 'Give him the ring from your finger', spin: true }] }
    }, {
      tale: ['The little man took the ring and set the wheel whirring again, and by morning he had spun all the straw into glittering gold.'],
      act: { t: 'go', label: 'Wait for morning' }
    }]
  });

  scenes.push({
    id: 'night-3', theme: 'night', title: 'The Third Night', next: 'debt',
    steps: [{
      tale: [
        'The king was glad beyond measure at the sight, but he still did not have gold enough. He had her taken into a still larger room filled with straw and said, “You must spin this tonight as well. If you succeed, you shall be my wife.” To himself he thought: she may be only a miller’s daughter, but I will not find a richer wife in the whole world.',
        'When she was alone, the little man came for the third time.',
        '<p><span class="said">“What will you give me if I spin the straw this time?”</span></p>'
      ],
      widget: { type: 'rooms', n: 3 },
      notes: [
        { k: 'world', y: '2025', h: 'The third room is about 39 billion tonnes in a year. The three boxes work as a chart, with the area of each showing what was burned that year.' }
      ],
      act: { t: 'choose', options: [{ label: '“I have nothing left to give”' }] }
    }, {
      tale: ['<p><span class="said">“Then promise me, when you are queen, your first child.”</span></p>'],
      act: { t: 'choose', options: [
        { label: 'Promise him the child', spin: true },
        { label: 'Refuse', ghost: true, dead: 'She ran to the door. It was locked, and the king had the key.' }
      ] }
    }, {
      tale: ['“Who knows whether that will ever happen?” thought the miller’s daughter. She did not know how else to help herself, so she promised the little man what he wanted, and he spun the straw into gold once more.'],
      notes: [
        { k: 'tale', y: '1857', h: '“Who knows whether that will ever happen?” is the Grimms’ line. I left it alone because it already sounds like every argument for paying later.' },
        { k: 'world', h: 'She paid first with something she could spare and then with something she treasured. The third payment was a person who had not been born yet and could not be asked.' }
      ],
      act: { t: 'go', label: 'Wait for morning' }
    }]
  });

  /* ------------------------------------------------------------------ the debt */
  scenes.push({
    id: 'debt', theme: 'night', title: 'A Year Later', next: 'day-1',
    steps: [{
      tale: [
        'When the king came in the morning and found everything as he had wished, he married her, and the miller’s beautiful daughter became a queen.',
        'A year later she brought a beautiful child into the world. She thought no more about the little man. But suddenly he stepped into her room.',
        '<p><span class="said">“Now give me what you promised.”</span></p>'
      ],
      notes: [
        { k: 'tale', y: '1857', h: 'The poor girl becomes a queen, but nothing else about the kingdom changes. The same king is in charge and he still wants gold.' },
        { k: 'world', y: '2021', h: 'A child born in 2020 will live through two to seven times as many climate extremes as someone born in 1960, heatwaves most of all, if governments do only what they have pledged.' }
      ],
      act: { t: 'choose', options: [{ label: 'Offer him all the riches of the kingdom' }] }
    }, {
      tale: [
        '<p><span class="said">“No. Something living is dearer to me than all the treasures of the world.”</span></p>',
        'Then the queen began to weep so bitterly that the little man took pity on her.',
        '<p><span class="said">“I will give you three days. If by then you know my name, you may keep your child.”</span></p>'
      ],
      notes: [
        { k: 'tale', y: '1857', h: 'Every word of that refusal is the Grimms’. It is strange that the villain is the one character who says a living thing is worth more than gold, and he is also the only one who keeps every promise he makes.' }
      ],
      act: { t: 'go', label: 'Begin the first day' }
    }]
  });

  /* ------------------------------------------------------------------ three days */
  var LOCK = {
    lockLabel: '“Or is your name …”',
    lockHint: 'locked until the third day',
    lockNote: 'This box is locked for now. On the first two days you can only offer the names above.',
    lockSay: 'She knew no other names. Nobody had ever said one in her hearing.',
    asked: '“Is your name %s?”',
    reply: '“That is not my name.”',
    more: 'The sun is still up. Offer him %d more.',
    min: 3
  };
  function day(extra) { var o = {}; for (var k in LOCK) o[k] = LOCK[k]; for (k in extra) o[k] = extra[k]; return o; }

  var MAGI = { k: 'tale', y: '1857', h: 'One of the first three names the Grimms’ queen tries: Caspar, Melchior, Balthazar. They are the names tradition gives the three Magi, so her first guesses are kings.' };
  var CURIOUS = { k: 'tale', y: '1857', h: 'One of the Grimms’ second-day names, in Margaret Hunt’s translation of 1884. In German they are Rippenbiest, Hammelswade and Schnürbein. They are absurd compound words, a bit like official language when you hear it from outside.' };

  scenes.push({
    id: 'day-1', theme: 'day', title: 'The First Day', next: 'day-2',
    steps: [{
      tale: [
        'The queen lay awake the whole night, thinking of every name she had ever heard. When the little man came the next day she began with Caspar, Melchior and Balthazar, and then said, one after another, all the names she knew.',
        'They were the names everyone in the kingdom knew. Heralds had cried them in every square since before she was born, and nobody had thought to ask who paid the heralds.',
        '<p class="aside-line">Choose a name to offer him.</p>'
      ],
      widget: day({
        type: 'names', id: 'd1', next: 'Let the sun go down', to: 'day-2',
        list: [
          { name: 'Carbon Footprint', note: { k: 'world', y: '2004', h: 'The oil company BP, in a campaign by the advertising agency Ogilvy &amp; Mather, unveiled a “carbon footprint calculator” so that people could work out their own share of the blame. BP did not invent the phrase, but its advertising is what made it famous.' } },
          { name: 'Human Nature', note: { k: 'world', h: 'Nobody can send a bill to human nature, which makes it a convenient name to offer.' } },
          { name: 'Not Yet Proven', note: { k: 'world', y: '1998', h: 'A leaked plan from the American Petroleum Institute lists when “victory will be achieved”. First on the list: <q>Average citizens “understand” (recognize) uncertainties in climate science.</q>' } },
          { name: 'All of Us', note: { k: 'world', y: '2024', h: 'From 2016 to 2022, four fifths of the world’s carbon dioxide from ' + N + ' and cement can be traced to just 57 producers, some of them companies and some of them states.' } }
        ],
        old: [
          { name: 'Caspar', reply: '“No.”', note: MAGI },
          { name: 'Melchior', reply: '“No.”' },
          { name: 'Balthazar', reply: '“No.”' }
        ]
      }),
      notes: [
        { k: 'tale', y: '1857', h: 'Three days of guessing follow three nights of spinning. That pattern of threes is the Grimms’, but the names in bold on this page are from our world.' }
      ]
    }]
  });

  scenes.push({
    id: 'day-2', theme: 'day', title: 'The Second Day', next: 'day-3',
    steps: [{
      tale: [
        'On the second day she had inquiries made through all the country round as to what people were called there, and she offered the little man the most uncommon and curious names she was brought. “Perhaps your name is Shortribs, or Sheepshanks, or Laceleg?”',
        'The most curious names of all came from the great councils, where every kingdom in the world met once a year, and where no word could be written down unless every kingdom agreed to it.'
      ],
      widget: day({
        type: 'names', id: 'd2', next: 'Let the sun go down', to: 'day-3',
        list: [
          { name: 'Anthropogenic Emissions', note: { k: 'world', y: '2015', h: 'The Paris Agreement, adopted by nearly every country on Earth, never uses the words ' + N + ', coal or oil. “Gas” appears only inside “greenhouse gas”. The text talks about emissions without saying what they come from.' } },
          { name: 'Net Zero by Mid-Century', note: { k: 'world', h: 'This is a deadline for when the room should stop filling. It leaves out who is filling it.' } },
          { name: 'Natural Gas', reply: '“That is what one of my brothers likes to be called. It is not my name.”', note: { k: 'world', h: 'It is mostly methane. Researchers at the Center for Climate Integrity have traced decades of industry advertising that sold it as clean and as a “bridge fuel”.' } },
          { name: 'Unabated Coal Power', reply: '“That is my eldest brother, and only when he is unabated. It is not my name.”', note: { k: 'world', y: '2021', h: 'Glasgow, the 26th summit: the first summit decision ever to call for burning less coal. What it asks for is a <q>phasedown of unabated coal power</q>.' } }
        ],
        old: [
          { name: 'Shortribs', reply: '“No.”', note: CURIOUS },
          { name: 'Sheepshanks', reply: '“No.”' },
          { name: 'Laceleg', reply: '“No.”' }
        ]
      }),
      notes: [
        { k: 'tale', y: '1857', h: 'The second day’s names are meant to be strange. In the Grimms’ German they are grotesque on purpose.' }
      ]
    }]
  });

  scenes.push({
    id: 'day-3', theme: 'day', title: 'The Third Day', next: 'named', art: ART.fire,
    steps: [{
      tale: [
        'On the third day the messenger came back and said: “I have not been able to find a single new name. But as I came round a high mountain at the edge of the forest, where the fox and the hare say goodnight to each other, I saw a little house. In front of the house a fire was burning, and around the fire a ridiculous little man was hopping on one leg and singing:”',
        '<blockquote class="song"><span>“Today I drill, tomorrow burn,</span><span>the next I’ll have the young queen’s child.</span><span>Ha! glad am I that none will learn</span><span>that <mark class="hl">Fossil Fuel</mark> is what I’m styled.”</span></blockquote>'
      ],
      notes: [
        { k: 'tale', y: '1884', h: 'Margaret Hunt’s translation of the Grimms’ verse: <q>To-day I bake, to-morrow brew, the next I’ll have the young Queen’s child. Ha! glad am I that no one knew that Rumpelstiltskin I am styled.</q> I changed his two chores, one rhyme and the name.' },
        { k: 'tale', y: '1812', h: 'Who finds the name keeps changing. In the Grimms’ manuscript of 1810 it is a maid. In 1812 it is the king, out hunting. From 1819 it is a messenger the queen sends herself. Whoever it is, the tale never tells us what they are called.' }
      ],
      act: { t: 'go', label: 'Ask if the song is real' }
    }, {
      tale: [
        'It is real. Here is the paper it was sung from.',
        '<div class="memo"><div class="memo-head"><span>Exxon Research and Engineering Company</span><span>1978</span></div><blockquote>“… there is general scientific agreement that the most likely manner in which mankind is influencing the global climate is through carbon dioxide release from the burning of fossil fuels.”</blockquote><p>James F. Black, a senior scientist at Exxon, in the written version of a talk he gave inside the company in May 1978. It updated the briefing he had given Exxon’s management committee the summer before. Reporters published it in 2015.</p></div>'
      ],
      notes: [
        { k: 'world', y: '2015', h: 'The fire was already burning in 1977, and the messenger did not reach the queen until 2015. That leaves thirty-eight years of guessing in between.' },
        { k: 'world', y: '2023', h: 'Researchers checked Exxon’s own global warming projections from 1977 to 2003 against what then happened. Between 63% and 83% of them were accurate.' }
      ],
      act: { t: 'go', label: 'Send for the little man' }
    }, {
      tale: [
        'You may think how glad the queen was when she heard the name. Soon afterwards the little man came in.',
        '<p><span class="said">“Now, Mistress Queen, what is my name?”</span></p>'
      ],
      widget: {
        type: 'ask', to: 'named',
        label: '“Is your name …”', hint: 'Conrad? Harry?', button: 'Ask him', asked: '“Is your name %s?”',
        help0: 'Type the name from the last line of the song, then press “Ask him”. Wrong guesses are fine, and he answers each one differently.',
        tell: 'I don’t know. Ask the messenger to say it again',
        told: 'The messenger says it again, slowly: Fossil Fuel. It is in the box now, so press “Ask him”.',
        answer: 'Fossil Fuel',
        hints: [
          'Not that one. The name is in the last line of the song above, highlighted in gold.',
          'It is two words, and he sang them himself: “that … … is what I’m styled.”',
          'The name is Fossil Fuel. Type it, or use the link below.'
        ]
      },
      notes: [
        { k: 'tale', y: '1857', h: 'The Grimms’ queen makes him wait. “Is your name Conrad?” “No.” “Is your name Harry?” “No.” You can make him wait too, and he answers to more names than you might expect.' }
      ]
    }]
  });

  /* ------------------------------------------------------------------ named */
  scenes.push({
    id: 'named', theme: 'day', title: '“The devil has told you that!”', next: 'cover',
    steps: [{
      tale: [
        '“The devil has told you that!” shrieked the little man. “The devil has told you that!”',
        'But the devil had nothing to do with it. A messenger had told her, and the messenger had only repeated the little man’s own song.'
      ],
      notes: [
        { k: 'world', y: '2009', h: 'Weeks before a summit, more than a thousand of climate scientists’ private emails were stolen and published as proof of a hoax. Several official investigations cleared the scientists of fraud. Blaming the devil for the message is what the little man does here too.' }
      ],
      act: { t: 'go', label: 'See how it ends' }
    }, {
      tale: ['The Grimms could never quite settle what happens to him next. They wrote it three ways.'],
      sideArt: ART.court,
      widget: { type: 'endings', list: [
        { y: '1810', t: 'He flies out of the window on a cooking ladle.' },
        { y: '1812', t: 'He runs away angrily, and never comes back.' },
        { y: '1857', t: 'In his anger he drives his right foot so deep into the earth that he sinks to the waist. Then in his rage he seizes his left foot with both hands and tears himself in two.', tear: true },
        { y: '2026', t: 'He does none of these things.', now: true }
      ] },
      notes: [
        { k: 'tale', h: 'To fracture a tale is to change a piece of it on purpose so that it means something new. The Grimms changed their own ending twice, so a fourth version seemed fair.' }
      ],
      act: { t: 'go', label: 'What does he do?' }
    }, {
      tale: [
        'He stamped his foot, but the floor held, because it was a good floor and he had spun it himself.',
        'Then he straightened his coat and bowed to the queen.',
        '<p><span class="said">“Very well. That was my name. From today you may call me something else.”</span></p>'
      ],
      widget: { type: 'rebrand', list: [
        { name: 'Beyond Petroleum', was: 'BP, 2000' },
        { name: 'Equinor', was: 'Statoil, 2018' },
        { name: 'TotalEnergies', was: 'Total, 2021' },
        { name: 'Transition Fuel', was: 'gas, most years' }
      ] },
      notes: [
        { k: 'world', y: '2023', h: 'Dubai, the 28th summit, chaired by the head of a national oil company, with at least 2,456 of the industry’s lobbyists in the building. For the first time a summit decision calls on the world to move away from ' + N + '.' },
        { k: 'world', y: '2026', h: 'No summit has said it since. In 2025 more than 80 countries asked for a plan and the final text left the words out. In November 2026 the 31st summit ended with no agreement at all after the draft dropped every mention of ' + N + '.' },
        { k: 'world', y: '2017', h: 'Sometimes a new name is real. DONG, short for Danish Oil and Natural Gas, renamed itself Ørsted, sold its oil and gas fields, shut its last coal plant in 2024, and now makes nearly all its power from renewables.' }
      ],
      act: { t: 'go', label: 'And the queen?' }
    }, {
      tale: [
        'The queen looked about her. Her crown was gold from the first night. The walls were gold from the second. The bread on her table, and the lamp beside it, and the road to the castle door had all been spun in the third room, the largest one.',
        'She had kept her child, but she had not unspun the gold.'
      ],
      notes: [
        { k: 'world', y: '2025', h: 'Coal, oil and gas still supplied 86% of the world’s energy.' },
        { k: 'tale', y: '1857', h: 'In the Grimms’ tale the miller, the king and the queen all keep what the little man made for them, and only he is punished. I did not think a version about us could let those three off that easily.' }
      ],
      act: { t: 'go', label: 'And the child?' }
    }, {
      tale: [
        'The child had been promised away before she was born, and nobody had asked her. When she grew up she learned the name as well.',
        'She did not offer the little man treasure, and she did not weep. She went to find a judge, and she took the little man with her, and the king, and the miller who had made the boast.'
      ],
      notes: [
        { k: 'world', y: '2023', h: 'Sixteen young people sued the state of Montana for backing ' + N + ' without counting the cost to their future. They won, and in 2024 the state’s highest court upheld it.' },
        { k: 'world', y: '2025', h: 'A campaign begun by 27 law students in Vanuatu reached the International Court of Justice. Its opinion says that a country which fails to protect the climate, including by licensing or subsidising ' + N + ', may be breaking international law.' }
      ],
      act: { t: 'go', label: 'How does that end?' }
    }, {
      tale: [
        '<p class="closing">No edition has an ending for that yet.</p>',
        'In every version the name is found by someone the tale never names. It is a maid in one, the king out hunting in another, and a messenger in the last. You know what he is called now, so the messenger’s job passes to you.'
      ],
      widget: { type: 'finish', share: 'Pass the name on', score: 'See the score', about: 'About this retelling', again: 'Start again from the cover' }
    }]
  });

  /* ------------------------------------------------------------------ judging a typed name */
  var VARIANTS = { k: 'tale', h: 'He has gone by many names: Tom Tit Tot in England, Whuppity Stoorie in Scotland, Purzinigele in Austria, Kinkach Martinko among the Slavs. Folklorists file them all under one number, ATU 500, “The Name of the Supernatural Helper”.' };
  function judge(raw) {
    var s = raw.toLowerCase().replace(/[^a-z0-9äöüß\s-]/g, ' ').replace(/\s+/g, ' ').trim();
    var has = function (re) { return re.test(s); };
    if (has(/fossil/) && has(/fuel/)) return { ok: true, reply: '“The devil has told you that! The devil has told you that!”' };
    if (has(/^fossils?$/)) return { reply: '“That is half of my name. Say all of it.”' };
    if (has(/big oil|exxon|\bbp\b|shell|chevron|aramco|total|gazprom|equinor|compan|corporat|industr/)) return { reply: '“That is a coat I wear. Coats can be changed.”' };
    if (has(/\b(coal|oil|gas|petrol|petroleum|gasoline|diesel|methane|crude|lng)\b/)) return { reply: '“That is one of three brothers. You want the family name.”' };
    if (has(/rump|stilz|stilts/)) return { reply: '“That was my name in Hesse, in 1812. I have had others since.”', note: VARIANTS };
    if (has(/tom tit|whuppity|purzinigele|kinkach|ricdin|titeliture|gilitrutt|trit a trot|zirkzirk|kugerl|hoppet/)) return { reply: '“That was my name in another country. A good guess, and a century late.”', note: VARIANTS };
    if (has(/^(conrad|harry|kunz|heinz|heinrich|caspar|kaspar|melchior|balthazar|balzer|shortribs|sheepshanks|laceleg)$/)) return { reply: '“No.”' };
    if (has(/climate|warming|greenhouse|carbon|co2|emission|pollution|smoke/)) return { reply: '“That is what I leave behind me. It is not my name.”' };
    if (has(/capital|greed|profit|money|growth|econom|king|wealth|gold/)) return { reply: '“That is the king’s name. I only spin for him.”' };
    if (has(/^(humans?|humanity|people|us|we|me|myself|everyone|everybody|all of us|mankind|man|society)$/)) return { reply: '“That is what I taught you to call me.”' };
    if (has(/^(you|yourself)$/)) return { reply: '“Very good. And what is that?”' };
    if (has(/devil|satan/)) return { reply: '“An old friend, they say. No.”' };
    if (has(/^(fuels?|energy|power)$/)) return { reply: '“Warmer. That is half of it.”' };
    if (has(/straw/)) return { reply: '“Close. That is what I was, a very long time ago.”' };
    return { reply: '“That is not my name.”' };
  }

  /* ------------------------------------------------------------------ the score and the share */
  function plural(n, w) { return n + ' ' + w + (n === 1 ? '' : 's'); }
  function scoreHTML(st) {
    var mine = st.named
      ? '<dl><div><dt>Named him on</dt><dd>Day 3</dd></div><div><dt>Names you offered first</dt><dd>' + Math.max(st.tries - 1, 0) + '</dd></div></dl>'
      : '<dl><div><dt>Named him on</dt><dd>Not yet</dd></div><div><dt>Names you have offered</dt><dd>' + st.tries + '</dd></div></dl>';
    return '<h2 id="score-title">The score</h2>' +
      '<div class="score-grid">' +
      '<div class="col"><h3>You</h3>' + mine + '</div>' +
      '<div class="col"><h3>The world</h3><dl>' +
      '<div><dt>He sang it at his own fire in</dt><dd>1977</dd></div>' +
      '<div><dt>A summit first said to move away from him in</dt><dd>2023</dd></div>' +
      '<div><dt>Summits that took</dt><dd>28</dd></div>' +
      '<div><dt>Summits since that have said it again</dt><dd>0 of 3</dd></div>' +
      '</dl></div></div>' +
      '<p class="small">The summits are the United Nations climate conferences, held almost every year since 1995. Sources are on the About page.</p>' +
      '<div class="row-actions"><button class="btn" type="button" data-copy="1">Copy to share</button><form method="dialog"><button class="btn ghost" type="submit">Close</button></form></div>';
  }
  function shareText(st) {
    var first = st.named
      ? 'I named him on the third day, after ' + plural(Math.max(st.tries - 1, 0), 'wrong name') + '.'
      : 'I have not named him yet.';
    return 'Guess My Name, a fractured Rumpelstiltskin.\n' + first + '\nThe world needed 28 climate summits, and has not said it at one since.\nHis name is in his own song.';
  }

  /* ------------------------------------------------------------------ about */
  var about = { id: 'about', kind: 'about', theme: 'day', rail: false, title: 'About this retelling', html: '' };
  scenes.push(about);

  window.TALE = {
    scenes: scenes,
    order: ['cover', 'boast', 'night-1', 'night-2', 'night-3', 'debt', 'day-1', 'day-2', 'day-3', 'named'],
    rail: [
      { id: 'boast', label: 'Once upon a time' }, { gap: 1 },
      { id: 'night-1', label: 'The first night' }, { id: 'night-2', label: 'The second night' }, { id: 'night-3', label: 'The third night' }, { gap: 1 },
      { id: 'debt', label: 'A year later' }, { gap: 1 },
      { id: 'day-1', label: 'The first day' }, { id: 'day-2', label: 'The second day' }, { id: 'day-3', label: 'The third day' }, { gap: 1 },
      { id: 'named', label: 'The ending' }
    ],
    rooms: [
      { year: 1900, gt: 1.97, cap: '2 billion t' },
      { year: 1960, gt: 9.38, cap: '9 billion t' },
      { year: 2025, gt: 39.0, cap: '39 billion t of CO₂' }
    ],
    roomsAlt: function (n) { return 'A chart drawn as rooms of straw. ' + ['One small room: 1900, 2 billion tonnes of carbon dioxide.', 'Two rooms: 1900, 2 billion tonnes, and 1960, 9 billion tonnes, more than four times the size.', 'Three rooms: 1900, 2 billion tonnes. 1960, 9 billion. 2025, 39 billion, far larger than the other two together.'][n - 1]; },
    judge: judge, scoreHTML: scoreHTML, shareText: shareText, about: about, N: N, ART: ART
  };
})();
