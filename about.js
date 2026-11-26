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
    ['Tom Tit Tot', 'England'], ['Whuppity Stoorie', 'Scotland'], ['Purzinigele', 'Austria'], ['Tarandandò', 'Italy'],
    ['Winterkölbl', 'Hungary'], ['Hoppetînken', 'Germany'], ['Gwarwyn-a-throt', 'Wales'], ['Tríopla Trúpla', 'Ireland'], ['Kinkach Martinko', 'Slavic']
  ].map(function (v) { return '<li>' + v[0] + '<small>' + v[1] + '</small></li>'; }).join('');

  function cite(items) { return '<ul class="cite-list">' + items.map(function (i) { return '<li>' + i + '</li>'; }).join('') + '</ul>'; }
  function a(url) { return '<a href="' + url + '" target="_blank" rel="noopener">' + url.replace(/^https?:\/\//, '') + '</a>'; }

  T.about.html =
  '<header class="scene-head">' +
    '<h1 class="scene-title">About this retelling</h1>' +
    '<p class="about-lede">Guess My Name is the Brothers Grimm’s “Rumpelstiltskin”, fractured into a story about the climate crisis and the three decades it took the world to say what causes it. This page sets out what was changed, why it is a game, and where every fact comes from.</p>' +
    '<div class="actions" data-slot="back"></div>' +
  '</header>' +

  '<section><h2>The tale it comes from</h2><div class="body">' +
    '<p>“Rumpelstiltskin” is tale no. 55 in the Grimms’ <em>Children’s and Household Tales</em>. A poor miller boasts to the king that his daughter can spin straw into gold. The king locks her in a room of straw: spin it by morning or die. A little man does the work for her on three nights. She pays him with her necklace, then her ring, then the promise of her first child. When the child is born he comes to collect, but gives her three days to guess his name. A messenger overhears him singing it beside a fire in the forest. She says the name, and he destroys himself in a rage.</p>' +
    '<p>The Grimms kept rewriting it. In their manuscript of 1810 he is called Rumpenstünzchen and flies out of the window on a cooking ladle. In the first edition of 1812 he simply runs away. From 1819 he tears himself in two, and it is the queen’s own messenger who finds the name. The spinning wheel is a later addition as well. One of their sources was Dortchen Wild, a pharmacist’s daughter who later married Wilhelm, which fits what Lesson 4.2 says about who really told the Grimms their tales: educated young women, not peasants.</p>' +
    '<figure class="page-fig"><img src="assets/img/khm-1812-p253.jpg" width="810" height="1290" loading="lazy" alt="A photograph of a page from an old book printed in German blackletter type. It is headed 55, Rumpelstilzchen, and has a few handwritten words in the right margin.">' +
    '<figcaption>Page 253 of the first edition, 1812, where “Rumpelstilzchen” begins. This is the Grimms’ own working copy, kept in Kassel. The handwriting in the margin is theirs. The dated margin notes in this game borrow the habit, and the titles borrow the blackletter.</figcaption></figure>' +
    '<p>Folklorists file the tale as type ATU 500, “The Name of the Supernatural Helper” (Lesson 2.2). It is a tale type, not one German story. The same plot is told about helpers with other names:</p>' +
    '<ul class="variants">' + variants + '</ul>' +
    '<p>On the third day, try typing one of them. Lesson 2.2 also notes that the index tends to label a type by its Grimm version, which says something about whose stories the cataloguers knew best. Even the filing system has a habit of deciding which name counts.</p>' +
  '</div></section>' +

  '<section><h2>What was fractured</h2><div class="body">' +
    '<p>Lesson 7.3 describes a fractured fairy tale as one that is changed so that its core meaning changes, usually as a political gesture, and it lists six things a writer can change. This retelling changes all six.</p>' +
    '<table><thead><tr><th>Changed</th><th>In the Grimms, 1857</th><th>In Guess My Name</th></tr></thead><tbody>' +
    '<tr><td>Characters</td><td>A nameless imp with magic powers. Flat figures: an innocent girl, a wicked helper.</td><td>The little man is fossil fuel itself, the thing that really did turn dead plants into wealth. He keeps his word. The miller, the king and the queen are the ones who cannot stop.</td></tr>' +
    '<tr><td>Setting</td><td>“Once upon a time”, nowhere in particular.</td><td>The same castle, but the margin keeps a second calendar that runs from 1900 to 2026, and the three rooms are a chart of real emissions.</td></tr>' +
    '<tr><td>Conflict</td><td>Can she discover a secret?</td><td>Why can she not say something that is already known? The name is not hidden. It is left off the list.</td></tr>' +
    '<tr><td>Plot</td><td>She guesses freely for three days.</td><td>For two days she may only choose from names she is handed, by advertisers and by summit texts. The real one comes out of his own records.</td></tr>' +
    '<tr><td>Ending</td><td>He is destroyed. The queen lives on, rich.</td><td>He changes his name and stays. The gold stays too. The child goes to court.</td></tr>' +
    '<tr><td>Point of view</td><td>A narrator watches the queen.</td><td>You are the queen. Then the tale turns to the two people it never asked: the child and the messenger.</td></tr>' +
    '</tbody></table>' +
    '<h3>The moral, then and now</h3>' +
    '<p>The old tale teaches that a name is power: say what a thing is called and it loses its hold on you. More quietly, it teaches that a bad bargain can be escaped by luck, and that a king’s greed costs him nothing. Lesson 3.1 calls that kind of detail accidentally political.</p>' +
    '<p>The new moral keeps the first half and breaks the second. Naming still matters, which is why it was resisted for so long. But naming is where the story starts, not where it ends. He takes a new name, the kingdom still runs on his gold, and the debt was signed on behalf of someone else.</p>' +
  '</div></section>' +

  '<section><h2>What it says about the climate crisis</h2><div class="body">' +
    '<h3>Political</h3><p>United Nations climate summits decide by consensus, so a single word can be blocked by the countries that sell the thing it names. The Paris Agreement of 2015 never uses the words fossil fuel, coal or oil. A summit first called for moving away from fossil fuels in 2023, at the 28th meeting. None has repeated it. The 31st ended the week before this project was due, with no agreement, after the draft dropped the words again.</p>' +
    '<h3>Cultural</h3><p>The names offered on the first day were not chosen by the public. The personal “carbon footprint” was made famous by an oil company’s advertising, and doubt was a written strategy. This is what Lesson 3.1 means by discourse: power and knowledge together deciding how a problem can be talked about, and so who gets the blame.</p>' +
    '<h3>Economic</h3><p>The king is not wicked, only never satisfied, and each room is larger than the last. Each payment is put off until it lands on someone not yet born. And the gold is real. Coal, oil and gas still supply 86% of the world’s energy, so the queen cannot simply hand it back.</p>' +
    '<h3>Social</h3><p>The first child is the centre of the tale. Someone born in 2020 will face several times the climate extremes her grandparents did, having agreed to nothing. The ending follows what young people have actually done about that, which is go to court.</p>' +
    '<h3>Where it refuses to be simple</h3><p>The little man is not a cartoon villain. He does the work, names his price and keeps his promise, and the people who took his gold stand in the dock beside him. One company in the notes, Ørsted, shows that a new name can be a real change. And the game does not pretend that saying the name fixes anything.</p>' +
    '<p>One correction against my own argument: the 1992 climate convention does contain the words “fossil fuels”, but only to list countries whose economies depend on producing and selling them. The name was written down once, to protect the trade.</p>' +
  '</div></section>' +

  '<section><h2>Why a guessing game</h2><div class="body">' +
    '<p>The assignment asks for a medium from my own daily media habits. Mine include a daily word puzzle: one small guessing game, and a result to pass on. “Rumpelstiltskin” already is that game. The form carries the argument in four places.</p>' +
    '<h3>The answer box that will not take your answer</h3><p>On the first two days there is a text box you cannot type in. You may know the answer, and the game will not accept it. That feeling is what the tale is about.</p>' +
    '<h3>The bars</h3><p>In every note before the third day the name is blacked out. When you say it, the bars lift, all the way back to the first night.</p>' +
    '<h3>The rooms</h3><p>The three rooms of straw are a chart. Each is drawn so that its area matches the carbon dioxide released by fossil fuels in 1900, 1960 and 2025.</p>' +
    '<h3>The score, and passing it on</h3><p>Daily games end with a result to share. Here your score sits beside the world’s, and sharing it makes you the messenger. Lesson 3.2 uses Walter Benjamin to suggest that social media is a new “community of listeners”, oral storytelling come round again. Lesson 2.2 says that fracturing “reintroduces ancestral flexibility” into a fixed literary text. A game does both. No two readers click through quite the same version.</p>' +
  '</div></section>' +

  '<section><h2>Course ideas at work</h2><div class="body">' +
    '<p>Jack Zipes writes that fairy tales are “filled with all sorts of power struggles over kingdoms, rightful rule, money, women, children and land”. “Rumpelstiltskin” has every item on that list, which is why it could carry this subject without being bent out of shape.</p>' +
    '<table><thead><tr><th>Idea</th><th>Lesson</th><th>Where it shows up</th></tr></thead><tbody>' +
    '<tr><td>Fracturing</td><td>2.2, 7.3</td><td>All six kinds of change, set out in the table above. The Grimms’ own three endings are shown and struck out before the new one.</td></tr>' +
    '<tr><td>Tale type, version, variant</td><td>2.2</td><td>ATU 500. The little man answers to his names from other countries if you type them.</td></tr>' +
    '<tr><td>Editions and editing</td><td>3.2, 5.1</td><td>Every tale note is dated 1810, 1812, 1819, 1857 or 1884, so you can watch the text being changed: the spinning wheel, the ending, who finds the name.</td></tr>' +
    '<tr><td>The Grimms’ sources</td><td>4.2</td><td>Dortchen Wild, in the first margin note. The “folk” was middle class.</td></tr>' +
    '<tr><td>Discourse</td><td>3.1</td><td>The lists of names you are allowed to say, and the locked box. The tale itself is offered as a counter-discourse.</td></tr>' +
    '<tr><td>Politics of the fairy tale</td><td>3.1</td><td>The king’s unpunished greed is accidentally political. This version is expressly so.</td></tr>' +
    '<tr><td>Social mobility without change</td><td>5.1, 7.2</td><td>The miller’s daughter becomes a queen and nothing else about the kingdom moves. Here that is the problem, not the reward.</td></tr>' +
    '<tr><td>Symbols and motifs</td><td>5.1, 9.1</td><td>Straw and gold. The rule of three. The forest as the place where what is hidden can be seen. The name.</td></tr>' +
    '<tr><td>Fairy tale conventions</td><td>2.1</td><td>The vague setting is kept. The flat good and bad characters are deliberately not.</td></tr>' +
    '<tr><td>Oral, literary, digital</td><td>3.2</td><td>A tale that changes with its audience again, and is meant to be passed on.</td></tr>' +
    '</tbody></table>' +
  '</div></section>' +

  '<section><h2>Sources</h2><div class="body">' +
    '<h3>The tale</h3>' + cite([
      'Grimm, Jacob, and Wilhelm Grimm. “Rumpelstilzchen.” <em>Kinder- und Hausmärchen</em>, 1st ed., vol. 1, Realschulbuchhandlung, 1812, no. 55, pp. 253-55.',
      'Grimm, Jacob, and Wilhelm Grimm. “Rumpelstilzchen.” <em>Kinder- und Hausmärchen</em>, 7th ed., vol. 1, Dieterich, 1857, no. 55, pp. 281-84. Translated by D. L. Ashliman, 2002. ' + a('https://sites.pitt.edu/~dash/grimm055.html'),
      'Grimm, Jacob, and Wilhelm Grimm. “Rumpelstiltskin.” <em>Grimm’s Household Tales</em>, translated by Margaret Hunt, vol. 1, George Bell and Sons, 1884. ' + a('https://en.wikisource.org/wiki/Grimm%27s_Household_Tales,_Volume_1/Rumpelstiltskin'),
      'Ashliman, D. L., editor. “The Name of the Helper: Folktales of Type 500.” <em>Folktexts</em>, University of Pittsburgh, 2000-2022. Includes the 1812 text in translation. ' + a('https://sites.pitt.edu/~dash/type0500.html'),
      'Ashliman, D. L. “Rumpelstilzchen von den Brüdern Grimm: Ein Vergleich der Fassungen von 1810, 1812 und 1819.” <em>Folktexts</em>. ' + a('https://sites.pitt.edu/~dash/rumpelstilzchen.html')
    ]) +
    '<h3>Course lectures and readings</h3>' + cite([
      'Nijdam, Biz, and Caroline Brown. GMST 121: Fairy Tales and Popular Culture. Lecture slides, Lessons 2.1, 2.2, 3.1, 3.2, 4.1, 4.2, 5.1, 7.2, 7.3 and 9.1. University of British Columbia.',
      'Benjamin, Walter. “From The Storyteller: Reflections on the Works of Nikolai Leskov.” <em>The Classic Fairy Tales</em>, edited by Maria Tatar, 2nd Norton Critical Edition, W. W. Norton, 2017, pp. 356-363.',
      'Multilingual Folk Tale Database. MFTD. Used in Lesson 2.2 for the ATU index.',
      'Tatar, Maria. <em>The Hard Facts of the Grimms’ Fairy Tales</em>. Expanded ed., Princeton University Press, 2003.',
      'Zipes, Jack. “Breaking the Magic Spell: Politics and the Fairy Tale.” <em>New German Critique</em>, no. 6, 1975, pp. 116-35.',
      'Zipes, Jack. <em>Fairy Tales and the Art of Subversion</em>. 2nd ed., Routledge, 2006.',
      'Zipes, Jack. Introduction. <em>The Complete Fairy Tales of the Brothers Grimm</em>, Bantam, 2003, pp. xvii-xxxi.'
    ]) +
    '<h3>The world, in the order the notes appear</h3>' + cite([
      '<b>1900, 1960, 2025.</b> Our World in Data. “Annual CO₂ emissions.” Fossil fuels and industry, from the Global Carbon Budget 2026. ' + a('https://ourworldindata.org/grapher/annual-co2-emissions-per-country?country=~OWID_WRL'),
      '<b>2021.</b> Thiery, Wim, et al. “Intergenerational Inequities in Exposure to Climate Extremes.” <em>Science</em>, vol. 374, no. 6564, 2021, pp. 158-60. ' + a('https://doi.org/10.1126/science.abi7339'),
      '<b>2004.</b> Yoder, Kate. “Footprint Fantasy.” <em>Grist</em>, 26 Aug. 2020. ' + a('https://grist.org/energy/footprint-fantasy/'),
      '<b>1998.</b> American Petroleum Institute. “Global Climate Science Communications Action Plan.” Apr. 1998. Scan at Climate Files. ' + a('https://www.climatefiles.com/exxonmobil/1998-global-climate-science-communications-team-action-plan'),
      '<b>2024.</b> InfluenceMap. “Carbon Majors: 57 Fossil Fuel and Cement Producers Linked to 80% of Global Fossil CO2 Emissions Since the Paris Agreement.” 4 Apr. 2024. ' + a('https://influencemap.org/pressrelease/Carbon-Majors-57-fossil-fuel-and-cement-producers-linked-to-80-of-global-fossil-CO2-emissions-since-the-Paris-Agreement-27590'),
      '<b>2015.</b> United Nations. <em>Paris Agreement</em>. 12 Dec. 2015. Certified text, UN Treaty Collection. ' + a('https://treaties.un.org/doc/Treaties/2016/02/20160215%2006-03%20PM/Ch_XXVII-7-d.pdf'),
      '<b>Natural gas.</b> U.S. Energy Information Administration. “Natural Gas Explained.” ' + a('https://www.eia.gov/energyexplained/natural-gas/') + ' And Center for Climate Integrity. “The Fraud of ‘Clean’ Natural Gas.” 2026. ' + a('https://climateintegrity.org/evidence/gas-deception'),
      '<b>2021.</b> Carbon Brief. “COP26: Key Outcomes Agreed at the UN Climate Talks in Glasgow.” Nov. 2021. ' + a('https://www.carbonbrief.org/cop26-key-outcomes-agreed-at-the-un-climate-talks-in-glasgow/'),
      '<b>1978.</b> Black, James F. “The Greenhouse Effect.” Transcript of a talk, 18 May 1978, Exxon Research and Engineering Company. Scan published by InsideClimate News, 2015. ' + a('https://insideclimatenews.org/wp-content/uploads/2015/09/James-Black-1977-Presentation.pdf'),
      '<b>2015.</b> Banerjee, Neela, Lisa Song, and David Hasemyer. “Exxon’s Own Research Confirmed Fossil Fuels’ Role in Global Warming Decades Ago.” <em>InsideClimate News</em>, 16 Sept. 2015. ' + a('https://insideclimatenews.org/news/16092015/exxons-own-research-confirmed-fossil-fuels-role-in-global-warming/'),
      '<b>2023.</b> Supran, Geoffrey, Stefan Rahmstorf, and Naomi Oreskes. “Assessing ExxonMobil’s Global Warming Projections.” <em>Science</em>, vol. 379, 2023. ' + a('https://doi.org/10.1126/science.abk0063'),
      '<b>2009.</b> Union of Concerned Scientists. “Debunking Misinformation About Stolen Climate Emails.” 2011. ' + a('https://www.ucs.org/resources/debunking-misinformation-about-stolen-climate-emails'),
      '<b>2023.</b> Carbon Brief. “COP28: Key Outcomes Agreed at the UN Climate Talks in Dubai.” Dec. 2023. ' + a('https://www.carbonbrief.org/cop28-key-outcomes-agreed-at-the-un-climate-talks-in-dubai/') + ' Lobbyist count: Kick Big Polluters Out, 5 Dec. 2023. ' + a('https://kickbigpollutersout.org/articles/release-record-number-fossil-fuel-lobbyists-attend-cop28'),
      '<b>2025.</b> Carbon Brief. “COP30: Key Outcomes Agreed at the UN Climate Talks in Belém.” Nov. 2025. ' + a('https://www.carbonbrief.org/cop30-key-outcomes-agreed-at-the-un-climate-talks-in-belem/'),
      '<b>2026.</b> UN News. “COP31 Ends Without Climate Pact as UN Chief Warns There Is ‘No Ambiguity in the Science’.” 22 Nov. 2026. ' + a('https://news.un.org/en/story/2026/11/1168855'),
      '<b>New names.</b> Equinor, 16 May 2018. ' + a('https://www.equinor.com/news/archive/16may2018-changes-name-equinor') + ' Ørsted, 2 Oct. 2017 and 31 Aug. 2024. ' + a('https://orsted.com/en/media/news/2017/10/we-are-changing-our-company-name-to-orsted') + ' TotalEnergies, shareholder meeting of 28 May 2021.',
      '<b>2025.</b> Energy Institute. <em>Statistical Review of World Energy 2026</em>. ' + a('https://www.energyinst.org/statistical-review'),
      '<b>2023.</b> <em>Held v. State of Montana</em>. Ruling of 14 Aug. 2023, affirmed by the Montana Supreme Court, 18 Dec. 2024. ' + a('https://www.spokesman.com/stories/2024/dec/18/montana-supreme-court-affirms-decision-in-held-his/'),
      '<b>2025.</b> International Court of Justice. <em>Obligations of States in Respect of Climate Change</em>. Advisory Opinion, 23 July 2025, para. 427. ' + a('https://www.icj-cij.org/sites/default/files/case-related/187/187-20250723-adv-01-00-en.pdf'),
      '<b>1992.</b> United Nations Framework Convention on Climate Change. Article 4, paragraph 8(h). ' + a('https://unfccc.int/files/essential_background/background_publications_htmlpdf/application/pdf/conveng.pdf')
    ]) +
  '</div></section>' +

  '<section><h2>Pictures and type</h2><div class="body">' +
    '<p>No picture here was generated. Each one was drawn and printed between 1823 and 1909, is in the public domain, and has been recoloured into the two inks of the page.</p>' +
    cite([
      'Crane, Walter. Headpiece and tailpiece to “Rumpelstiltskin.” <em>Household Stories from the Collection of the Brothers Grimm</em>, translated by Lucy Crane, Macmillan, 1882. Scans from the Internet Archive, by way of Wikimedia Commons.',
      'Cruikshank, George. “Rumpel-stilts-kin.” Designed for <em>German Popular Stories</em>, 1823, the first English translation of the Grimms (Lesson 4.1). This printing from <em>Grimm’s Goblins</em>, 1876. Wikimedia Commons.',
      'Ubbelohde, Otto. Illustration to “Rumpelstilzchen.” 1909. Ubbelohde lived near Marburg and set the Grimms’ tales in the real countryside of Hesse. Wikimedia Commons.',
      'Grimm, Jacob, and Wilhelm Grimm. <em>Kinder- und Hausmärchen</em>, 1812, vol. 1, p. 253. The brothers’ annotated copy, Grimm collection, Kassel. Wikimedia Commons.',
      'Type: Grenze Gotisch by Omnibus-Type, Besley by Owen Earl, and Schibsted Grotesk by Bakken &amp; Bæck, all under the SIL Open Font License.'
    ]) +
    '<p class="closing-credit">Made by Faris Badawi for GMST 121, Fairy Tales and Popular Culture, at the University of British Columbia. November 2026.</p>' +
    '<h3>Jump to a page</h3><div class="chapter-list">' + chapters + '</div>' +
  '</div></section>';
})();
