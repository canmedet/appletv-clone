/* Apple TV — content data */
(function () {
  const I = (n) => 'assets/img/' + n + '.jpg';

  const titles = [
    { id: 'joker', title: 'Joker: Folie à Deux', short: 'Joker', type: 'movie', year: 2024, genre: 'Drama', genres: ['Drama', 'Thriller', 'Music'], age: '18+', country: 'USA', studio: 'Warner Bros.', duration: '2h 18m', rating: 7.2, imdb: 5.2, hero: I('hero-joker'), poster: I('hero-joker'), wide: I('hero-joker'),
      desc: 'Struggling with his dual identity, failed comedian Arthur Fleck meets the love of his life, Harley Quinn, while incarcerated at Arkham State Hospital. Upon release, the pair embark on a doomed romantic misadventure.' },
    { id: 'oppenheimer', title: 'Oppenheimer', type: 'movie', year: 2023, genre: 'Drama', genres: ['Drama', 'History'], age: '16+', country: 'USA', studio: 'Universal', duration: '3h 0m', rating: 8.6, imdb: 8.3, poster: I('p-oppenheimer'), wide: I('cw-oppenheimer'), hero: I('p-oppenheimer'),
      desc: 'The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb during World War II.' },
    { id: 'nightagent', title: 'The Night Agent', type: 'series', year: 2023, genre: 'Action', genres: ['Action', 'Thriller'], age: '16+', country: 'USA', studio: 'Netflix', duration: '10 episodes', rating: 7.4, imdb: 7.5, poster: I('cw-nightagent'), still: true, wide: I('cw-nightagent'), hero: I('cw-nightagent'), ep: 'S1.E1 • The Call',
      desc: 'While monitoring an emergency line, a vigilant FBI agent answers a call that plunges him into a deadly conspiracy involving a mole at the White House.' },
    { id: 'you', title: 'You', type: 'series', year: 2018, genre: 'Thriller', genres: ['Thriller', 'Drama'], age: '18+', country: 'USA', studio: 'Netflix', duration: '4 seasons', rating: 7.6, imdb: 7.7, poster: I('d-s2e2'), wide: I('cw-you'), hero: I('d-s2e2'), ep: 'S1.E1 • Pilot',
      desc: 'A dangerously charming, intensely obsessive young man goes to extreme measures to insert himself into the lives of those he is transfixed by.' },
    { id: 'dune1', title: 'Dune: Part One', type: 'movie', year: 2021, genre: 'Sci-Fi', genres: ['Sci-Fi', 'Adventure'], age: '12+', country: 'USA', studio: 'Legendary', duration: '2h 35m', rating: 8.2, imdb: 8.0, poster: I('p-dune1'), wide: I('cw-dune'), hero: I('p-dune1'),
      desc: 'Paul Atreides, a brilliant and gifted young man born into a great destiny beyond his understanding, must travel to the most dangerous planet in the universe to ensure the future of his family and his people.' },
    { id: 'dune2', title: 'Dune: Part Two', type: 'movie', year: 2024, genre: 'Sci-Fi', genres: ['Sci-Fi', 'Adventure'], age: '12+', country: 'USA', studio: 'Legendary', duration: '2h 46m', rating: 8.7, imdb: 8.5, poster: I('p-dune2'), wide: I('x-dune'), hero: I('p-dune2'),
      desc: 'Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.' },
    { id: 'elephant', title: 'Elephant Song', type: 'movie', year: 2014, genre: 'Thriller', genres: ['Thriller', 'Drama'], age: '16+', country: 'Canada', studio: 'Melenny', duration: '1h 40m', rating: 7.1, imdb: 7.2, poster: I('p-elephant'), hero: I('p-elephant'),
      desc: 'A psychiatrist is drawn into a manipulative game with a troubled patient after the mysterious disappearance of a colleague.' },
    { id: 'chernobyl', title: 'Chernobyl', type: 'series', year: 2019, genre: 'Drama', genres: ['Drama', 'History'], age: '18+', country: 'USA', studio: 'HBO', duration: '5 episodes', rating: 9.3, imdb: 9.3, poster: I('p-chernobyl'), hero: I('p-chernobyl'),
      desc: 'In April 1986, an explosion at the Chernobyl nuclear power plant in the Union of Soviet Socialist Republics becomes one of the world\'s worst man-made catastrophes.' },
    { id: 'musaranas', title: 'Musarañas', type: 'movie', year: 2014, genre: 'Drama', genres: ['Drama', 'Horror'], age: '18+', country: 'Spain', studio: 'Pokeepsie Films', duration: '1h 31m', rating: 6.3, imdb: 6.2, poster: I('p-musaranas'), hero: I('p-musaranas'),
      desc: 'In 1950s Madrid, an agoraphobic seamstress keeps her younger sister in a tight grip until an injured neighbor arrives at their door.' },
    { id: 'her', title: 'Her', type: 'movie', year: 2013, genre: 'Drama', genres: ['Drama', 'Romance', 'Sci-Fi'], age: '18+', country: 'USA', studio: 'Annapurna', duration: '2h 6m', rating: 8.0, imdb: 8.0, poster: I('p-her'), hero: I('p-her'),
      desc: 'In a near future, a lonely writer develops an unlikely relationship with an operating system designed to meet his every need.' },
    { id: 'moon', title: 'Moon', type: 'movie', year: 2009, genre: 'Sci-Fi', genres: ['Sci-Fi', 'Drama'], age: '16+', country: 'UK', studio: 'Liberty Films', duration: '1h 37m', rating: 7.8, imdb: 7.8, poster: I('p-moon'), hero: I('p-moon'),
      desc: 'Astronaut Sam Bell has a quintessentially personal encounter toward the end of his three-year stint on the Moon.' },
    { id: 'billions', title: 'Billions', type: 'series', year: 2016, genre: 'Drama', genres: ['Drama'], age: '18+', country: 'USA', studio: 'Showtime', duration: '7 seasons', rating: 8.4, imdb: 8.4, poster: I('w-billions'), wide: I('w-billions'), hero: I('w-billions'),
      desc: 'U.S. Attorney Chuck Rhoades goes after hedge fund king Bobby "Axe" Axelrod in a battle between two powerful New York figures.' },
    { id: 'lastofus', title: 'The Last Of Us', type: 'series', year: 2023, genre: 'Action', genres: ['Action', 'Drama', 'Sci-Fi'], age: '18+', country: 'USA', studio: 'HBO', duration: '2 seasons', rating: 8.7, imdb: 8.7, poster: I('w-lastofus'), wide: I('w-lastofus'), hero: I('w-lastofus'),
      desc: 'After a global pandemic destroys civilization, a hardened survivor takes charge of a 14-year-old girl who may be humanity\'s last hope.' },
    { id: 'moneyheist', title: 'Money Heist', type: 'series', year: 2017, genre: 'Thriller', genres: ['Thriller', 'Crime', 'Action'], age: '16+', country: 'Spain', studio: 'Netflix', duration: '5 parts', rating: 8.2, imdb: 8.2, poster: I('w-moneyheist'), wide: I('w-moneyheist'), hero: I('w-moneyheist'),
      desc: 'An unusual group of robbers attempt to carry out the most perfect robbery in Spanish history — stealing 2.4 billion euros from the Royal Mint of Spain.' },
    { id: 'them', title: 'Them', type: 'series', year: 2021, genre: 'Thriller', genres: ['Thriller', 'Horror'], age: '18+', country: 'USA', studio: 'Prime Video', duration: '2 seasons', rating: 7.3, imdb: 7.3, poster: I('w-them'), wide: I('w-them'), hero: I('w-them'),
      desc: 'A Black family moves from North Carolina to an all-white Los Angeles neighborhood during the period known as the Great Migration.' },
    { id: 'enemy', title: 'Enemy', type: 'movie', year: 2013, genre: 'Drama', genres: ['Drama', 'Mystery', 'Thriller'], age: '18+', country: 'Canada', studio: 'Rhombus Media', duration: '1h 31m', rating: 6.9, imdb: 6.9, poster: I('p-enemy'), hero: I('p-enemy'),
      desc: 'A man seeks out his exact look-alike after spotting him in a movie.' },
    { id: 'enemy2', title: 'Enemy', type: 'movie', year: 2023, genre: 'Thriller', genres: ['Thriller'], age: '18+', country: 'USA', studio: 'A24', duration: '1h 31m', rating: 7.0, imdb: 6.9, poster: I('p-enemy2'), hero: I('p-enemy2'),
      desc: 'A history professor discovers a double and begins a quest that drives him to the edge of his own identity.' },
    { id: 'oldboy', title: 'Oldboy', type: 'movie', year: 2003, genre: 'Action', genres: ['Action', 'Drama', 'Mystery'], age: '18+', country: 'South Korea', studio: 'Show East', duration: '2h 0m', rating: 8.4, imdb: 8.3, poster: I('p-oldboy'), hero: I('p-oldboy'),
      desc: 'After being kidnapped and imprisoned for fifteen years, Oh Dae-Su is released, only to find that he must find his captor in five days.' },
    { id: 'killbill', title: 'Kill Bill: Vol. 1', type: 'movie', year: 2003, genre: 'Action', genres: ['Action', 'Crime'], age: '18+', country: 'USA', studio: 'Miramax', duration: '1h 51m', rating: 8.2, imdb: 8.2, poster: I('p-killbill'), hero: I('p-killbill'),
      desc: 'After awakening from a four-year coma, a former assassin wreaks vengeance on the team of assassins who betrayed her.' },
    { id: 'crown', title: 'The Crown', type: 'series', year: 2016, genre: 'Drama', genres: ['Drama', 'History'], age: '16+', country: 'UK', studio: 'Netflix', duration: '6 seasons', rating: 8.6, imdb: 8.6, poster: I('p-crown'), hero: I('p-crown'),
      desc: 'Follows the political rivalries and romance of Queen Elizabeth II\'s reign and the events that shaped the second half of the twentieth century.' },
    { id: 'ahs', title: 'American Horror Story', type: 'series', year: 2011, genre: 'Horror', genres: ['Horror', 'Drama'], age: '18+', country: 'USA', studio: 'FX', duration: '12 seasons', rating: 8.0, imdb: 8.0, poster: I('p-ahs'), hero: I('p-ahs'),
      desc: 'An anthology series centering on different characters and locations, including a house with a murderous past, an insane asylum and a witch coven.' },
    { id: 'westworld', title: 'Westworld', type: 'series', year: 2016, genre: 'Sci-Fi', genres: ['Sci-Fi', 'Drama', 'Mystery'], age: '18+', country: 'USA', studio: 'HBO', duration: '4 seasons', rating: 8.5, imdb: 8.5, poster: I('p-westworld'), hero: I('p-westworld'),
      desc: 'At the intersection of the near future and the reimagined past, explore a world in which every human appetite can be indulged without consequence.' },
    { id: 'hotd', title: 'House of the Dragon', type: 'series', year: 2022, genre: 'Drama', genres: ['Drama', 'Fantasy', 'Action'], age: '18+', country: 'USA', studio: 'HBO', duration: '2 seasons', rating: 8.3, imdb: 8.3, poster: I('p-hotd'), hero: I('p-hotd'),
      desc: 'An internal succession war within House Targaryen at the height of its power, 172 years before the birth of Daenerys Targaryen.' },
    { id: 'alien', title: 'Alien: Covenant', type: 'movie', year: 2017, genre: 'Horror', genres: ['Horror', 'Sci-Fi'], age: '18+', country: 'USA', studio: '20th Century Fox', duration: '2h 1m', rating: 6.1, imdb: 6.4, poster: I('hero-alien'), hero: I('hero-alien'),
      desc: 'Bound for a remote planet on the far side of the galaxy, members (Katherine Waterston, Billy Crudup) of the colony ship Covenant discover what they think to be an uncharted paradise. While there, they meet David (Michael Fassbender), the synthetic survivor of the doomed Prometheus expedition.' },
    { id: 'dahmer', title: 'Dahmer', type: 'series', year: 2022, genre: 'Drama', genres: ['Drama', 'Crime', 'Thriller'], age: '18+', country: 'USA', studio: 'Netflix', duration: '10 episodes', rating: 7.1, imdb: 7.9, poster: I('p-dahmer'), hero: I('hero-dahmer'), wide: I('t-dahmer2'),
      desc: 'This series examines the gruesome and horrific true crimes of Jeffrey Dahmer and the systemic failures that enabled one of America\'s most notorious serial killers to continue his murderous spree in the United States for over a decade.' },
    { id: '1899', title: '1899', type: 'series', year: 2022, genre: 'Drama', genres: ['Drama', 'Mystery', 'Sci-Fi'], age: '16+', country: 'Germany', studio: 'Netflix', duration: '8 episodes', rating: 7.3, imdb: 7.3, poster: I('p-1899'), hero: I('p-1899'),
      desc: 'Immigrants on a steamship traveling from London to New York get caught in a mysterious riddle after finding a second vessel adrift on the open sea.' },
    { id: 'watcher', title: 'The Watcher', type: 'movie', year: 2024, genre: 'Horror', genres: ['Horror', 'Thriller'], age: '18+', country: 'USA', studio: 'A24', duration: '1h 36m', rating: 6.5, imdb: 6.3, poster: I('p-eye'), hero: I('p-eye'),
      desc: 'A young woman begins to see things nobody else can after a strange eye condition, blurring the line between vision and reality.' },
    { id: 'abigail', title: 'Abigail', type: 'movie', year: 2024, genre: 'Horror', genres: ['Horror', 'Comedy'], age: '18+', country: 'USA', studio: 'Universal', duration: '1h 49m', rating: 6.6, imdb: 6.5, poster: I('p-abigail'), hero: I('p-abigail'),
      desc: 'After a group of criminals kidnap the ballerina daughter of a powerful underworld figure, they retreat to an isolated mansion, unaware that they\'re locked inside with no normal little girl.' },
    { id: 'dark', title: 'The Dark', type: 'series', year: 2018, genre: 'Drama', genres: ['Drama', 'Mystery', 'Sci-Fi'], age: '16+', country: 'Germany', studio: 'Netflix', duration: '3 seasons', rating: 8.7, imdb: 8.7, poster: I('p-dark'), hero: I('p-dark'),
      desc: 'A family saga with a supernatural twist, set in a German town where the disappearance of two young children exposes the relationships among four families.' },
    { id: 'romulus', title: 'Alien: Romulus', type: 'movie', year: 2024, genre: 'Horror', genres: ['Horror', 'Sci-Fi'], age: '18+', country: 'USA', studio: '20th Century Studios', duration: '1h 59m', rating: 7.2, imdb: 7.2, poster: I('p-romulus'), hero: I('p-romulus'),
      desc: 'While scavenging the deep ends of a derelict space station, a group of young space colonizers come face to face with the most terrifying life form in the universe.' },
    { id: 'dunkirk', title: 'Dunkirk', type: 'movie', year: 2017, genre: 'Drama', genres: ['Drama', 'Action', 'History'], age: '12+', country: 'UK', studio: 'Warner Bros.', duration: '1h 46m', rating: 7.8, imdb: 7.8, poster: I('p-dunkirk'), hero: I('p-dunkirk'),
      desc: 'Allied soldiers from Belgium, the British Commonwealth and Empire, and France are surrounded by the German Army and evacuated during a fierce battle in World War II.' },
    { id: 'pirates1', title: 'Pirates of the Caribbean: On Stranger Tides', type: 'movie', year: 2011, genre: 'Adventure', genres: ['Adventure', 'Fantasy'], age: '12+', country: 'USA', studio: 'Disney', duration: '2h 17m', rating: 6.6, imdb: 6.6, poster: I('p-pirates1'), hero: I('p-pirates1'),
      desc: 'Jack Sparrow and Barbossa embark on a quest to find the elusive fountain of youth, only to discover that Blackbeard and his daughter are after it too.' },
    { id: 'pirates2', title: 'Pirates of the Caribbean: Dead Men Tell No Tales', type: 'movie', year: 2017, genre: 'Adventure', genres: ['Adventure', 'Fantasy'], age: '12+', country: 'USA', studio: 'Disney', duration: '2h 9m', rating: 6.5, imdb: 6.5, poster: I('p-pirates2'), hero: I('p-pirates2'),
      desc: 'Captain Jack Sparrow is pursued by old rival Captain Salazar and a crew of deadly ghosts who have escaped from the Devil\'s Triangle.' },
    { id: 'alice', title: 'Alice in Wonderland', type: 'cartoon', year: 2010, genre: 'Fantasy', genres: ['Fantasy', 'Adventure'], age: '6+', country: 'USA', studio: 'Disney', duration: '1h 48m', rating: 6.4, imdb: 6.4, poster: I('p-alice'), hero: I('p-alice'),
      desc: 'Nineteen-year-old Alice returns to the magical world from her childhood adventure, where she reunites with her old friends and learns of her true destiny.' },
    { id: 'split', title: 'Split', type: 'movie', year: 2016, genre: 'Thriller', genres: ['Thriller', 'Horror'], age: '16+', country: 'USA', studio: 'Universal', duration: '1h 57m', rating: 7.3, imdb: 7.3, poster: I('p-split'), hero: I('p-split'),
      desc: 'Three girls are kidnapped by a man with a diagnosed 23 distinct personalities. They must try to escape before the apparent emergence of a frightful new 24th.' },
    { id: 'thelma', title: 'Thelma', type: 'movie', year: 2017, genre: 'Drama', genres: ['Drama', 'Mystery'], age: '16+', country: 'Norway', studio: 'Motlys', duration: '1h 56m', rating: 7.0, imdb: 7.0, poster: I('p-thelma'), hero: I('p-thelma'),
      desc: 'A college student starts to experience extreme seizures while studying at a university in Oslo, Norway.' },
    { id: 'blackmirror', title: 'Black Mirror', type: 'series', year: 2011, genre: 'Thriller', genres: ['Thriller', 'Sci-Fi', 'Drama'], age: '18+', country: 'UK', studio: 'Netflix', duration: '7 seasons', rating: 8.7, imdb: 8.7, poster: I('p-blackmirror'), hero: I('p-blackmirror'),
      desc: 'An anthology series exploring a twisted, high-tech multiverse where humanity\'s greatest innovations and darkest instincts collide.' },
    { id: 'master', title: 'The Master', type: 'movie', year: 2012, genre: 'Drama', genres: ['Drama'], age: '18+', country: 'USA', studio: 'Annapurna', duration: '2h 18m', rating: 7.1, imdb: 7.1, poster: I('p-themaster'), hero: I('p-themaster'),
      desc: 'A Naval veteran arrives home from war unsettled and uncertain of his future — until he is tantalized by The Cause and its charismatic leader.' },
    { id: 'stand', title: 'The Stand', type: 'series', year: 2020, genre: 'Drama', genres: ['Drama', 'Fantasy', 'Horror'], age: '18+', country: 'USA', studio: 'CBS', duration: '9 episodes', rating: 6.0, imdb: 6.0, poster: I('p-thestand'), hero: I('p-thestand'),
      desc: 'After the world is decimated by a plague, the fate of mankind rests on the shoulders of a 108-year-old woman and a group of survivors.' },
    { id: 'it2', title: 'It: Chapter Two', type: 'movie', year: 2019, genre: 'Horror', genres: ['Horror', 'Fantasy'], age: '18+', country: 'USA', studio: 'New Line', duration: '2h 49m', rating: 6.5, imdb: 6.5, poster: I('p-it2'), hero: I('p-it2'),
      desc: 'Twenty-seven years after their first encounter with the terrifying Pennywise, the Losers Club have grown up and moved away, until a devastating phone call brings them back.' },
    { id: 'ozark', title: 'Ozark', type: 'series', year: 2017, genre: 'Drama', genres: ['Drama', 'Crime', 'Thriller'], age: '18+', country: 'USA', studio: 'Netflix', duration: '4 seasons', rating: 8.5, imdb: 8.5, poster: I('p-ozark'), hero: I('p-ozark'),
      desc: 'A financial advisor drags his family from Chicago to the Missouri Ozarks, where he must launder money to appease a drug boss.' },
    { id: 'imitation', title: 'The Imitation Game', type: 'movie', year: 2014, genre: 'Drama', genres: ['Drama', 'History'], age: '12+', country: 'UK', studio: 'Black Bear', duration: '1h 54m', rating: 8.0, imdb: 8.0, poster: I('p-imitation'), hero: I('p-imitation'),
      desc: 'During World War II, the English mathematical genius Alan Turing tries to crack the German Enigma code with help from fellow mathematicians.' },
    { id: 'quietplace', title: 'A Quiet Place Part II', type: 'movie', year: 2022, genre: 'Horror', genres: ['Horror', 'Sci-Fi'], age: '16+', country: 'USA', studio: 'Paramount', duration: '1h 37m', rating: 7.2, imdb: 7.2, poster: I('p-quietplace'), hero: I('p-quietplace'),
      desc: 'Following the events at home, the Abbott family now face the terrors of the outside world. Forced to venture into the unknown, they realize that the creatures that hunt by sound are not the only threats.' },
    { id: 'got', title: 'Game of Thrones', type: 'series', year: 2011, genre: 'Drama', genres: ['Drama', 'Fantasy', 'Action'], age: '18+', country: 'USA', studio: 'HBO', duration: '8 seasons', rating: 9.2, imdb: 9.2, poster: I('p-got'), hero: I('p-got'),
      desc: 'Nine noble families fight for control over the lands of Westeros, while an ancient enemy returns after being dormant for millennia.' },
    { id: 'presumed', title: 'Presumed Innocent', type: 'series', year: 2024, genre: 'Drama', genres: ['Drama', 'Crime'], age: '18+', country: 'USA', studio: 'Apple TV+', duration: '8 episodes', rating: 7.6, imdb: 7.6, poster: I('p-presumed'), hero: I('p-presumed'),
      desc: 'A horrific murder upends the Chicago Prosecuting Attorney\'s office when one of its own is suspected of the crime.' },
    { id: 'lady', title: 'Lady and the Tramp', type: 'cartoon', year: 1955, genre: 'Animation', genres: ['Animation', 'Family', 'Romance'], age: '0+', country: 'USA', studio: 'Disney', duration: '1h 16m', rating: 7.3, imdb: 7.3, poster: I('g-animation'), hero: I('g-animation'),
      desc: 'The romantic tale of a sheltered uptown Cocker Spaniel dog and a streetwise downtown Mutt.' }
  ];

  const byId = {};
  titles.forEach((t) => { byId[t.id] = t; t.wide = t.wide || t.poster; });

  const people = [
    { id: 'evan', name: 'Evan Peters', role: 'Actor', group: 'Actors', img: I('c-evanpeters') },
    { id: 'richard', name: 'Richard Jenkins', role: 'Actor', group: 'Actors', img: I('c-richardjenkins') },
    { id: 'molly', name: 'Molly Ringwald', role: 'Actress', group: 'Actors', img: I('c-mollyringwald') },
    { id: 'niecy', name: 'Niecy Nash', role: 'Actress', group: 'Actors', img: I('c-niecynash') },
    { id: 'dyllon', name: 'Dyllón Burns', role: 'Actor', group: 'Actors', img: I('c-dyllonburns') },
    { id: 'ryan', name: 'Ryan Murphy', role: 'Writer', group: 'Producers', img: I('c-ryan') },
    { id: 'depp', name: 'Johnny Depp', role: 'Actor, Producer, Musician', group: 'Actors', img: I('hero-depp'), hero: I('hero-depp'),
      roles: ['Actor', 'Producer', 'Musician'], born: 'June 9, 1963 (age 61)', birthName: 'John Christopher Depp II', place: 'Owensboro, Kentucky, U.S', height: '5ft 9 (175.3 cm)', projects: '306, 1983-2024', films: ['pirates1', 'pirates2', 'alice'] },
    { id: 'bill', name: 'Bill Skarsgård', role: 'Actor, Producer', group: 'Actors', img: I('c-billskarsgard') },
    { id: 'jack', name: 'Jack Dylan Grazer', role: 'Actor', group: 'Actors', img: I('c-jack') },
    { id: 'finn', name: 'Finn Wolfhard', role: 'Actor, Director', group: 'Actors', img: I('c-finnwolfhard') },
    { id: 'jeremy', name: 'Jeremy Ray Taylor', role: 'Actor', group: 'Actors', img: I('c-jeremy') },
    { id: 'jaeden', name: 'Jaeden Martell', role: 'Actor', group: 'Actors', img: I('c-jaedenmartell') },
    { id: 'nicholas', name: 'Nicholas Hamilton', role: 'Actor', group: 'Actors', img: I('c-nicholas') },
    { id: 'joshua', name: 'Joshua Dun', role: 'Actor, Director', group: 'Directors', img: I('c-joshua1') },
    { id: 'joshua2', name: 'Joshua Dun', role: 'Actress', group: 'Actors', img: I('c-joshua2') },
    { id: 'samuel', name: 'Samuel L. Jackson', role: 'Actor, Producer', group: 'Actors', img: I('x-samuel') }
  ];
  const personById = {};
  people.forEach((p) => { personById[p.id] = p; });

  const reviews = [
    { name: 'Mark Targo', date: '24.01.2024', score: 9, avatar: I('a-marktargo') },
    { name: 'Liza Miller', date: '4.09.2023', score: 8, avatar: I('a-lizamiller'), title: 'Get Ready to Scream: Why \u2018This\u2019 is the Perfect First Horror Movie',
      text: 'It is a horror movie based on Stephen King\'s novel and is rated R for strong violence, language, and disturbing imagery. Due to the graphic and intense nature of the movie, it may not be suitable for children under 12 or 13. While some children may be able to handle the content of the movie, it is ultimately up to the parents or guardians to decide whether their child can handle the content.' },
    { name: 'Kate', date: '21.02.2022', score: 8, avatar: I('a-kate') },
    { name: 'Alex D', date: '14.02.2022', score: 7, avatar: I('a-alexd'), title: 'It is the best!!!', text: 'It is a great movie but people always say about how \u2018terrifying\u2019 it is, but I dont see it neither does anyone I know. It\'s an amazing story with great performances.' },
    { name: 'Time', date: '14.02.2022', score: 8, avatar: I('a-time'), title: 'Outstanding! But NOT for anyone younger than 18!', text: 'First of all, this series was hands down THE BEST true crime series I have ever seen. It was horrific, extremely sad, violent, wicked, shocking, disturbing, true to what actually happened and the acting was phenomenal.' }
  ];

  const seasons = {
    1: [
      { n: 1, title: 'Episode One', date: 'Sep 21 • 2022', min: 49, img: I('ep-s1e1'), dur: '49:45', progress: 0.35 },
      { n: 2, title: 'Please Don\'t Go', date: 'Sep 21 • 2022', min: 56, img: I('ep-s1e2'), dur: '48:45', progress: 0.3 },
      { n: 3, title: 'Doin\' A Dahmer', date: 'Sep 21 • 2022', min: 53, img: I('ep-s1e3'), dur: '44:04' },
      { n: 4, title: 'The Good Boy Box', date: 'Sep 21 • 2022', min: 45, img: I('e-l3'), dur: '45:12' },
      { n: 5, title: 'Blood On Their Hands', date: 'Sep 21 • 2022', min: 59, img: I('e-l5'), dur: '59:02' },
      { n: 6, title: 'Silenced', date: 'Sep 21 • 2022', min: 59, img: I('e-l6'), dur: '58:40' },
      { n: 7, title: 'Cassandra', date: 'Sep 21 • 2022', min: 52, img: I('t-dahmer1'), dur: '52:18' },
      { n: 8, title: 'Lionel', date: 'Sep 21 • 2022', min: 51, img: I('t-dahmer3'), dur: '51:30' }
    ],
    2: [
      { n: 1, title: 'A New Chapter', date: 'Feb 15 • 2023', min: 48, img: I('t-dahmer2'), dur: '48:10' },
      { n: 2, title: 'The Visitor', date: 'Feb 22 • 2023', min: 51, img: I('e-l1'), dur: '51:22' },
      { n: 3, title: 'Shadows', date: 'Mar 1 • 2023', min: 47, img: I('e-l2'), dur: '47:05' }
    ],
    3: [
      { n: 1, title: 'Aftermath', date: 'Sep 19 • 2024', min: 55, img: I('e-l5'), dur: '55:00' },
      { n: 2, title: 'The Trial', date: 'Sep 19 • 2024', min: 53, img: I('e-l6'), dur: '53:40' }
    ]
  };

  const trailers = [
    { title: 'Official trailer: Season 1', date: 'Jun 24 • 2022', dur: '3:45', img: I('t-dahmer1') },
    { title: 'Official trailer: Season 2', date: 'Feb 15 • 2023', dur: '1:15', img: I('t-dahmer2') },
    { title: 'Monster: The Jeffrey Dahmer Story', date: 'Sep 2 • 2022', dur: '2:31', img: I('t-dahmer3') }
  ];

  const genres = [
    { name: 'Action', img: I('g-action') }, { name: 'Comedy', img: I('g-comedy') },
    { name: 'Adventure', img: I('g-adventure') }, { name: 'Animation', img: I('g-animation') },
    { name: 'Crime', img: I('g-crime') }, { name: 'Drama', img: I('g-drama') },
    { name: 'Fantasy', img: I('g-fantasy') }, { name: 'Horror', img: I('g-horror') },
    { name: 'Thriller', img: I('hero-thriller'), hero: I('hero-thriller') }, { name: 'Music', img: I('g-music') },
    { name: 'Sci-Fi', img: I('x-matrix') }
  ];

  const avatars = {
    'Games of Thrones': [I('av-got1'), I('av-got2'), I('av-got3'), I('av-got4')],
    'Superheroes': [I('av-sh1'), I('av-sh2'), I('av-sh3'), I('av-sh4'), I('av-james')],
    'Avatar': [I('av-av1'), I('av-av2'), I('av-av3'), I('av-av4')],
    'Dune': [I('av-du1'), I('av-du2'), I('av-du3'), I('av-du4')]
  };

  const shelves = {
    hero: ['joker', 'dahmer', 'alien', 'dune2', 'oppenheimer'],
    selected: ['elephant', 'chernobyl', 'musaranas', 'her', 'moon', 'enemy2', 'thelma'],
    popular: ['billions', 'lastofus', 'moneyheist', 'them', 'you'],
    toprated: ['enemy', 'oldboy', 'killbill', 'imitation', 'master'],
    thrillers: ['them', 'you', 'moneyheist', 'blackmirror'],
    popularSeries: ['crown', 'ahs', 'westworld', 'hotd', 'got', 'ozark', 'dark', 'chernobyl'],
    prefs: ['crown', 'imitation', 'dahmer', 'enemy', 'got', 'her', 'chernobyl', 'westworld', 'musaranas', 'moon', 'dune1', 'it2'],
    searched: ['dark', 'her', 'romulus', 'split'],
    topSearches: ['1899', 'crown', 'musaranas', 'dune2', 'abigail'],
    catalog: ['1899', 'enemy2', 'watcher', 'abigail', 'dark', 'romulus', 'split', 'thelma', 'quietplace', 'it2'],
    alsoLike: ['westworld', 'split', 'thelma', 'moon'],
    watched: ['stand', 'it2', 'ozark', 'crown'],
    mustWatch: ['imitation', 'quietplace', 'got', 'presumed', 'split', 'westworld'],
    favorites: ['blackmirror', 'master', 'chernobyl', 'her']
  };

  window.MM = { I, titles, byId, people, personById, reviews, seasons, trailers, genres, avatars, shelves };
})();
