/* HITSTER Italia - Film & Serie TV: titolo | artista | anno | + se è un gruppo o sono più artisti | film o serie | titolo su Spotify, se diverso */
const ANNI_FILM = `
Jaws Main Theme|John Williams|1975||Lo squalo
(I've Had) The Time of My Life|Bill Medley, Jennifer Warnes|1987|+|Dirty Dancing
Reality|Richard Sanderson|1980||Il tempo delle mele
The Theme from "A Summer Place"|Percy Faith & His Orchestra|1959|+|Scandalo al sole
Tuyo|Rodrigo Amarante|2015||Narcos
A Little Party Never Killed Nobody (All We Got)|Fergie, Q-Tip, GoonRock|2013|+|Il grande Gatsby
La valse d'Amélie|Yann Tiersen|2001||Il favoloso mondo di Amélie
(Everything I Do) I Do It For You|Bryan Adams|1991||Robin Hood - Principe dei ladri
Stia con noi|Vittorio Amandola|1992||La bella e la bestia
Bohemian Rhapsody|Queen|1975|+|Bohemian Rhapsody
I Say a Little Prayer|Rupert Everett & Cast|1997|+|Il matrimonio del mio migliore amico
I Puffi sanno|Cristina D'Avena|1987||I Puffi
Ghostbusters|Ray Parker Jr.|1984||Ghostbusters
Purple Rain|Prince|1984||Purple Rain
I Will Always Love You|Whitney Houston|1992||Guardia del corpo
Mi piace se ti muovi|Madagascar Gang|2005|+|Madagascar
Rock the Casbah|The Clash|1982|+|
Where Is My Mind?|Pixies|1988|+|Fight Club
Che loco che mi sento!|Simone Iuè, Emiliano Coltorti|2017|+|Coco
Let's Call the Whole Thing Off|Ella Fitzgerald, Louis Armstrong|1957|+|Harry, ti presento Sally...
My Life Is Going On|Cecilia Krull|2017||La casa di carta
Every Other Freckle|alt-J|2014|+|Lovesick
La dolce vita|Nino Rota|1960||La dolce vita
Far l'amore|Bob Sinclar, Raffaella Carrà|2011|+|La grande bellezza
Alle venti...|Audio 2|1998|+|Così è la vita
I Don't Want to Wait|Paula Cole|1996||Dawson's Creek
City of Stars|Ryan Gosling, Emma Stone|2016|+|La La Land
Raiders March|John Williams|1981||I predatori dell'arca perduta
Sere nere|Tiziano Ferro|2003||Tre metri sopra il cielo
Profondo rosso|Goblin|1975|+|Profondo rosso
Too Drunk to F***|Nouvelle Vague|2004|+|Grindhouse - Planet Terror|Too Drunk*
E se domani|Mina|1964||Vaghe stelle dell'Orsa...
In the City|Joe Walsh|1979||I guerrieri della notte
Free Bird|Lynyrd Skynyrd|1973|+|Forrest Gump
Won't Get Fooled Again|The Who|1971|+|CSI: Miami
Capitan Harlock|La Banda dei Bucanieri|1979|+|Capitan Harlock
New Sensation|INXS|1987|+|
London Calling|The Clash|1979|+|Billy Elliot
Running Up That Hill (A Deal With God)|Kate Bush|1985||Stranger Things
thank u, next|Vitamin String Quartet|2019|+|Bridgerton
Streets of Philadelphia|Bruce Springsteen|1993||Philadelphia
I Still Haven't Found What I'm Looking For|U2|1987|+|Se scappi, ti sposo
9 to 5|Dolly Parton|1980||Dalle 9 alle 5... orario continuato
Farò di te un uomo|Enrico Papi, Simona Pozzoli, Vittorio Matteucci|1998|+|Mulan
Yesterday|The Beatles|1965|+|Yesterday
Sunrise|Norah Jones|2004||
Cabaret|Liza Minnelli|1972||Cabaret
I Don't Want to Miss a Thing|Aerosmith|1998|+|Armageddon
Dolce Lassie|Giorgia|2007||Lassie
The Office - Main Theme|Jay Ferguson|2005||The Office|The Office*
As Time Goes By|Dooley Wilson|1942||Casablanca
Sunflower|Post Malone, Swae Lee|2018|+|Spider-Man - Un nuovo universo
Giù per il bayou|Luca Laurenti|2009||La principessa e il ranocchio
Star Wars (Main Theme)|John Williams, London Symphony Orchestra|1977|+|Guerre stellari
Paint It, Black|The Rolling Stones|1966|+|Full Metal Jacket
Satisfied Mind|Johnny Cash|2004||Kill Bill: Volume 2
How Soon Is Now?|Love Spit Love|1996|+|Streghe|Charmed*
The Avengers|Alan Silvestri|2012||The Avengers
La vita è bella|Nicola Piovani|1997||La vita è bella
Happy|Pharrell Williams|2013||Cattivissimo me 2
La prima cosa bella|Nicola Di Bari|1970||La prima cosa bella
Per un pugno di dollari - Titoli|Ennio Morricone|1964||Per un pugno di dollari
Furia|Mal|1977||Furia
"Heroes"|David Bowie|1977||Noi siamo infinito
House of Cards Main Title Theme|Jeff Beal|2013||House of Cards
Meraviglioso|Negramaro|2008|+|Italians
Mutt|blink-182|1999|+|American Pie
2 the Night|Ottmar Liebert|1990||Il ciclone
Thank You|Dido|1998||Sliding Doors
Macho Man|Village People|1978|+|La famiglia Addams 2
Don't Stop Believin'|Glee Cast|2009|+|Glee
Angela|Checco Zalone, Mitili Ignoti|2009|+|Cado dalle nubi
Greased Lightnin'|John Travolta|1978||Grease|Greased Light*
Singin' in the Rain|Gene Kelly|1952||Cantando sotto la pioggia
One More Kiss, Dear|Vangelis|1982||Blade Runner
Sinfonia n. 9: II. Molto vivace|Ludwig van Beethoven|1824||Arancia meccanica|Symphony No. 9 in D Minor*
Mystery of Love|Sufjan Stevens|2017||Chiamami col tuo nome
I'm Always Here (Baywatch Theme)|Jimi Jamison|1989||Baywatch
One Way or Another|Blondie|1978|+|Mean Girls
Hot Stuff|Donna Summer|1979||Full Monty
Layla|Derek & The Dominos|1970|+|Quei bravi ragazzi
Somewhere Only We Know|Keane|2004|+|La casa sul lago del tempo
Cheek to Cheek|Fred Astaire|1935||Cappello a cilindro
Jump (For My Love)|The Pointer Sisters|1983|+|Love Actually
Oltre l'orizzonte|Chiara Grispo|2016||Oceania
You Know My Name|Chris Cornell|2006||Casino Royale
Dopo il fiume cosa c'è|Manuela Villa|1995||Pocahontas
Smetto quando voglio|Scarda|2014||Smetto quando voglio
Theme from Jurassic Park|John Williams|1993||Jurassic Park
Over the Rainbow|Judy Garland|1939||Il mago di Oz
Grande figlio di puttana|Stadio|1982|+|Borotalco
Part of Me, Part of You|Glenn Frey|1991||Thelma & Louise
I Just Called to Say I Love You|Stevie Wonder|1984||La signora in rosso
Fortunate Son|Creedence Clearwater Revival|1969|+|Forrest Gump
Twin Peaks Theme|Angelo Badalamenti|1990||Twin Peaks
Ho perso le parole|Ligabue|1998||Radiofreccia
The Nanny Named Fran|Ann Hampton Callaway|1993||La tata
Nuje vulimme 'na speranza|Ntò, Lucariello|2014|+|Gomorra - La serie
My Heart Will Go On|Céline Dion|1997||Titanic
Can't Take My Eyes off You|Frankie Valli|1967||Il cacciatore
Big Bang Theory Theme|Barenaked Ladies|2007|+|The Big Bang Theory
Moonlight Shadow|Mike Oldfield|1983||
California|Phantom Planet|2002|+|The O.C.
The Power|SNAP!|1990|+|Le ragazze del Coyote Ugly
We'll Meet Again|Vera Lynn|1939||Il dottor Stranamore
I Wanna Be Sedated|Ramones|1978|+|Rock 'n' Roll High School
Born Slippy|Underworld|1995|+|Trainspotting
Hurricane|Bob Dylan|1975||Hurricane - Il grido dell'innocenza
Take My Breath Away|Berlin|1986|+|Top Gun
I sogni son desideri|Maria Cristina Brancucci|1967||Cenerentola
Be My Baby|The Ronettes|1963|+|Dirty Dancing
BRAND NEW BITCH|COBRAH|2021||
Buon viaggio (Share the Love)|Cesare Cremonini|2015||
Seems Like Old Times|Guy Lombardo & His Royal Canadians|1946|+|Io e Annie
'O mar for|Stefano Lentini, Matteo Paolillo|2020|+|Mare fuori
Down in Mexico|The Coasters|1956|+|Grindhouse - A prova di morte
Scotty Doesn't Know|Lustra|2004|+|EuroTrip
Barcelona|Giulia y los Tellarini|2007|+|Vicky Cristina Barcelona
Mrs. Robinson|Simon & Garfunkel|1968|+|Il laureato
Surfin' Bird|The Trashmen|1963|+|Full Metal Jacket
The Hanging Tree|James Newton Howard, Jennifer Lawrence|2014|+|Hunger Games: Il canto della rivolta - Parte 1
To Build a Home|The Cinematic Orchestra, Patrick Watson|2007|+|This Is Us
Raindrops Keep Fallin' on My Head|B.J. Thomas|1969||Butch Cassidy
50mila|Nina Zilli|2009||Mine vaganti
Rockin' Robin|Bobby Day|1958||Stand by Me - Ricordo di un'estate
Don't You (Forget About Me)|Simple Minds|1985|+|Breakfast Club
Wild Wild West|Will Smith, Dru Hill, Kool Moe Dee|1999|+|Wild Wild West
Immigrant Song|Led Zeppelin|1970|+|Thor: Ragnarok
Dead Already|Thomas Newman|1999||American Beauty
Lupin l'incorreggibile Lupin|Enzo Draghi|1987||Lupin III
Il gatto Doraemon|Oliver Onions|1982|+|Doraemon
Suddenly I See|KT Tunstall|2004||Il diavolo veste Prada
Ode to Oren Ishii|RZA|2003||Kill Bill: Volume 1
"The Simpsons" Main Title Theme|Danny Elfman|1989||I Simpson
Il mondo è mio|Vincent Thoma, Cristina Fecchio|1993|+|Aladdin
Wannabe|Spice Girls|1996|+|Spice Girls - Il film
Cat People (Putting Out Fire)|David Bowie|1982||Bastardi senza gloria
Origami all'alba|Matteo Paolillo, Lolloflow, Clara|2023|+|Mare fuori
In fondo al mar|Ronny Grant|1990||La sirenetta
Una canzone per te|Vasco Rossi|1983||
In tuo figlio|Phil Collins|1999||Tarzan
Where You Lead, I Will Follow|Carole King|2000||Una mamma per amica
Angel|Massive Attack, Horace Andy|1998|+|Snatch
Minor Swing|Rachel Portman, Johnny Depp|2000|+|Chocolat
One More Time|Laura Pausini|1999||Le parole che non ti ho detto
Laughing on the Outside|Bernadette Carroll|1962||The End of the F***ing World
La canzone del non compleanno|Cast di Alice nel paese delle meraviglie|1951|+|Alice nel paese delle meraviglie
Strappati lungo i bordi|Giancane|2021||Strappare lungo i bordi
I'm Just Ken|Ryan Gosling|2023||Barbie
Skyfall|Adele|2012||Skyfall
Earned It|The Weeknd|2014||Cinquanta sfumature di grigio
Who Let the Dogs Out|Baha Men|2000|+|Una notte da leoni
Mad World|Gary Jules, Michael Andrews|2001|+|Donnie Darko
Stayin' Alive|Bee Gees|1977|+|La febbre del sabato sera
All I Want Is You|Barry Louis Polisar|1977||Juno
Still Don't Know My Name|Labrinth|2019||Euphoria
Giudizi universali|Samuele Bersani|1997||Chiedimi se sono felice
Casa Vianello|Simplylove|1988||Casa Vianello
Stuck in the Middle with You|Stealers Wheel|1972|+|Le iene
Fire|Jimi Hendrix|1967||Lords of Dogtown
Whiplash|Hank Levy|2014||Whiplash
Un'emozione da poco|Anna Oxa|1978||Lo chiamavano Jeeg Robot
The Goonies 'R' Good Enough|Cyndi Lauper|1985||I Goonies
Maniac|Michael Sembello|1983||Flashdance
You Can Leave Your Hat On|Joe Cocker|1986||9 settimane e ½
You Really Got Me|The Kinks|1964|+|
Dancing Queen|Meryl Streep, Julie Walters, Christine Baranski|2008|+|Mamma Mia!
Like a Prayer|Madonna|1989||Deadpool & Wolverine
I'll Be There for You|The Rembrandts|1995|+|Friends
Immaturi|Alex Britti|2011||Immaturi
Mamma Mia|Meryl Streep|2008||Mamma Mia!
I'm Gonna Be (500 Miles)|The Proclaimers|1988|+|How I Met Your Mother
Happy Days|Pratt & McClain|1976|+|Happy Days
Je t'aime|Giulia Luzi|2016||Un medico in famiglia
Hooked on a Feeling|Blue Swede, Björn Skifs|1974|+|Guardiani della Galassia
Urca urca tirulero|Cast di Robin Hood|1974|+|Robin Hood
La profondità degli abissi|Manuel Agnelli|2021||Diabolik
Iris|The Goo Goo Dolls|1998|+|City of Angels
He's a Pirate|Klaus Badelt, Hans Zimmer|2003|+|La maledizione della prima luna
The Rains of Castamere|Ramin Djawadi, Serj Tankian|2019|+|Il Trono di Spade
Baciami ancora|Jovanotti|2010||Baciami ancora
Posso farcela|Alex Baroni|1997||Hercules
Guaranteed|Eddie Vedder|2007||Into the Wild
Facciamo un pupazzo insieme?|Lucrezia Cesari, Serena Rossi|2013|+|Frozen - Il regno di ghiaccio
It Must Have Been Love|Roxette|1990|+|Pretty Woman
Beautiful Theme Song|David Kurtz|1987||Beautiful
I'm Shipping Up to Boston|Dropkick Murphys|2005|+|The Departed
Pokémon: oltre i cieli dell'avventura|Giorgio Vanni|2001||Pokémon
Hush|Deep Purple|1968|+|C'era una volta a... Hollywood
Blowin' in the Wind|Bob Dylan|1963||
Via di qua|Eros Pagni, Massimo Ranieri|1996|+|Il gobbo di Notre Dame
Con un deca|883|1992|+|Hanno ucciso l'Uomo Ragno
The Living Proof|Mary J. Blige|2011||The Help
Horsin' Around Theme|Jesse Novak|2014||BoJack Horseman
Gocce di memoria|Giorgia|2003||La finestra di fronte
Mentre dormi|Max Gazzè|2010||Basilicata coast to coast
Hedwig's Theme|John Williams|2001||Harry Potter e la pietra filosofale
Tutta colpa di Freud|Daniele Silvestri|2014||Tutta colpa di Freud
Eye of the Tiger|Survivor|1982|+|Rocky III
Pretty Thing|Bo Diddley|1955||The Wolf of Wall Street
I migliori anni della nostra vita|Renato Zero|1995||Il divo
Footloose|Kenny Loggins|1984||Footloose
Another Day of Sun|La La Land Cast|2016|+|La La Land
True Faith|New Order|1987|+|American Psycho
The Power of Love|Huey Lewis & The News|1985|+|Ritorno al futuro
La musica prima del massacro|Ennio Morricone|2015||The Hateful Eight
The Murder|Bernard Herrmann|1960||Psyco
Lovefool|The Cardigans|1996|+|Romeo + Giulietta
Ho imparato a sognare|Negrita|1997|+|Tre uomini e una gamba
Fai una fischiatina|Cast di Pinocchio|1947|+|Pinocchio
Che campioni Holly e Benji|Cristina D'Avena, Marco Destro|1994|+|Holly e Benji
Tazmania|Cristina D'Avena, Pietro Ubaldi|1992|+|Tazmania
Il cielo in una stanza|Giorgia|1999||Il cielo in una stanza
Real Gone|Sheryl Crow|2006||Cars
All by Myself|Jamie O'Neal|2001||Il diario di Bridget Jones
Princes of the Universe|Queen|1986|+|Highlander
Ken il guerriero|Spectra|1987|+|Ken il guerriero
I Believe I Can Fly|R. Kelly|1996||Space Jam
Hai un amico in me|Riccardo Cocciante|1996||Toy Story
Sweet Emotion|Aerosmith|1975|+|Armageddon
Never Ending Story|Limahl|1984||La storia infinita
Breaking Bad Main Title Theme|Dave Porter|2008||Breaking Bad
Soul Bossa Nova|Quincy Jones|1962||Austin Powers
Questo è Halloween|Cast di Nightmare Before Christmas|1994|+|Nightmare Before Christmas
L'ultimo bacio|Carmen Consoli|2000||L'ultimo bacio
Mila e Shiro due cuori nella pallavolo|Cristina D'Avena|1986||Mila e Shiro
Mago Merlino|Cast di La spada nella roccia|1963|+|La spada nella roccia
Django|Luis Bacalov, Rocky Roberts|1966|+|Django Unchained
Hey Girl|Zooey Deschanel|2011||New Girl
Stuck on You|Elvis Presley|1960||Lilo & Stitch
Hakuna Matata|Augusto Giardino, Roberto Stocchi|1994|+|Il re leone
Gli occhi del cuore|Elio e le Storie Tese|2007|+|Boris
Fame|Irene Cara|1980||Saranno famosi
What's My Destiny Dragon Ball|Giorgio Vanni|2000||Dragon Ball
Don't Stop Me Now|Queen|1978|+|L'alba dei morti dementi
Married Life|Michael Giacchino|2009||Up
Call Me|Blondie|1980|+|American Gigolo
Rock 'n' Roll (Part 2)|Gary Glitter|1972||Joker
Men in Black|Will Smith|1997||Men in Black
The James Bond Theme|John Barry|1962||Agente 007 - Licenza di uccidere
Waiting for the Miracle|Leonard Cohen|1992||Assassini nati
Supermassive Black Hole|Muse|2006|+|Twilight
L'Uomo Tigre|I Cavalieri del Re|1982|+|L'Uomo Tigre
Superman|Lazlo Bane|2000|+|Scrubs
Main Title - Gone With the Wind|Max Steiner|1939||Via col vento|Main Title
Breaking Free|Zac Efron, Vanessa Hudgens|2006|+|High School Musical
Aloha! (Main Title Theme)|Cristobal Tapia De Veer|2021||The White Lotus
Io lo so|Cast di La bella addormentata nel bosco|1959|+|La bella addormentata nel bosco
When You Say Nothing at All|Ronan Keating|1999||Notting Hill
There Is a Light That Never Goes Out|The Smiths|1986|+|(500) giorni insieme
Can't Fight the Moonlight|LeAnn Rimes|2000||Le ragazze del Coyote Ugly
Wake Me Up Before You Go-Go|Wham!|1984|+|Zoolander
Defying Gravity|Cynthia Erivo, Ariana Grande|2024|+|Wicked
Pink Soldiers|Kim Sungsoo|2021||Squid Game
The Good, the Bad and the Ugly|Ennio Morricone|1966||Il buono, il brutto, il cattivo
Red Right Hand|Nick Cave & The Bad Seeds|1994|+|Peaky Blinders
The Greatest Show|Hugh Jackman, Keala Settle, Zac Efron|2017|+|The Greatest Showman
Up Where We Belong|Joe Cocker, Jennifer Warnes|1982|+|Ufficiale e gentiluomo
Adesso che ci siete voi|Matteo Branciamore|2012||I Cesaroni
Just Dropped In (To See What Condition My Condition Was In)|Kenny Rogers & The First Edition|1967|+|Il grande Lebowski
Address Unknown|The Ink Spots|1939|+|Better Call Saul
The X-Files Main Theme|Mark Snow|1993||X-Files
Now We Are Free|Hans Zimmer, Lisa Gerrard|2000|+|Il gladiatore
I'm a Believer|Smash Mouth|2001|+|Shrek
Acqua e sapone|Stadio|1983|+|Acqua e sapone
Mentre aspetto che ritorni|Renato Zero|2005||Come un gatto in tangenziale
Lose Yourself|Eminem|2002||8 Mile
The Other Side|SZA, Justin Timberlake|2020|+|Trolls World Tour
Supercalifragilistic-espiralidoso|Oreste Lionello, Tina Centi|1965|+|Mary Poppins
Unchained Melody|The Righteous Brothers|1965|+|Ghost
Tokyo Drift (Fast & Furious)|Teriyaki Boyz|2006|+|The Fast and the Furious: Tokyo Drift
Super Freak|Rick James|1981||Little Miss Sunshine
Tiny Dancer|Elton John|1971||Almost Famous - Quasi famosi
The End|The Doors|1967|+|Apocalypse Now
Ufo Robot|Actarus|1978|+|Atlas Ufo Robot
Tubular Bells|Mike Oldfield|1973||L'esorcista
Nessuno|Petra Magoni, Ferruccio Spinetti|2004|+|C'è ancora domani
Il mio amore un dì verrà|Rossana Casale|1938||Biancaneve e i sette nani
Jungle Boogie|Kool & The Gang|1973|+|Pulp Fiction
Sweet Transvestite|Tim Curry|1975||The Rocky Horror Picture Show
Love Theme from "The Godfather"|Nino Rota|1972||Il padrino
Speed Drive|Charli xcx|2023||Barbie
Perfetti sconosciuti|Fiorella Mannoia|2016||Perfetti sconosciuti
Romeo's Swing|Cast di Gli Aristogatti|1971|+|Gli Aristogatti
Bloody Mary|Lady Gaga|2011||Mercoledì
It's So Easy|Linda Ronstadt|1977||I segreti di Brokeback Mountain
Low|Flo Rida, T-Pain|2007|+|Step Up 2
Wake Up|Rage Against the Machine|1992|+|Matrix
New York, New York|Liza Minnelli|1977||New York, New York
Non si nomina Bruno|Renata Fusco, Fabrizio Vidale|2021|+|Encanto
All the Stars|Kendrick Lamar, SZA|2018|+|Black Panther
Runnin|Mike WiLL Made-It, A$AP Rocky, A$AP Ferg, Nicki Minaj|2018|+|Creed II
Jai Ho|A. R. Rahman|2008||The Millionaire
We Are Sex Bob-Omb|Sex Bob-Omb|2010|+|Scott Pilgrim vs. the World
Moon River|Audrey Hepburn|1961||Colazione da Tiffany
The Best of Both Worlds|Hannah Montana|2006||Hannah Montana
Trinity|Annibale|1970||Lo chiamavano Trinità...
Somebody to Love|Queen|1976|+|Bohemian Rhapsody
May It Be|Enya|2001||Il Signore degli Anelli - La compagnia dell'anello
Everybody Needs Somebody to Love|The Blues Brothers|1980|+|The Blues Brothers
lovely|Billie Eilish, Khalid|2018|+|Tredici
You Never Can Tell|Chuck Berry|1964||Pulp Fiction
Vola e va'!|Cast di Le avventure di Peter Pan|1953|+|Le avventure di Peter Pan
Lilly|Antonello Venditti|1975||
Luglio|Riccardo Del Turco|1968||Sapore di mare
Across 110th Street|Bobby Womack|1972||Jackie Brown
Bang Bang (My Baby Shot Me Down)|Nancy Sinatra|1966||Kill Bill: Volume 1
Il mio nuovo sogno|Laura Chiatti, Massimiliano Alto|2010|+|Rapunzel - L'intreccio della torre
`;
