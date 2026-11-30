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
    '<p class="about-lede">My adaptation of “Rumpelstiltskin” by the Brothers Grimm is about the climate crisis and how long it has taken us to name the cause. Below is information about my adaptation and my references are at the bottom.</p>' +
    '<div class="actions" data-slot="back"></div>' +
  '</header>' +

  '<section><h2>The original story</h2><div class="body">' +
    '<p>Number 55 of the Grimms’ <em>Children’s and Household Tales</em>, “Rumpelstiltskin” is about a poor miller who claims that his daughter can turn straw into gold. The king locks her in a straw-filled room, and tells her to spin the straw into gold by the morning or she will be killed. A little man spins the straw for her for three nights and takes first her necklace and then her ring in exchange for this help. On the third night he asks for the girl’s first child. Once she has given birth, the man returns to collect the child, but gives her three days to guess his name. On the final day, a messenger hears him singing his name by a fire in the forest, and when the queen says his name the man becomes so angry that he destroys himself.</p>' +
    '<p>Throughout their careers the Grimms kept changing the story. Originally in 1810 Rumpelstiltskin was called Rumpenstünzchen and flew out of the window on a cooking ladle. In the first edition (1812) he simply ran away, and from 1819 he tore himself in two and it was the queen’s messenger that found out his name. Dortchen Wild, who was both a pharmacist’s daughter and later married to Wilhelm, was one of the Grimms’ sources. As we learned in the course, the Grimms took inspiration from educated young women of the middle class and aristocracy, rather than, as they claimed, from peasants.</p>' +
    '<figure class="page-fig"><img src="assets/img/khm-1812-p253.jpg" width="810" height="1290" loading="lazy" alt="A photograph of a page from an old book printed in German blackletter type. It is headed 55, Rumpelstilzchen, and has a few handwritten words in the right margin.">' +
    '<figcaption>Page 253 of the first edition, 1812, where “Rumpelstilzchen” begins. This is the Grimms’ own working copy, held in Kassel. The marginalia is in their handwriting, and it is from here that the idea of adding margin notes came. The blackletter headings are also taken from this page.</figcaption></figure>' +
    '<p>Folklorists group this story as type ATU 500, “The Name of the Supernatural Helper”, and similar versions can be found in other countries, but in each case the name of the helper is different:</p>' +
    '<ul class="variants">' + variants + '</ul>' +
    '<p>If you type in one of these names on day three the little man will recognize it.</p>' +
  '</div></section>' +

  '<section><h2>What I changed</h2><div class="body">' +
    '<p>In the course, I was given six parts of a story that can be adapted (characters, setting, conflict, plot, ending and point of view) and I tried to change each one. The little man is no longer a magic imp, he is fossil fuel, which really did turn dead plants into riches. The setting is still the same castle but the three rooms are a chart of real emissions and the notes beside the story bring in the real world. The conflict used to be whether she can find out a secret, and now it is why she is unable to say something that is already known, because the name is not hidden, it is just missing from the list she is given. In the plot she can only pick from names handed to her for two days, first by advertisers and then by summit texts, and the real name comes from his own records. In the ending he does not destroy himself, he renames himself and stays, the gold stays too and the child takes him to court. Lastly the point of view changes because you play the queen, and at the end the story moves to the child and the messenger.</p>' +
    '<p>While the original fairy tale showed that naming something lets you control it, it also quietly suggested that luck can save someone from a bad deal, and that a king can be greedy without facing consequences. I kept the first of these points but rejected the second. I believe that naming is important and this is probably why there was so much resistance to it. Unfortunately though, naming does not fix things. Despite being named, the little man is able to rename himself, the kingdom still runs on his gold and the debt is still owed by someone who never actually signed a contract.</p>' +
    '<p>It was requested that my chosen medium relate to our daily media habits. Many people play a small guessing game every day and then share their results with others, and “Rumpelstiltskin” is already a guessing game. On days one and two there is a text box but it is not possible to type in it, so even if you know the correct name you are unable to enter it. I wanted to show that this is, in fact, the central issue in the story.</p>' +
  '</div></section>' +

  '<section><h2>The climate crisis</h2><div class="body">' +
    '<p>UN climate summits work by consensus, so a nation which sells a certain fuel can stop it from being mentioned. The terms fossil fuel, coal and oil are never mentioned in the Paris Agreement (2015) and it was not until the 28th summit in 2023 that a summit called for a shift away from fossil fuels. To date, no further summit has done this, and the 31st summit, which finished the week before this project was due, ended without agreement after the draft again left out these fuels.</p>' +
    '<p>None of the names on day one came from the public either. The idea of a personal “carbon footprint” was promoted by an oil company in advertising and an industry body even wrote doubt into its plan. I think this is a good example of discourse, as both power and knowledge can shape how an issue is talked about and so affect who is held responsible for it.</p>' +
    '<p>My king is greedy but not evil. As he is never satisfied he keeps making the rooms bigger, and payment keeps being put off and passed on to someone who has yet to be born. The gold is real though. Coal, oil and gas continue to provide 86% of the world’s energy and so it is hard for the queen to give it back. Unlike the usual fairy tale villain, my little man is hard-working and keeps his word, and those who receive his gold also find themselves in court with him. The company Ørsted, which is listed in the notes, shows that a new name can sometimes come with real change, however I did not want my game to suggest that naming alone can fix a problem.</p>' +
    '<p>I thought that the first child was an especially important part. Someone born in 2020 will experience several times as many climate-related extreme events as their grandparents, despite having had no say in this. For my ending I used something which young people have in fact done about the climate crisis, namely taking their case to court.</p>' +
  '</div></section>' +

  '<section><h2>Course concepts</h2><div class="body">' +
    '<p>As explained by Jack Zipes, fairy tales are “filled with all sorts of power struggles over kingdoms, rightful rule, money, women, children and land”. Almost all of these are in the Grimms’ version of “Rumpelstiltskin” and so it suited my adaptation without changing much of the plot.</p>' +
    '<p>During this course discourse was explained as our thinking and communication relating to people, objects and the structure of society, and it usually comes from social institutions including the media, government and education. Day one uses the names spread by the media (the paid heralds) and day two uses names from summit documents, which relates to government. No matter how creative the queen is, she can only use the names given to her by these institutions. We also saw that fairy tales have historically been used to support dominant discourses, so changing them lets counter-discourses be made. Whereas classical fairy tales often hide their politics, fractured fairy tales try to expose them, and for me naming is the same as exposing a story’s political content.</p>' +
    '<p>Folklorists call this tale type “The Name of the Supernatural Helper”. As we learned in the course, the index is affected by the values and viewpoint of those who wrote the codes, and calling the little man a helper is a good example of this. Although he does help the girl, he also demands payment for his help and someone else must then foot this bill. Likewise, fossil fuels have been a big part of modern society and so it is easy to ignore their costs.</p>' +
    '<p>Zipes points out that children’s fairy tales were used to encourage children to conform to desired behaviour both at home and in public. In the Grimms’ story the child is mostly passive and is in effect the commodity. By contrast, in my ending the child grows up and does not conform to expected behaviour, instead she goes to court.</p>' +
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
