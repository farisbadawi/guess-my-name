/* Guess My Name: the About page.
   What was changed, why it is a game, which course ideas it leans on, and every source. */
(function () {
  'use strict';
  var T = window.TALE;

  var chapters = [
    ['boast', 'Once upon a time'], ['night-1', 'The first night'], ['night-2', 'The second night'], ['night-3', 'The third night'],
    ['debt', 'A year later'], ['day-1', 'The first day'], ['day-2', 'The second day'], ['day-3', 'The third day'], ['named', 'The ending']
  ].map(function (c) { return '<button type="button" class="name" data-go="' + c[0] + '">' + c[1] + '</button>'; }).join('');

  var variants = [
    ['Tom Tit Tot', 'England'], ['Whuppity Stoorie', 'Scotland'], ['Purzinigele', 'Austria'], ['Tarandandò', 'Italy'], ['Kinkach Martinko', 'Slavic']
  ].map(function (v) { return '<li>' + v[0] + '<small>' + v[1] + '</small></li>'; }).join('');

  function cite(items) { return '<ul class="cite-list">' + items.map(function (i) { return '<li>' + i + '</li>'; }).join('') + '</ul>'; }
  function a(url) { return '<a href="' + url + '" target="_blank" rel="noopener">' + url.replace(/^https?:\/\//, '') + '</a>'; }

  T.about.html =
  '<header class="scene-head">' +
    '<h1 class="scene-title">About this retelling</h1>' +
    '<p class="about-lede">Guess My Name is my fractured version of the Brothers Grimm’s “Rumpelstiltskin”. I turned it into a story about the climate crisis and about how long it took the world to say out loud what causes it. This page explains what I changed and why I made it a game, and it lists the source for every fact.</p>' +
    '<div class="actions" data-slot="back"></div>' +
  '</header>' +

  '<section><h2>The tale it comes from</h2><div class="body">' +
    '<p>“Rumpelstiltskin” is tale no. 55 in the Grimms’ <em>Children’s and Household Tales</em>. A poor miller boasts to the king that his daughter can spin straw into gold. The king locks her in a room of straw: spin it by morning or die. A little man does the work for her on three nights. She pays him with her necklace, then her ring, then the promise of her first child. When the child is born he comes to collect, but gives her three days to guess his name. A messenger overhears him singing it beside a fire in the forest. She says the name, and he destroys himself in a rage.</p>' +
    '<p>The Grimms kept rewriting it. In their manuscript of 1810 he is called Rumpenstünzchen and flies out of the window on a cooking ladle. In the first edition of 1812 he just runs away. From 1819 he tears himself in two, and the queen’s own messenger is the one who finds the name. The spinning wheel was added later too. One of their sources was Dortchen Wild, a pharmacist’s daughter who later married Wilhelm. That matches Lesson 4.2, where we learned that the Grimms’ sources were educated young women from the middle class and aristocracy, and not the peasants they claimed.</p>' +
    '<figure class="page-fig"><img src="assets/img/khm-1812-p253.jpg" width="810" height="1290" loading="lazy" alt="A photograph of a page from an old book printed in German blackletter type. It is headed 55, Rumpelstilzchen, and has a few handwritten words in the right margin.">' +
    '<figcaption>Page 253 of the first edition, 1812, where “Rumpelstilzchen” begins. This is the Grimms’ own working copy, kept in Kassel. The handwriting in the margin is theirs, which is where the idea for the dated margin notes came from. The blackletter titles come from this page too.</figcaption></figure>' +
    '<p>Folklorists file the tale as type ATU 500, “The Name of the Supernatural Helper” (Lesson 2.2). Because it is a tale type, the same plot turns up in other countries with a differently named helper:</p>' +
    '<ul class="variants">' + variants + '</ul>' +
    '<p>If you type one of these on the third day, the little man recognises it. Lesson 2.2 also pointed out that the index often labels a type by its Grimm version, which shows whose stories the cataloguers knew best. I liked that detail for this project, since it is another case of someone deciding which name becomes the official one.</p>' +
  '</div></section>' +

  '<section><h2>What was fractured</h2><div class="body">' +
    '<p>Lesson 7.3 describes a fractured fairy tale as one that is changed so that its core meaning changes, usually as a political gesture, and it lists six things a writer can change. I tried to change all six.</p>' +
    '<table><thead><tr><th>Changed</th><th>In the Grimms, 1857</th><th>In Guess My Name</th></tr></thead><tbody>' +
    '<tr><td>Characters</td><td>A nameless imp with magic powers. Flat figures: an innocent girl, a wicked helper.</td><td>The little man is fossil fuel, which really did turn dead plants into wealth. He keeps his word, and the miller, the king and the queen are the ones who cannot stop.</td></tr>' +
    '<tr><td>Setting</td><td>“Once upon a time”, nowhere in particular.</td><td>The same castle, but the margin keeps a second calendar that runs from 1900 to 2026, and the three rooms are a chart of real emissions.</td></tr>' +
    '<tr><td>Conflict</td><td>Can she discover a secret?</td><td>Why can she not say something that is already known? Nobody is hiding the name. It is just missing from the list she is given.</td></tr>' +
    '<tr><td>Plot</td><td>She guesses freely for three days.</td><td>For two days she may only choose from names she is handed, by advertisers and by summit texts. The real one comes out of his own records.</td></tr>' +
    '<tr><td>Ending</td><td>He is destroyed. The queen lives on, rich.</td><td>He changes his name and stays, the gold stays as well, and the child takes him to court.</td></tr>' +
    '<tr><td>Point of view</td><td>A narrator watches the queen.</td><td>You play the queen. At the end the tale turns to the child and the messenger, the two people nobody in it asks.</td></tr>' +
    '</tbody></table>' +
    '<h3>The moral, then and now</h3>' +
    '<p>The old tale teaches that knowing a name gives you power over the thing it belongs to. It also suggests, less openly, that you can get out of a bad bargain by luck and that a king’s greed costs him nothing. Lesson 3.1 would call that second part accidentally political.</p>' +
    '<p>My version keeps the first lesson and drops the second. Naming still matters, and I think that is why it was resisted for so long. It just does not finish anything. After the name is said he takes a new one, the kingdom still runs on his gold, and the debt still belongs to someone who never signed it.</p>' +
  '</div></section>' +

  '<section><h2>What it says about the climate crisis</h2><div class="body">' +
    '<h3>Political</h3><p>United Nations climate summits decide by consensus, so the countries that sell a thing can block the word for it. The Paris Agreement of 2015 never uses the words fossil fuel, coal or oil. A summit did not call for moving away from fossil fuels until 2023, at the 28th meeting, and none has repeated it since. The 31st ended the week before this project was due. It finished with no agreement after the draft dropped the words again.</p>' +
    '<h3>Cultural</h3><p>The public did not come up with the names offered on the first day. An oil company’s advertising made the personal “carbon footprint” famous, and an industry group wrote down doubt as a strategy. I read this as an example of what Lesson 3.1 calls discourse, where power and knowledge together decide how a problem can be talked about and therefore who gets blamed.</p>' +
    '<h3>Economic</h3><p>I did not write the king as wicked. He is never satisfied, so each room is larger than the last, and each payment gets pushed back until it lands on someone not yet born. The gold is also real. Coal, oil and gas still supply 86% of the world’s energy, so the queen cannot simply hand it back.</p>' +
    '<h3>Social</h3><p>The first child is the centre of the tale for me. Someone born in 2020 will face several times the climate extremes her grandparents did without having agreed to any of it. For the ending I followed what young people have really done about that, which is go to court.</p>' +
    '<h3>Where it refuses to be simple</h3><p>I tried not to make the little man a cartoon villain. He does the work and keeps his promise, and the people who took his gold end up in court next to him. One company in the notes, Ørsted, shows that a new name can come with a real change. I also did not want the game to pretend that saying the name fixes anything.</p>' +
  '</div></section>' +

  '<section><h2>Why a guessing game</h2><div class="body">' +
    '<p>The assignment asks for a medium from our daily media habits. Daily word puzzles are a familiar one: you get a small guessing game and a result to send to friends. “Rumpelstiltskin” is already a guessing game, so the fit was easy. There are four places where the format helps make the argument.</p>' +
    '<h3>The answer box that will not take your answer</h3><p>On the first two days there is a text box you cannot type in. You may already know the answer, and the game will not let you give it. I wanted players to feel that, because it is the situation the whole tale is about.</p>' +
    '<h3>The bars</h3><p>In every note before the third day the name is blacked out. Once you say it the bars disappear, including in the notes from the first night if you go back.</p>' +
    '<h3>The rooms</h3><p>The three rooms of straw are also a chart. Each one is sized so that its area matches the carbon dioxide released by fossil fuels in 1900, 1960 and 2025.</p>' +
    '<h3>The score, and passing it on</h3><p>Daily games end with a result to share. Here your score is shown next to the world’s, and sharing it puts you in the messenger’s role. Lesson 3.2 uses Walter Benjamin to suggest that social media is a new “community of listeners”, a return of oral storytelling. Lesson 2.2 says that fracturing “reintroduces ancestral flexibility” into a fixed literary text. I think a game does a bit of both, because each player offers different names and ends up with a slightly different version.</p>' +
  '</div></section>' +

  '<section><h2>Course ideas at work</h2><div class="body">' +
    '<p>Jack Zipes writes that fairy tales are “filled with all sorts of power struggles over kingdoms, rightful rule, money, women, children and land”. “Rumpelstiltskin” has almost every item on that list, which is why this subject fit into it without changing the plot much.</p>' +
    '<table><thead><tr><th>Idea</th><th>Lesson</th><th>Where it shows up</th></tr></thead><tbody>' +
    '<tr><td>Fracturing</td><td>2.2, 7.3</td><td>All six kinds of change, set out in the table above. The Grimms’ own three endings are shown and struck out before the new one.</td></tr>' +
    '<tr><td>Tale type, version, variant</td><td>2.2</td><td>ATU 500. The little man answers to his names from other countries if you type them.</td></tr>' +
    '<tr><td>Editions and editing</td><td>3.2, 5.1</td><td>The notes about the tale are dated by edition, so you can see what the Grimms changed, such as the spinning wheel, the ending and who finds the name.</td></tr>' +
    '<tr><td>Discourse</td><td>3.1</td><td>The lists of names you are allowed to say, and the locked box. I mean the tale as a small counter-discourse.</td></tr>' +
    '<tr><td>Politics of the fairy tale</td><td>3.1</td><td>The king’s unpunished greed is accidentally political. My version is political on purpose.</td></tr>' +
    '<tr><td>Social mobility without change</td><td>5.1, 7.2</td><td>The miller’s daughter becomes a queen and nothing else about the kingdom changes. In my version that is the problem.</td></tr>' +
    '</tbody></table>' +
  '</div></section>' +

  '<section><h2>Sources</h2><div class="body">' +
    '<h3>The tale</h3>' + cite([
      'Grimm, Jacob and Wilhelm. “Rumpelstiltskin” (1857 edition), translated by D. L. Ashliman. ' + a('https://sites.pitt.edu/~dash/grimm055.html'),
      'Grimm, Jacob and Wilhelm. “Rumpelstiltskin”, translated by Margaret Hunt, 1884. ' + a('https://en.wikisource.org/wiki/Grimm%27s_Household_Tales,_Volume_1/Rumpelstiltskin'),
      'Ashliman, D. L. “The Name of the Helper: Folktales of Type 500”, which includes the 1812 version and the versions from other countries. ' + a('https://sites.pitt.edu/~dash/type0500.html')
    ]) +
    '<h3>From the course</h3>' + cite([
      'GMST 121 lecture slides by Biz Nijdam and Caroline Brown, Lessons 2.2, 3.1, 3.2, 4.2, 5.1, 7.2 and 7.3.',
      'Zipes, Jack. “Breaking the Magic Spell: Politics and the Fairy Tale.” <em>New German Critique</em>, no. 6, 1975. Quoted in Lesson 3.1.',
      'Benjamin, Walter. “The Storyteller.” Discussed in Lesson 3.2.'
    ]) +
    '<h3>Where the facts come from</h3>' + cite([
      'Emissions in 1900, 1960 and 2025: Our World in Data, “Annual CO₂ emissions”. ' + a('https://ourworldindata.org/grapher/annual-co2-emissions-per-country?country=~OWID_WRL'),
      'Children born in 2020: Thiery et al., <em>Science</em>, 2021. ' + a('https://doi.org/10.1126/science.abi7339'),
      'BP and the carbon footprint: Kate Yoder, “Footprint Fantasy”, <em>Grist</em>, 2020. ' + a('https://grist.org/energy/footprint-fantasy/'),
      'The 1998 “victory will be achieved” plan: American Petroleum Institute, scan at Climate Files. ' + a('https://www.climatefiles.com/exxonmobil/1998-global-climate-science-communications-team-action-plan'),
      'The 57 producers: InfluenceMap, Carbon Majors report, 2024. ' + a('https://influencemap.org/pressrelease/Carbon-Majors-57-fossil-fuel-and-cement-producers-linked-to-80-of-global-fossil-CO2-emissions-since-the-Paris-Agreement-27590'),
      'The Paris Agreement text, 2015. ' + a('https://treaties.un.org/doc/Treaties/2016/02/20160215%2006-03%20PM/Ch_XXVII-7-d.pdf'),
      'What the summits said in 2021, 2023 and 2025: Carbon Brief’s summaries of ' + '<a href="https://www.carbonbrief.org/cop26-key-outcomes-agreed-at-the-un-climate-talks-in-glasgow/" target="_blank" rel="noopener">COP26</a>, <a href="https://www.carbonbrief.org/cop28-key-outcomes-agreed-at-the-un-climate-talks-in-dubai/" target="_blank" rel="noopener">COP28</a> and <a href="https://www.carbonbrief.org/cop30-key-outcomes-agreed-at-the-un-climate-talks-in-belem/" target="_blank" rel="noopener">COP30</a>.',
      'The 2026 summit: UN News, 22 November 2026. ' + a('https://news.un.org/en/story/2026/11/1168855'),
      'The Exxon paper: “Exxon’s Own Research Confirmed Fossil Fuels’ Role in Global Warming Decades Ago”, <em>InsideClimate News</em>, 2015. ' + a('https://insideclimatenews.org/news/16092015/exxons-own-research-confirmed-fossil-fuels-role-in-global-warming/'),
      'The stolen emails: Union of Concerned Scientists. ' + a('https://www.ucs.org/resources/debunking-misinformation-about-stolen-climate-emails'),
      'Ørsted’s name change. ' + a('https://orsted.com/en/media/news/2017/10/we-are-changing-our-company-name-to-orsted'),
      'Share of world energy: Energy Institute, <em>Statistical Review of World Energy 2026</em>. ' + a('https://www.energyinst.org/statistical-review'),
      'The court cases: <em>Held v. Montana</em> ' + a('https://www.spokesman.com/stories/2024/dec/18/montana-supreme-court-affirms-decision-in-held-his/') + ' and the International Court of Justice opinion, explained by Carbon Brief ' + a('https://www.carbonbrief.org/icj-what-the-world-courts-landmark-opinion-means-for-climate-change/')
    ]) +
  '</div></section>' +

  '<section><h2>Pictures and type</h2><div class="body">' +
    '<p>None of the pictures were generated. They were all drawn and printed between 1823 and 1909 and are in the public domain. They have been recoloured to match the two inks of the page.</p>' +
    cite([
      'Walter Crane, the two “Rumpelstiltskin” decorations from <em>Household Stories</em>, 1882.',
      'George Cruikshank, the court scene, designed in 1823 for the first English Grimm (Lesson 4.1).',
      'Otto Ubbelohde, the fire in the forest, 1909.',
      'Page 253 of the Grimms’ own copy of the 1812 first edition, Kassel.',
      'All four are from Wikimedia Commons. The fonts are Grenze Gotisch, Besley and Schibsted Grotesk, which are free to use.'
    ]) +
    '<p class="closing-credit">Made by Faris Badawi for GMST 121, Fairy Tales and Popular Culture, at the University of British Columbia. November 2026.</p>' +
    '<h3>Jump to a page</h3><div class="chapter-list">' + chapters + '</div>' +
  '</div></section>';
})();
