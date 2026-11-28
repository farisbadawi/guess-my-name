/* Guess My Name: the About page.
   What was changed, why it is a game, which course ideas it leans on, and the sources. */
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
    '<p class="about-lede">Guess My Name is my own fractured version of the Brothers Grimm’s “Rumpelstiltskin”. It is a story commenting on the climate crisis and on the time it has taken for us to articulate what is causing it. Below is an explanation of my alterations, and my references can be found at the bottom.</p>' +
    '<div class="actions" data-slot="back"></div>' +
  '</header>' +

  '<section><h2>The tale it comes from</h2><div class="body">' +
    '<p>“Rumpelstiltskin” is number 55 in the Grimms’ <em>Children’s and Household Tales</em>. To summarise it simply: a poor miller claims that his daughter can turn straw into gold. The king locks her in a room full of straw, stating that she must spin it into gold by morning or she will die. Over three nights a little man does this for her. In exchange he takes her necklace on the first night and her ring on the second, and on the third he asks for the promise of her first child. Once the baby is born, the little man returns to claim it. However, he allows her three days in which to guess his name. On the final day a messenger hears him singing it by a fire in the forest. She says the name, and he is so enraged that he destroys himself.</p>' +
    '<p>The Grimms kept altering the story. In their 1810 manuscript he was called Rumpenstünzchen and flew out of the window on a cooking ladle. In the first edition (1812) he simply ran away. From 1819 he tore himself in two, and it was the queen’s messenger who discovered his name. The spinning wheel was also added at a later date. Dortchen Wild, the daughter of a pharmacist and later Wilhelm’s wife, was one of the Grimms’ sources. This is consistent with Lesson 4.2, which told us that the Grimms’ sources were educated young women from the middle class and aristocracy and not, as they claimed, peasants.</p>' +
    '<figure class="page-fig"><img src="assets/img/khm-1812-p253.jpg" width="810" height="1290" loading="lazy" alt="A photograph of a page from an old book printed in German blackletter type. It is headed 55, Rumpelstilzchen, and has a few handwritten words in the right margin.">' +
    '<figcaption>Page 253 of the first edition, 1812, where “Rumpelstilzchen” begins. This is the Grimms’ own working copy, held in Kassel. The marginalia is in their handwriting, and it is from here that the idea of adding dated margin notes came. The blackletter headings are also taken from this page.</figcaption></figure>' +
    '<p>Folklorists categorise “Rumpelstiltskin” as type ATU 500, “The Name of the Supernatural Helper” (Lesson 2.2). As it is a tale type, similar narratives appear in other countries, but the helper’s name differs:</p>' +
    '<ul class="variants">' + variants + '</ul>' +
    '<p>If one of these is typed on the third day, the little man recognises it.</p>' +
  '</div></section>' +

  '<section><h2>What was fractured</h2><div class="body">' +
    '<p>Lesson 7.3 defines a fractured fairy tale as one which is altered so that its underlying message changes, usually as a political gesture. The lesson lists six areas a writer can alter, and I attempted to alter all of them.</p>' +
    '<table><thead><tr><th>Altered</th><th>In the Grimms, 1857</th><th>In Guess My Name</th></tr></thead><tbody>' +
    '<tr><td>Characters</td><td>A magic nameless imp. Flat characters: an innocent girl and a wicked helper.</td><td>The little man is fossil fuel, which really did transform dead plants into riches. He keeps his word, and it is the miller, the king and the queen who are unable to stop.</td></tr>' +
    '<tr><td>Setting</td><td>“Once upon a time”, in no particular place.</td><td>The setting is still the same castle, but a second calendar, running from 1900 to 2026, is kept in the margins. The three rooms form a chart of actual emissions data.</td></tr>' +
    '<tr><td>Conflict</td><td>Can she uncover a secret?</td><td>Why is she unable to say something that is already known? The name is not being concealed. It is simply absent from the list she is given.</td></tr>' +
    '<tr><td>Plot</td><td>She is free to guess names on all three days.</td><td>For two days she can only select from names given to her, first by advertisers and then by summit texts. The true name comes from his own records.</td></tr>' +
    '<tr><td>Ending</td><td>He destroys himself. The queen lives on and is wealthy.</td><td>He renames himself and stays. So does the gold. The child takes him to court.</td></tr>' +
    '<tr><td>Point of view</td><td>A narrator tells the story while watching the queen.</td><td>You take on the role of the queen. At the end the narrative shifts to the child and the messenger, two characters nobody in the story ever asks.</td></tr>' +
    '</tbody></table>' +
    '<h3>The moral, then and now</h3>' +
    '<p>The old tale demonstrates that knowing a name gives you control over the thing it belongs to. It also subtly implies that good fortune can get someone out of an unfavourable deal, and that a king can be greedy without consequence. Lesson 3.1 would call this second part accidentally political.</p>' +
    '<p>Whilst I maintained the first of these points, I removed the second. Naming continues to be significant, and I believe this is why it was so strongly resisted. Unfortunately, it does not bring about closure. Once he has been named, he simply renames himself, the kingdom still runs on his gold, and the debt still belongs to someone who never signed it.</p>' +
  '</div></section>' +

  '<section><h2>What it says about the climate crisis</h2><div class="body">' +
    '<h3>Political</h3><p>UN climate summits are governed by consensus, so countries that sell a particular fuel can prevent the word for it being used. Significantly, the Paris Agreement (2015) never mentions fossil fuel, coal or oil. It was not until the 28th summit in 2023 that a summit called for a move away from fossil fuels, and to date no summit has done so again. The 31st summit concluded the week before this project was due. Unfortunately, it ended with no agreement after the draft again left these words out.</p>' +
    '<h3>Cultural</h3><p>On day one, the names available did not come from the public. The idea of a personal “carbon footprint” was popularised by an oil company’s advertising. Additionally, an industry group wrote down doubt as part of its strategy. I view this as an example of discourse (Lesson 3.1), whereby power and knowledge together determine how a problem can be discussed and so who gets blamed for it.</p>' +
    '<h3>Economic</h3><p>In my version the king is characterised as greedy rather than evil. As he is never satisfied, each room is larger than the previous one, and payments are continually postponed until they fall upon someone who has yet to be born. The gold is genuine, though. Coal, oil and gas continue to provide 86% of the world’s energy, so the queen cannot easily give it back.</p>' +
    '<h3>Social</h3><p>I consider the first child to be integral to my version. Someone born in 2020 will experience several times as many climate extremes as their grandparents did, despite having had no say in this. For the ending, I drew upon real action taken by young people on this issue: they have gone to court.</p>' +
    '<h3>Where it refuses to be simple</h3><p>Rather than being a cartoon villain, my little man is both hard-working and honour-bound, and those who took his gold end up standing in court alongside him. Ørsted, one of the companies named in the notes, shows how a new name can come with real change. At the same time, I did not want my game to suggest that naming alone can fix anything.</p>' +
  '</div></section>' +

  '<section><h2>Why a guessing game</h2><div class="body">' +
    '<p>The assignment asks for a medium from our daily media habits, and daily word games are a common one. These typically comprise a small guessing game and then give you a result to send to friends. Since “Rumpelstiltskin” is itself a guessing game, there was a good link between the two.</p>' +
    '<h3>The answer box that will not take your answer</h3><p>On days one and two, there is a text box that cannot be typed in. Even if you already know the answer, the game does not let you enter it. I wanted players to feel that, because it is the situation the whole story is about.</p>' +
    '<h3>Gaps and rooms</h3><p>Up until day three, gaps appear in the notes wherever the name is mentioned. Once it is named, these gaps are then completed. The three rooms full of straw also form a chart. Each bale of straw represents one billion tonnes of carbon dioxide emissions from fossil fuels. Therefore, the 1900, 1960 and 2025 rooms contain 2, 9 and 39 bales respectively.</p>' +
    '<h3>The score, and passing it on</h3><p>As with other daily games, there is a result which can then be shared. Here, your score is compared with that of the world, and sharing it lets you take on the role of messenger. Lesson 3.2 uses Walter Benjamin to propose that social media is a new “community of listeners”, a revival of oral storytelling. Lesson 2.2 states that fracturing “reintroduces ancestral flexibility” into a fixed literary text. I feel that a game partly does both, because each player enters different names and ends up with a slightly different version.</p>' +
  '</div></section>' +

  '<section><h2>Course ideas at work</h2><div class="body">' +
    '<p>Jack Zipes writes that fairy tales are “filled with all sorts of power struggles over kingdoms, rightful rule, money, women, children and land”. “Rumpelstiltskin” covers virtually all of these areas, so this theme fitted into the story with minimal alteration to the plot.</p>' +
    '<h3>Discourse</h3><p>Lesson 3.1 describes discourse as our thinking and discussion regarding people, objects and the structure of society along with interactions among and between these areas. Generally it is produced by social institutions such as media, government and education. Both locked days relate directly to these. Day one refers to the names that the media (paid heralds) has been proclaiming. On day two, the names are taken from summit documents and thus relate to government. Although the queen is highly imaginative, she is restricted to the names that are given to her by these institutions. Thus, regardless of your knowledge of the correct name, the box remains sealed.</p>' +
    '<p>Lesson 3.1 also shows that fairy stories have been used in the past to support mainstream discourses. Alterations to them allow counter-discourses to be produced. Lesson 7.3 explains that whereas traditional fairy stories disguise their political connotations, fractured stories attempt to expose these. For me, exposing the political message equates to saying the name.</p>' +
    '<h3>Who is the helper?</h3><p>Folklorists categorise this story under type ATU 500, “The Name of the Supernatural Helper”. Lesson 2.2 highlights that the index is shaped by the particular values and views of the coders. Labelling the diminutive man as a helper is an example of this. Although he does help the girl, he also imposes a charge which is then paid by somebody else. Likewise, fossil fuels have genuinely been the engine for modern society and so it is easy to ignore their expense. In my version, I demonstrate both aspects: the helping and the charge.</p>' +
    '<h3>The role of the child</h3><p>Lesson 3.1 also includes Zipes’ description of how children’s fairy stories were created to socialise children into conforming to specific normative behaviour in both the private and public spheres. In the Grimms’ version, the child is passive and is merely the item being traded. However, in my ending the child matures and does not behave in the expected manner. Instead she goes to court. Furthermore, this lesson mentions Avi Brisman’s analysis of “The Three Little Pigs” as a climate change narrative. Therefore, as previously shown on this course, fairy stories can be analysed in this manner.</p>' +
    '<table><thead><tr><th>Idea</th><th>Lesson</th><th>Where it shows up</th></tr></thead><tbody>' +
    '<tr><td>Fracturing</td><td>2.2, 7.3</td><td>The six areas of alteration are set out in the table above. The Grimms’ own three endings are shown first and then struck through before the new one appears.</td></tr>' +
    '<tr><td>Tale type, version, variant</td><td>2.2</td><td>ATU 500. If you type the little man’s names from other countries, he responds to them.</td></tr>' +
    '<tr><td>Editions and editing</td><td>3.2, 5.1</td><td>The notes about the tale are dated by edition, which shows how the Grimms altered things such as the spinning wheel, the ending and who discovers the name.</td></tr>' +
    '<tr><td>Discourse</td><td>3.1</td><td>The lists of names you are permitted to say, and the locked text box. Essentially, I am using the story as a small counter-discourse.</td></tr>' +
    '<tr><td>Politics of the fairy tale</td><td>3.1</td><td>In the original, the king’s greed goes unpunished, which makes it accidentally political. My version is deliberately political.</td></tr>' +
    '<tr><td>Social mobility without change</td><td>5.1, 7.2</td><td>The miller’s daughter becomes a queen, but beyond this there is no change to the kingdom. In my version, that is the problem.</td></tr>' +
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
      'Zipes, Jack. “Fairy-Tale Discourse.” Quoted in Lesson 3.1.',
      'Brisman, Avi. “The Fable of the Three Little Pigs: Climate Change and Green Cultural Criminology.” <em>International Journal for Crime, Justice and Social Democracy</em>, vol. 8, no. 1, 2019. Listed in Lesson 3.1.',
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
    '<p>None of the images were computer-generated. They were drawn by hand and printed between 1823 and 1909, and they are now in the public domain. The images have been recoloured to match the two inks used on the page.</p>' +
    cite([
      'Walter Crane, the three “Rumpelstiltskin” decorations from <em>Household Stories</em>, 1882, including the large letter T that begins the story.',
      'George Cruikshank, the court scene, designed in 1823 for the first English Grimm (Lesson 4.1).',
      'Otto Ubbelohde, the fire in the forest, 1909.',
      'Page 253 of the Grimms’ own copy of the 1812 first edition, Kassel.',
      'All four are from Wikimedia Commons. The fonts are Grenze Gotisch, Besley and Schibsted Grotesk, which are free to use.'
    ]) +
    '<p class="closing-credit">Produced by Faris Badawi for GMST 121, Fairy Tales and Popular Culture, at the University of British Columbia. November 2026.</p>' +
    '<h3>Jump to a page</h3><div class="chapter-list">' + chapters + '</div>' +
  '</div></section>';
})();
