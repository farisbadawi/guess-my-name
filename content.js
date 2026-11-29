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

  ART.initial = { src: 'assets/img/initial-t.webp' };

  var scenes = [];

  /* ------------------------------------------------------------------ cover */
  scenes.push({
    id: 'cover', kind: 'cover', theme: 'night', rail: false, next: 'boast',
    h1: '<span>Guess</span><span>My</span><span>Name</span>',
    lede: 'This game is a condensed version of “Rumpelstiltskin” that reworks it as a climate change story. You take on the role of the miller’s daughter and try to discover the name of the little man.',
    begin: 'Begin the tale',
    byline: 'After tale no. 55 of the Brothers Grimm. A fractured fairy tale about the climate crisis, made for GMST 121.',
    puzzle: 'His name',
    art: ART.emblem
  });

  /* ------------------------------------------------------------------ the boast */
  scenes.push({
    id: 'boast', theme: 'night', title: 'Once Upon a Time', next: 'night-1', initial: ART.initial,
    steps: [{
      tale: [
        '<p class="aside-line primer">The story is on the left. To continue, click on the button underneath. The notes on the right compare it with the real world, with the traditional fairy tale shown as a plain line and today shown in gold.</p>',
        'There once was a poor miller who had a lovely daughter. To appear more important, he went to see the king and told him, “I have a daughter who can spin straw into gold.”',
        '“That is an art I like,” said the king. “Bring her to my castle tomorrow, and I will put her to the test.”'
      ],
      notes: [
        { k: 'tale', y: '1857', h: 'This is how the final edition of the Grimms’ story opens, and so far I have made minimal alterations.' },
        { k: 'tale', y: '1812', h: 'Dortchen Wild, a pharmacist’s daughter from Kassel who later married Wilhelm, was one of the Grimms’ sources for this story, so we know that at least one of the “folk” involved in this folk story was a young middle-class woman.' },
        { k: 'world', h: 'It is the miller who boasts about getting rich from nothing, however it is not he who is confined to a room. Note what the straw is made of as well, as this is relevant later.' }
      ],
      act: { t: 'go', label: 'Go to the castle' }
    }]
  });

  /* ------------------------------------------------------------------ three nights */
  scenes.push({
    id: 'night-1', theme: 'night', title: 'The First Night', next: 'night-2', art: ART.spinning,
    steps: [{
      tale: [
        'The king brought the miller’s daughter to a room full of straw. He handed her a spinning wheel and a reel and said, “Now get to work. If by morning you have not spun this straw into gold, you must die.” He then locked the door himself and left her alone.',
        'She sat in the room and for the life of her could not decide what to do. She had no idea how to turn straw into gold, and she grew more and more afraid until eventually she started to cry.',
        'Suddenly the door opened and a little man entered.',
        '<p><span class="said">“Good evening, Mistress Miller. What will you give me if I spin it for you?”</span></p>'
      ],
      widget: { type: 'rooms', n: 1 },
      notes: [
        { k: 'tale', y: '1812', h: 'The first edition had no spinning wheel and the straw was merely transformed into gold, and the wheel was only introduced in subsequent editions.' },
        { k: 'world', y: '1900', h: 'The first room is to scale, as approximately 2 billion tonnes of carbon dioxide were emitted into the atmosphere in 1900 from burning ' + N + '.' }
      ],
      act: { t: 'choose', options: [{ label: 'Give him your necklace', spin: true }] }
    }, {
      tale: ['The little man took the necklace and sat at the wheel. By morning all the straw had been spun and each reel was packed with gold.'],
      act: { t: 'go', label: 'Wait for morning' }
    }]
  });

  scenes.push({
    id: 'night-2', theme: 'night', title: 'The Second Night', next: 'night-3',
    steps: [{
      tale: [
        'As dawn broke, the king arrived and was astonished and delighted to see the gold. But his heart only grew greedier. He then ordered the miller’s daughter to be taken to another straw-filled room, this one far bigger, and commanded her to spin this too within one night or she would lose her life.',
        'Again, she was at a loss and began to cry. Once more, the door opened.',
        '<p><span class="said">“What will you give me if I spin this straw into gold for you?”</span></p>'
      ],
      widget: { type: 'rooms', n: 2 },
      notes: [
        { k: 'tale', y: '1812', h: 'While the line “His heart only grew greedier” was already included in the first edition, the king is never punished for his greed and in fact finishes up even richer and married.' },
        { k: 'world', y: '1960', h: 'Likewise the second room is also to scale, approximately 9 billion tonnes were emitted in that year.' }
      ],
      act: { t: 'choose', options: [{ label: 'Give him the ring from your finger', spin: true }] }
    }, {
      tale: ['The little man took the ring and set the wheel spinning again. By morning all the straw had been spun into glittering gold.'],
      act: { t: 'go', label: 'Wait for morning' }
    }]
  });

  scenes.push({
    id: 'night-3', theme: 'night', title: 'The Third Night', next: 'debt',
    steps: [{
      tale: [
        'While the king was ecstatic at this result, he still did not have enough gold. He ordered the girl to be taken to an even bigger straw-filled room. “Spin this tonight too,” he commanded, “and if you succeed, you shall be my wife.” She might only be a miller’s daughter, he thought to himself, but he would not find a richer wife in the whole world.',
        'Once she was alone, the little man visited her for the third time.',
        '<p><span class="said">“What will you give me if I spin the straw this time?”</span></p>'
      ],
      widget: { type: 'rooms', n: 3 },
      notes: [
        { k: 'world', y: '2025', h: 'The third room is to scale too, around 39 billion tonnes in one year.' }
      ],
      act: { t: 'choose', options: [{ label: '“I have nothing left to give”' }] }
    }, {
      tale: ['<p><span class="said">“Then promise me, when you are queen, your first child.”</span></p>'],
      act: { t: 'choose', options: [
        { label: 'Promise him the child', spin: true },
        { label: 'Refuse', ghost: true, dead: 'She ran to the door. It was locked, and the king had the key.' }
      ] }
    }, {
      tale: ['“Who knows whether that will ever happen?” mused the miller’s daughter. As she could not think of any other way to help herself, she promised the little man what he wanted, and he again spun the straw into gold.'],
      notes: [
        { k: 'tale', y: '1857', h: '“Who knows whether that will ever happen?” is how the Grimms put this and I made no alterations, as it already has the ring of all the arguments which have been put forward in favour of paying later.' },
        { k: 'world', h: 'While the first thing she gave up was of little importance to her, the second was of significance. The third, however, was someone who had yet to be born and so could not be asked.' }
      ],
      act: { t: 'go', label: 'Wait for morning' }
    }]
  });

  /* ------------------------------------------------------------------ the debt */
  scenes.push({
    id: 'debt', theme: 'night', title: 'A Year Later', next: 'day-1',
    steps: [{
      tale: [
        'When the king came to visit in the morning and saw that all was as he required, he married the girl. The miller’s lovely daughter thus became a queen.',
        'One year later she gave birth to a lovely child. She no longer thought about the little man. Yet suddenly he appeared in her room once again.',
        '<p><span class="said">“Now give me what you promised.”</span></p>'
      ],
      notes: [
        { k: 'tale', y: '1857', h: 'Although the poor girl has become a queen, nothing else in the kingdom has changed, the same king continues to rule and remains just as greedy for gold as before.' },
        { k: 'world', y: '2021', h: 'Those born in 2020 can expect to experience between two and seven times as many climate-related extreme weather events in their lifetime as those born in 1960, mostly heat waves, and that is assuming governments only keep to their existing pledges.' }
      ],
      act: { t: 'choose', options: [{ label: 'Offer him all the riches of the kingdom' }] }
    }, {
      tale: [
        '<p><span class="said">“No. Something living is dearer to me than all the treasures of the world.”</span></p>',
        'The queen then began to sob so bitterly that the little man felt compassion for her.',
        '<p><span class="said">“I will give you three days. If by then you know my name, you may keep your child.”</span></p>'
      ],
      notes: [
        { k: 'tale', y: '1857', h: 'Again this is all from the Grimms. Interestingly it is the villain who recognizes that living things can be of greater value than gold, and he is also the only character who keeps all of his promises.' }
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

  var MAGI = { k: 'tale', y: '1857', h: 'Caspar, Melchior and Balthazar are the first three names tried by the Grimms’ queen. These are the names tradition gives to the three wise men, so her first guesses are all kings.' };
  var CURIOUS = { k: 'tale', y: '1857', h: 'This is one of the Grimms’ second-day names, as translated by Margaret Hunt in 1884. In German they are Rippenbiest, Hammelswade and Schnürbein, absurd compound words which are somewhat like how official language sounds to people outside it.' };

  scenes.push({
    id: 'day-1', theme: 'day', title: 'The First Day', next: 'day-2',
    steps: [{
      tale: [
        'Throughout the night the queen pondered over all the names she had ever heard. The following day she started with “Caspar”, then “Melchior”, then “Balthazar”, and carried on like that, listing every name she could think of.',
        'These were names everyone in the kingdom was familiar with. Since before the girl’s birth, heralds had been shouting them out in every square, yet no one had ever questioned who was paying the heralds.',
        '<p class="aside-line">Select a name to present to the little man.</p>'
      ],
      widget: day({
        type: 'names', id: 'd1', next: 'Let the sun go down', to: 'day-2',
        list: [
          { name: 'Carbon Footprint', note: { k: 'world', y: '2004', h: 'Oil company BP, in a campaign by the advertising agency Ogilvy &amp; Mather, produced a “carbon footprint calculator” so that individuals could work out their own share of the blame. Although BP did not originate the term, it was their advertising which popularized it.' } },
          { name: 'Human Nature', note: { k: 'world', h: 'Human nature is a convenient name to offer as it cannot be sent a bill.' } },
          { name: 'Not Yet Proven', note: { k: 'world', y: '1998', h: 'A plan which was leaked from the American Petroleum Institute lists when “victory will be achieved”, and the first item on the list is: <q>Average citizens “understand” (recognize) uncertainties in climate science.</q>' } },
          { name: 'All of Us', note: { k: 'world', y: '2024', h: 'In fact four fifths of the world’s carbon dioxide from ' + N + ' and cement between 2016 and 2022 can be traced to just 57 producers, these include both companies and states.' } }
        ],
        old: [
          { name: 'Caspar', reply: '“No.”', note: MAGI },
          { name: 'Melchior', reply: '“No.”' },
          { name: 'Balthazar', reply: '“No.”' }
        ]
      }),
      notes: [
        { k: 'tale', y: '1857', h: 'Following three nights of spinning there are three days of guessing, and although the threes are from the Grimms’ story, the names in bold on this page come from our own world.' }
      ]
    }]
  });

  scenes.push({
    id: 'day-2', theme: 'day', title: 'The Second Day', next: 'day-3',
    steps: [{
      tale: [
        'On the second day, she arranged for information to be gathered from across the surrounding country regarding local names. She then gave the little man the oddest and most unusual names she had been told. “Perhaps your name is Shortribs, or Sheepshanks, or Laceleg?”',
        'The most unusual names originated from the grand councils. These were meetings which occurred once a year and brought together all the kingdoms in the world, and no word could be written down unless every kingdom approved of it.'
      ],
      widget: day({
        type: 'names', id: 'd2', next: 'Let the sun go down', to: 'day-3',
        list: [
          { name: 'Anthropogenic Emissions', note: { k: 'world', y: '2015', h: 'Despite nearly every nation on Earth adopting the Paris Agreement, not once does it use the words ' + N + ', coal or oil, and even the word “gas” only appears within the term “greenhouse gas”.' } },
          { name: 'Net Zero by Mid-Century', note: { k: 'world', h: 'While it sets a date for when the room should no longer be filling up, there is no mention of who is filling it.' } },
          { name: 'Natural Gas', reply: '“That is what one of my brothers likes to be called. It is not my name.”', note: { k: 'world', h: 'The gas is mostly methane, yet the word “natural” makes it sound cleaner than it is, and the industry has long marketed it as a “bridge fuel”.' } },
          { name: 'Unabated Coal Power', reply: '“That is my eldest brother, and only when he is unabated. It is not my name.”', note: { k: 'world', y: '2021', h: 'At the 26th summit in Glasgow, for the first time ever a summit decision called for burning less coal, however what it actually asks for is a <q>phasedown of unabated coal power</q>.' } }
        ],
        old: [
          { name: 'Shortribs', reply: '“No.”', note: CURIOUS },
          { name: 'Sheepshanks', reply: '“No.”' },
          { name: 'Laceleg', reply: '“No.”' }
        ]
      }),
      notes: [
        { k: 'tale', y: '1857', h: 'The second day’s names are intended to sound unusual, and in the Grimms’ German they are deliberately grotesque.' }
      ]
    }]
  });

  scenes.push({
    id: 'day-3', theme: 'day', title: 'The Third Day', next: 'named', art: ART.fire,
    steps: [{
      tale: [
        'On the third day, the messenger returned and reported that he had not found a single new name. However, while rounding a tall mountain at the forest’s edge, where the fox and the hare bid each other goodnight, he had noticed a tiny house. In front of it there was a fire, and around the fire a ridiculous little man was hopping on one leg and singing:',
        '<blockquote class="song"><span>“Today I drill, tomorrow burn,</span><span>the next I’ll have the young queen’s child.</span><span>Ha! glad am I that none will learn</span><span>that <mark class="hl">Fossil Fuel</mark> is what I’m styled.”</span></blockquote>'
      ],
      notes: [
        { k: 'tale', y: '1884', h: 'This is how Margaret Hunt translated the Grimms’ verse: <q>To-day I bake, to-morrow brew, the next I’ll have the young Queen’s child. Ha! glad am I that no one knew that Rumpelstiltskin I am styled.</q> I have changed his two chores and one rhyme and also altered the name.' },
        { k: 'tale', y: '1812', h: 'Who finds out the name changes between versions. It is a maid in the Grimms’ 1810 manuscript, the king out hunting in 1812 and from 1819 a messenger sent by the queen herself, however in none of these versions is this person’s own name given.' }
      ],
      act: { t: 'go', label: 'Ask if the song is real' }
    }, {
      tale: [
        'It is all true. Below is the paper the song was sung from.',
        '<div class="memo"><div class="memo-head"><span>Exxon Research and Engineering Company</span><span>1978</span></div><blockquote>“… there is general scientific agreement that the most likely manner in which mankind is influencing the global climate is through carbon dioxide release from the burning of fossil fuels.”</blockquote><p>James F. Black, senior scientist at Exxon. This is a written version of a presentation he made internally at Exxon in May 1978. It was an update of a similar presentation he had made to Exxon’s management committee during the preceding summer. Journalists released it in 2015.</p></div>'
      ],
      notes: [
        { k: 'world', y: '2015', h: 'Although the fire had been burning since 1977, the messenger did not bring word of it to the queen until 2015, so there were thirty-eight years of guessing in between.' }
      ],
      act: { t: 'go', label: 'Send for the little man' }
    }, {
      tale: [
        'You can imagine how relieved the queen was to finally have the name. Shortly afterwards, the little man appeared once again.',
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
        { k: 'tale', y: '1857', h: 'The Grimms’ queen makes the little man wait for her answer, first she asks “Is your name Conrad?” and then “Is your name Harry?” and each time he responds “No”. You can keep him waiting too, he responds to more names than you might expect.' }
      ]
    }]
  });

  /* ------------------------------------------------------------------ named */
  scenes.push({
    id: 'named', theme: 'day', title: '“The devil has told you that!”', next: 'cover', solved: 'His name', cap: false,
    steps: [{
      tale: [
        '“The devil has told you that!” shrieked the little man. “The devil has told you that!”',
        'However, it was not the devil who had told the queen. She had heard it from a messenger, who had simply repeated the little man’s own song.'
      ],
      notes: [
        { k: 'world', y: '2009', h: 'Shortly before a climate summit, climate scientists’ emails were taken without authorization and released as supposed evidence of a hoax. Formal investigations confirmed that no fraud had occurred, and blaming the devil for the message is precisely what the little man does here.' }
      ],
      act: { t: 'go', label: 'See how it ends' }
    }, {
      tale: ['The Grimms could never quite settle on what should happen to the little man next. They devised three different endings.'],
      sideArt: ART.court,
      widget: { type: 'endings', list: [
        { y: '1810', t: 'He flies out of the window on a cooking ladle.' },
        { y: '1812', t: 'He runs away angrily, and never comes back.' },
        { y: '1857', t: 'In his anger he drives his right foot so deep into the earth that he sinks to the waist. Then in his rage he seizes his left foot with both hands and tears himself in two.', tear: true },
        { y: '2026', t: 'He does none of these things.', now: true }
      ] },
      notes: [
        { k: 'tale', h: 'Deliberately altering part of a story to give it a fresh meaning is what is meant by fracturing it, and given that the Grimms themselves revised their ending on two occasions, it seemed fair to devise a fourth version.' }
      ],
      act: { t: 'go', label: 'What does he do?' }
    }, {
      tale: [
        'He stamped his foot, but the floor did not give way, because it was a good floor and he had spun it himself.',
        'The little man then adjusted his coat and bowed to the queen.',
        '<p><span class="said">“Very well. That was my name. From today you may call me something else.”</span></p>'
      ],
      widget: { type: 'rebrand', list: [
        { name: 'Beyond Petroleum', was: 'BP, 2000' },
        { name: 'Equinor', was: 'Statoil, 2018' },
        { name: 'TotalEnergies', was: 'Total, 2021' },
        { name: 'Transition Fuel', was: 'gas, most years' }
      ] },
      notes: [
        { k: 'world', y: '2023', h: 'The 28th summit, which was chaired by the head of a national oil company, took place in Dubai, and here for the first time ever a summit decision called on the world to move away from ' + N + '.' },
        { k: 'world', y: '2026', h: 'However, no subsequent summit has done this. Even though over 80 countries requested a plan in 2025, the final text left the words out, and then in November 2026 the 31st summit concluded with no agreement at all after the draft text had removed every mention of ' + N + '.' },
        { k: 'world', y: '2017', h: 'Sometimes though the new name is genuine. For instance DONG (Danish Oil and Natural Gas) rebranded itself as Ørsted, it has since sold off its oil and gas fields and now generates most of its power from wind.' }
      ],
      act: { t: 'go', label: 'And the queen?' }
    }, {
      tale: [
        'The queen looked around her. Her crown had been spun into gold on the first night, and the walls on the second. The bread and lamp on her table, as well as the path to the castle door, had all been spun in the third room, the largest one.',
        'While she had managed to keep her child, she had not unspun the gold.'
      ],
      notes: [
        { k: 'world', y: '2025', h: 'Coal, oil and gas continue to provide 86% of the world’s energy supply.' },
        { k: 'tale', y: '1857', h: 'In the Grimms’ story the miller, king and queen all get to keep the things the little man made for them and only he is punished. I did not feel that a version about us should let them off so easily.' }
      ],
      act: { t: 'go', label: 'And the child?' }
    }, {
      tale: [
        'Before she was even born, the child had been promised away, and no attempt had been made to consult her. When she grew up, she learned the name as well.',
        'Unlike her mother, she did not offer the little man treasure, nor did she cry. Instead, she went to seek out a judge and took along the little man, the king and the miller who had made the boast.'
      ],
      notes: [
        { k: 'world', y: '2023', h: 'In the USA, sixteen young people successfully sued the state of Montana on the basis that it had failed to consider how supporting ' + N + ' would affect their future, and Montana’s Supreme Court upheld this decision in 2024.' },
        { k: 'world', y: '2025', h: 'A campaign started by 27 law students in Vanuatu eventually reached the International Court of Justice, and its advisory opinion says that a nation which does not protect the climate, for example by licensing or subsidizing ' + N + ', could be violating international law.' }
      ],
      act: { t: 'go', label: 'How does that end?' }
    }, {
      tale: [
        '<p class="closing">No edition has an ending for this yet.</p>',
        'In every version of the story, the name is discovered by someone the tale never names. In one it is a maid; in another, the king out hunting; in the last, a messenger. Now that you know what he is called, it is your turn to be the messenger.'
      ],
      widget: { type: 'finish', share: 'Pass the name on', score: 'See the score', about: 'About this retelling', again: 'Start again from the cover' }
    }]
  });

  /* ------------------------------------------------------------------ judging a typed name */
  var VARIANTS = { k: 'tale', h: 'He has been known by various names, Tom Tit Tot, Whuppity Stoorie, Purzinigele and Kinkach Martinko among them, and folklorists categorize all of these together under one number, ATU 500, “The Name of the Supernatural Helper”.' };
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
      { year: 1900, gt: 1.97, cols: 2, cap: '2 billion tonnes of CO₂' },
      { year: 1960, gt: 9.38, cols: 3, cap: '9 billion tonnes of CO₂' },
      { year: 2025, gt: 39.0, cols: 8, cap: '39 billion tonnes of CO₂' }
    ],
    // the moon fills as the debt grows; the sun climbs as the days run out
    sky: {
      boast: { moon: 0.14 }, 'night-1': { moon: 0.32 }, 'night-2': { moon: 0.56 }, 'night-3': { moon: 1 },
      debt: { moon: 0.6, wane: true }, 'day-1': { sun: 0.3 }, 'day-2': { sun: 0.65 }, 'day-3': { sun: 1 }, named: { sun: 1 }
    },
    roomsUnit: 'billion tonnes of CO₂',
    roomsKey: 'For every bale he spins into gold, a billion tonnes of carbon dioxide from burning ' + N + ' went into the air that year.',
    roomsAlt: function (n) { return 'A chart drawn as rooms stacked with straw bales. Each bale becomes a bar of gold and a puff of smoke, and each puff is a billion tonnes of carbon dioxide. ' + ['One small room: 1900, 2 billion tonnes of carbon dioxide.', 'Two rooms: 1900, 2 billion tonnes, and 1960, 9 billion tonnes, more than four times the size.', 'Three rooms: 1900, 2 billion tonnes. 1960, 9 billion. 2025, 39 billion, far larger than the other two together.'][n - 1]; },
    judge: judge, scoreHTML: scoreHTML, shareText: shareText, about: about, N: N, ART: ART
  };
})();
