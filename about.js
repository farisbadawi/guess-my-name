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
  ].map(function (v) { return '<li>' + v[0] + '</li>'; }).join('');

  function cite(items) { return '<ul class="cite-list">' + items.map(function (i) { return '<li>' + i + '</li>'; }).join('') + '</ul>'; }
  function a(url) { return '<a href="' + url + '" target="_blank" rel="noopener">' + url.replace(/^https?:\/\//, '') + '</a>'; }

  T.about.html =
  '<header class="scene-head">' +
    '<h1 class="scene-title">About this retelling</h1>' +
    '<p class="about-lede">Guess My Name is my fractured version of the Brothers Grimm’s “Rumpelstiltskin”. It is about the climate crisis and how long it took us to actually say what is causing it. See below for what I changed, my references are at the bottom.</p>' +
    '<div class="actions" data-slot="back"></div>' +
  '</header>' +

  '<section><h2>The tale it comes from</h2><div class="body">' +
    '<p>“Rumpelstiltskin” is number 55 in the Grimms’ <em>Children’s and Household Tales</em>, and the story centres around a poor miller who boasts that his daughter can turn straw into gold. The king locks her in a room full of straw and tells her that she must spin it into gold by morning or be killed. A little man spins the straw for her over three nights. He takes her necklace and her ring for doing this on the first and second nights, and on the third he asks for her first child. Once the child is born the man comes back to take it, however he gives her three days to guess his name. On the last day a messenger overhears him singing it by a fire in the forest. She says the name and the man is so furious that he destroys himself.</p>' +
    '<p>The Grimms kept changing the story. In their 1810 manuscript he was called Rumpenstünzchen and he flew out of the window on a cooking ladle. Then for the first edition (1812) he just ran away. From 1819 he tore himself in two, and it was the queen’s messenger who found out his name. The spinning wheel was also added to the story at a later stage. Dortchen Wild, who was the daughter of a pharmacist and later Wilhelm’s wife, was one of the Grimms’ sources. This fits with what we learned in the course, that the Grimms drew from educated young women of the middle class and aristocracy and not, as they claimed, from peasants.</p>' +
    '<figure class="page-fig"><img src="assets/img/khm-1812-p253.jpg" width="810" height="1290" loading="lazy" alt="A photograph of a page from an old book printed in German blackletter type. It is headed 55, Rumpelstilzchen, and has a few handwritten words in the right margin.">' +
    '<figcaption>Page 253 of the first edition, 1812, where “Rumpelstilzchen” begins. This is the Grimms’ own working copy, held in Kassel. The marginalia is in their handwriting, and it is from here that the idea of adding dated margin notes came. The blackletter headings are also taken from this page.</figcaption></figure>' +
    '<p>Folklorists file this story under type ATU 500, “The Name of the Supernatural Helper”. Because it is a tale type, similar stories exist in other countries, however the name of the helper is different in each one:</p>' +
    '<ul class="variants">' + variants + '</ul>' +
    '<p>If you type one of these on the third day, the little man recognizes it.</p>' +
  '</div></section>' +

  '<section><h2>What was fractured</h2><div class="body">' +
    '<p>A fractured fairy tale is one that has been modified so that its moral changes, and usually this is done to make a political point. In the course we were given six elements of a story that can be changed and I tried to change all of them.</p>' +
    '<table><thead><tr><th>Altered</th><th>In the Grimms, 1857</th><th>In Guess My Name</th></tr></thead><tbody>' +
    '<tr><td>Characters</td><td>A magic nameless imp. Flat characters: an innocent girl and a wicked helper.</td><td>The little man is fossil fuel, which really did transform dead plants into riches. He keeps his word, and it is the miller, the king and the queen who are unable to stop.</td></tr>' +
    '<tr><td>Setting</td><td>“Once upon a time”, in no particular place.</td><td>The setting is still the same castle, but a second calendar, running from 1900 to 2026, is kept in the margins. The three rooms form a chart of actual emissions data.</td></tr>' +
    '<tr><td>Conflict</td><td>Can she uncover a secret?</td><td>Why is she unable to say something that is already known? The name is not being concealed. It is simply absent from the list she is given.</td></tr>' +
    '<tr><td>Plot</td><td>She is free to guess names on all three days.</td><td>For two days she can only select from names given to her, first by advertisers and then by summit texts. The true name comes from his own records.</td></tr>' +
    '<tr><td>Ending</td><td>He destroys himself. The queen lives on and is wealthy.</td><td>He renames himself and stays. So does the gold. The child takes him to court.</td></tr>' +
    '<tr><td>Point of view</td><td>A narrator tells the story while watching the queen.</td><td>You take on the role of the queen. At the end the narrative shifts to the child and the messenger, two characters nobody in the story ever asks.</td></tr>' +
    '</tbody></table>' +
    '<h3>The moral, then and now</h3>' +
    '<p>The original fairy tale says that knowing the name of something gives you control over it, but it also quietly suggests that luck can save someone from a bad deal, and that a king can be greedy with no repercussions.</p>' +
    '<p>I kept the first of these and rejected the second. Naming is still important, and I think that is why there was so much resistance to it. Unfortunately though, naming does not settle anything. Once he has been named the little man just renames himself, the kingdom still runs on his gold and the debt still belongs to someone who never actually signed the contract.</p>' +
  '</div></section>' +

  '<section><h2>What it says about the climate crisis</h2><div class="body">' +
    '<p>UN climate summits are run by consensus, so a country that sells a particular fuel can block the word for it from being used. The words fossil fuel, coal and oil are never even mentioned in the Paris Agreement (2015). It was only at the 28th summit in 2023 that a summit called for a move away from fossil fuels, and so far no summit has done so again. The 31st summit, which finished the week before this project was due, ended with no agreement at all after the draft once again left these words out.</p>' +
    '<p>The names on day one did not come from the general public either. The idea of a personal “carbon footprint” was popularized through advertising by an oil company, and an industry group even wrote down doubt as part of its strategy. I think this is a good example of discourse, where power as well as knowledge shapes how a problem gets talked about and so who is held accountable for it.</p>' +
    '<p>My king is greedy but not evil. He is never satisfied, so each room is bigger than the last and payment keeps being put off until it lands on someone who has not been born yet. The gold is real though. Coal, oil and gas still account for 86% of the world’s energy, so the queen cannot easily give it back.</p>' +
    '<p>I felt the first child was key to my retelling. Someone born in 2020 will face several times as many climate extremes as their grandparents did, despite having had no say in this. For the ending I used what young people have actually done about it, which is go to court.</p>' +
    '<p>Unlike the usual fairy tale villain, my little man is hard-working and keeps his word, and the people who took his gold end up in court alongside him. Ørsted, one of the companies named in the notes, shows that a new name can sometimes come with real change. Still, I did not want my game to suggest that naming something is enough to fix it.</p>' +
  '</div></section>' +

  '<section><h2>Why a guessing game</h2><div class="body">' +
    '<p>The assignment asked for a medium from our daily media habits. A lot of people play a small guessing game every day and then share their result with friends, and since “Rumpelstiltskin” is also a guessing game there was a good connection here.</p>' +
    '<p>On days one and two the text box is there but you cannot type in it. Even if you already know the right name, the game will not let you say it. I wanted players to feel that, because it is the core issue in the story.</p>' +
  '</div></section>' +

  '<section><h2>Course ideas at work</h2><div class="body">' +
    '<p>Jack Zipes has written that fairy tales are “filled with all sorts of power struggles over kingdoms, rightful rule, money, women, children and land”. Almost all of these come up in “Rumpelstiltskin”, so the theme fitted into my story with very little change to the plot.</p>' +
    '<h3>Discourse</h3><p>In this course, discourse was described as how we think and talk about people, things and the way society is organized, and the relationships between all of these. It usually comes out of social institutions such as the media, government and education, and both locked days connect to these. Day one uses the names that the media (the paid heralds) have been spreading. On day two the names are taken from summit documents and so connect to government. However imaginative the queen is, she is confined to the names supplied to her by these institutions, so even if you know the right name you cannot put it in the box.</p>' +
    '<p>We also saw that fairy tales have historically been used to reinforce dominant discourses, and that changing them lets counter-discourses be produced. Classical fairy tales tend to hide their politics while fractured fairy tales try to reveal them, so for me saying the name is the same thing as revealing the political message.</p>' +
    '<h3>Who is the helper?</h3><p>As I mentioned, folklorists classify this tale as type ATU 500, “The Name of the Supernatural Helper”. As we learned in the course, the index is shaped by the values and perspectives of the people who wrote the codes, and calling the little man a helper is a good example of this. He does help the girl, but he also charges a price which somebody else ends up paying. In the same way, fossil fuels really have been central to modern society, which makes their cost easy to overlook. My retelling shows both sides, the help and the price.</p>' +
    '<h3>The role of the child</h3><p>Zipes explains that fairy tales for children were used to socialize them into the behaviour expected of them at home and in public. In the Grimms’ tale the child is passive and is basically the thing being traded. In my ending the child grows up and does not behave as expected, she goes to court.</p>' +
  '</div></section>' +

  '<section><h2>Sources</h2><div class="body">' +
    '<h3>The tale</h3>' + cite([
      'Grimm, Jacob and Wilhelm. “Rumpelstiltskin” (1857 edition), translated by D. L. Ashliman. ' + a('https://sites.pitt.edu/~dash/grimm055.html'),
      'Grimm, Jacob and Wilhelm. “Rumpelstiltskin”, translated by Margaret Hunt, 1884. ' + a('https://en.wikisource.org/wiki/Grimm%27s_Household_Tales,_Volume_1/Rumpelstiltskin'),
      'Ashliman, D. L. “The Name of the Helper: Folktales of Type 500”, which includes the 1812 version and the versions from other countries. ' + a('https://sites.pitt.edu/~dash/type0500.html')
    ]) +
    '<h3>From the course</h3>' + cite([
      'GMST 121 lecture slides by Biz Nijdam and Caroline Brown.',
      'Zipes, Jack. “Breaking the Magic Spell: Politics and the Fairy Tale.” <em>New German Critique</em>, no. 6, 1975. Quoted in the lecture slides.',
      'Zipes, Jack. “Fairy-Tale Discourse.” Quoted in the lecture slides.'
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
      'George Cruikshank, the court scene, designed in 1823 for the first English Grimm.',
      'Otto Ubbelohde, the fire in the forest, 1909.',
      'Page 253 of the Grimms’ own copy of the 1812 first edition, Kassel.',
      'All four are from Wikimedia Commons. The fonts are Grenze Gotisch, Besley and Schibsted Grotesk, which are free to use.'
    ]) +
    '<p class="closing-credit">Produced by Faris Badawi for GMST 121, Fairy Tales and Popular Culture, at the University of British Columbia. November 2026.</p>' +
    '<h3>Jump to a page</h3><div class="chapter-list">' + chapters + '</div>' +
  '</div></section>';
})();
