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
    '<p class="about-lede">My adaptation of “Rumpelstiltskin” by the Brothers Grimm addresses the climate crisis and explores how long it has taken us to name the cause. Below is information about my adaptation. My references are at the bottom.</p>' +
    '<div class="actions" data-slot="back"></div>' +
  '</header>' +

  '<section><h2>Original story</h2><div class="body">' +
    '<p>Number 55 of the Grimms’ <em>Children’s and Household Tales</em>, “Rumpelstiltskin” centres on a poor miller who claims that his daughter can transform straw into gold. The king imprisons her in a straw-filled room, and instructs her to spin the straw into gold by the morning or she will be executed. A little man spins the straw for her for three nights. He takes firstly her necklace and then her ring in exchange for this help. On the third night he asks for the girl’s first child. Once she has given birth, the man returns to collect the child, but allows her three days to guess his name. On the final day, a messenger hears him singing his name by a fire in the forest. Having correctly said his name, the queen causes the man to become so angry that he destroys himself.</p>' +
    '<p>Throughout their careers the Grimms continually altered the story. Originally in 1810 Rumpelstiltskin was called Rumpenstünzchen and flew out of the window on a cooking ladle. In the first edition (1812) he simply fled the scene. From 1819 he tore himself in two and it was the queen’s messenger that discovered his name. A spinning wheel was also introduced into the narrative later. Dortchen Wild, who was both a pharmacist’s daughter and later married to Wilhelm, was one of the Grimms’ sources. As we learned in the course, the Grimms took inspiration from educated young women of the middle class and aristocracy, rather than, as they claimed, from peasants.</p>' +
    '<figure class="page-fig"><img src="assets/img/khm-1812-p253.jpg" width="810" height="1290" loading="lazy" alt="A photograph of a page from an old book printed in German blackletter type. It is headed 55, Rumpelstilzchen, and has a few handwritten words in the right margin.">' +
    '<figcaption>Page 253 of the first edition, 1812, where “Rumpelstilzchen” begins. This is the Grimms’ own working copy, held in Kassel. The marginalia is in their handwriting, and it is from here that the idea of adding dated margin notes came. The blackletter headings are also taken from this page.</figcaption></figure>' +
    '<p>Folklorists categorize this story as type ATU 500, “The Name of the Supernatural Helper”. As it is a tale type, similar versions can be found in other countries. However, in each case the name of the helper is different:</p>' +
    '<ul class="variants">' + variants + '</ul>' +
    '<p>If you type in one of these names on day three the little man will recognize it.</p>' +
  '</div></section>' +

  '<section><h2>What was fractured</h2><div class="body">' +
    '<p>A fractured fairy tale is one which has been altered so that its moral is changed. Usually this is to make a political point. In the course, I was provided with six aspects of a story that can be adapted and I aimed to alter each one.</p>' +
    '<table><thead><tr><th>Altered</th><th>In the Grimms, 1857</th><th>In Guess My Name</th></tr></thead><tbody>' +
    '<tr><td>Characters</td><td>A magic nameless imp. Flat characters: an innocent girl and a wicked helper.</td><td>The little man is fossil fuel, which really did transform dead plants into riches. He keeps his word, and it is the miller, the king and the queen who are unable to stop.</td></tr>' +
    '<tr><td>Setting</td><td>“Once upon a time”, in no particular place.</td><td>The setting is still the same castle, but a second calendar, running from 1900 to 2026, is kept in the margins. The three rooms form a chart of actual emissions data.</td></tr>' +
    '<tr><td>Conflict</td><td>Can she uncover a secret?</td><td>Why is she unable to say something that is already known? The name is not being concealed. It is simply absent from the list she is given.</td></tr>' +
    '<tr><td>Plot</td><td>She is free to guess names on all three days.</td><td>For two days she can only select from names given to her, first by advertisers and then by summit texts. The true name comes from his own records.</td></tr>' +
    '<tr><td>Ending</td><td>He destroys himself. The queen lives on and is wealthy.</td><td>He renames himself and stays. So does the gold. The child takes him to court.</td></tr>' +
    '<tr><td>Point of view</td><td>A narrator tells the story while watching the queen.</td><td>You take on the role of the queen. At the end the narrative shifts to the child and the messenger, two characters nobody in the story ever asks.</td></tr>' +
    '</tbody></table>' +
    '<h3>Original and modern morals</h3>' +
    '<p>While the original fairy tale emphasized that naming something enables you to control it, it also subtly conveyed that chance can rescue someone from a bad deal. On top of this, it illustrated that a king can be greedy without facing consequences.</p>' +
    '<p>I kept the first of these points but rejected the second. I believe that naming is an important aspect and this is probably why there was so much resistance to it. Unfortunately though, naming does not resolve issues. Despite being named, the little man is able to rename himself. Furthermore, the kingdom continues to be sustained by his gold and the debt is still owed by someone who never actually signed a contract.</p>' +
  '</div></section>' +

  '<section><h2>Comment on the climate crisis</h2><div class="body">' +
    '<p>UN climate summits operate on a consensus basis. Therefore, a nation which sells a certain fuel can prevent it from being referred to. Notably, the terms fossil fuel, coal and oil are never mentioned in the Paris Agreement (2015). It was not until the 28th summit in 2023 that a summit called for a shift away from fossil fuels. To date, no further summit has done this. Moreover, the 31st summit, which concluded the week before this project was due, ended without agreement as the draft again failed to include references to these fuels.</p>' +
    '<p>Furthermore, none of the names on day one were drawn from the public. The notion of a personal “carbon footprint” was promoted by an oil company in advertising. An industry body even wrote doubt into its strategy. I think this is a good example of discourse. Both power and knowledge can influence how an issue is discussed and so affect who is held responsible for it.</p>' +
    '<p>My king is greedy but not evil. As he is never content he continually increases the size of the rooms. Further, payment is continually delayed and passed on to someone who has yet to be born. The gold is genuine though. Coal, oil and gas continue to provide 86% of the world’s energy and so it is difficult for the queen to give it back.</p>' +
    '<p>I considered that the first child was an especially significant element. Someone born in 2020 will experience several times as many climate-related extreme events as their grandparents, despite having had no input into this. For my conclusion I incorporated actions which young people have in fact taken to address the climate crisis, namely taking their case to court.</p>' +
    '<p>Contrary to the typical fairy tale villain, my little man is industrious and honourable. Those who receive his gold also find themselves in court with him. The company Ørsted, which is listed in the notes, demonstrates that a new name can at times be accompanied by real change. However, I did not wish my game to imply that naming alone can resolve an issue.</p>' +
  '</div></section>' +

  '<section><h2>Reasons for using a guessing game</h2><div class="body">' +
    '<p>It was requested that my chosen medium relate to our daily media habits. Many people engage in a small guessing game daily and subsequently share their results with others. As a guessing game, “Rumpelstiltskin” also relates well to this.</p>' +
    '<p>On days one and two a text box is present but it is not possible to type within it. Even if you know the correct name you are unable to type it in. I wished to convey that this is, in fact, the central issue in the story.</p>' +
  '</div></section>' +

  '<section><h2>Application of course concepts</h2><div class="body">' +
    '<p>As explained by Jack Zipes, fairy tales are “filled with all sorts of power struggles over kingdoms, rightful rule, money, women, children and land”. Virtually all of these are present in the Grimms’ version of “Rumpelstiltskin” and so the topic related well to my adaptation with minimal plot alteration.</p>' +
    '<h3>Discourse</h3><p>During this course discourse was explained as our thinking and communication relating to people, objects and the structure of society, together with interactions between these. Typically, discourse arises from social institutions including the media, government and education. Both day one and day two relate to these. Day one draws upon the names spread by the media (the paid heralds). Day two names are sourced from summit documentation, hence relating to government. Regardless of how creative the queen is, she is restricted to the names given to her by these institutions. Consequently, even if you know the correct name you are unable to enter it into the text box.</p>' +
    '<p>We also recognized that fairy tales have historically been used to support dominant discourses. Altering fairy tales therefore enables counter-discourses to be generated. Whereas classical fairy tales often conceal their political nature, fractured fairy tales attempt to expose this. For me, therefore, naming is equivalent to exposing a story’s political content.</p>' +
    '<h3>Who is the helper?</h3><p>As noted above, folklorists categorize this story as type ATU 500, “The Name of the Supernatural Helper”. As we learned in the course, the index is affected by the values and viewpoint of those who wrote the codes. Referring to the little man as a helper is a good example of this. Although he does indeed assist the girl, he also demands payment for his help and another party must then foot this bill. Likewise, fossil fuels have been integral to modern society and so it is easy to ignore their associated costs. My adaptation addresses both of these facets.</p>' +
    '<h3>The child</h3><p>Zipes points out that children’s fairy tales were used to encourage children to conform to desired behaviour both at home and in public. Within the Grimms’ story the child is largely passive and in effect functions as the commodity. By contrast, in my conclusion the child matures and does not conform to expected behaviour, instead she goes to court.</p>' +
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
