// Playlist "HITSTER Italia - Music Bingo" e "HITSTER - Amazon Original (US)": titolo|artista|anno di uscita, "+" = gruppo o duo.
// I brani già presenti in un altro elenco non sono ripetuti.
const ANNI_BINGO = `
We Will Rock You|Queen|1977|+
The Way|Ariana Grande, Mac Miller|2013
Island in the Sun|Weezer|2001|+
Material Girl|Madonna|1984
Voglia di infinito|Selton|2016|+
In the Navy|Village People|1979|+
Everybody Wants to Rule the World|Tears For Fears|1985|+
Halo|Beyoncé|2008
Vamos a bailar (Esta vida nueva)|Paola & Chiara|2000|+
Svegliarsi la mattina|Zero Assoluto|2006|+
Say My Name|Destiny's Child|1999|+
Amore disperato|Achille Lauro|2024
È sempre bello|Coez|2019
Fiore mio|Andrea Laszlo De Simone|2017
Una musica può fare|Max Gazzè|1999
Tutto qui|Gazzelle|2024
Everybody (Backstreet's Back)|Backstreet Boys|1997|+
All the Small Things|blink-182|1999|+
Stolen Dance|Milky Chance|2013|+
Some Nights|fun.|2012|+
Convivendo|Biagio Antonacci|2004
Locked Out of Heaven|Bruno Mars|2012
Cosmic Girl|Jamiroquai|1996|+
Animals|Maroon 5|2014|+
Ordinary World|Duran Duran|1992|+
Uptown Girl|Billy Joel|1983
Pure Shores|All Saints|2000|+
Ciao amore ciao|Luigi Tenco|1967
Love Yourself|Justin Bieber|2015
Beautiful Life|Ace of Base|1995|+
Attention|Charlie Puth|2017
Talk Dirty|Jason Derulo, 2 Chainz|2013
When Love Takes Over|David Guetta, Kelly Rowland|2009
Without You|Mariah Carey|1993
Brividi|Mahmood, BLANCO|2022
This Must Be the Place (Naive Melody)|Talking Heads|1983|+
telepatía|Kali Uchis|2020
Buona sera (Signorina)|Fred Buscaglione|1958
Corazón espinado|Santana, Maná|1999
Something Just Like This|The Chainsmokers, Coldplay|2017
In bianco e nero|Carmen Consoli|2000
Ti ho voluto bene veramente|Marco Mengoni|2015
Andavo a cento all'ora|Gianni Morandi|1962
Margherita|Riccardo Cocciante|1976
She Bangs|Ricky Martin|2000
My Way|Frank Sinatra|1969
Give It Away|Red Hot Chili Peppers|1991|+
Sono solo canzonette|Edoardo Bennato|1980
Let's Get It Started|Black Eyed Peas|2004|+
L'emozione non ha voce|Adriano Celentano|1999
Hungry Heart|Bruce Springsteen|1980
Contro il mondo|Baustelle|2023|+
Happier|Marshmello, Bastille|2018
In the Air Tonight|Phil Collins|1981
Good as Hell|Lizzo|2016
les jeux sont faits|Giorgio Poi|2025
Money for Nothing|Dire Straits|1985|+
My Favourite Game|The Cardigans|1998|+
So What|P!nk|2008
Clint Eastwood|Gorillaz, Del The Funky Homosapien|2001
DtMF|Bad Bunny|2025
Pastello bianco|Pinguini Tattici Nucleari|2020|+
Sesso e samba|Tony Effe, Gaia|2024
Rebel Yell|Billy Idol|1983
Sing It Back|Moloko|1999|+
Smooth Operator|Sade|1984|+
Laura non c'è|Nek|1997
Non c'è|Laura Pausini|1993
Telephone|Lady Gaga, Beyoncé|2009
Unbelievable|EMF|1990|+
Rosso relativo|Tiziano Ferro|2001
La descrizione di un attimo|Tiromancino|2000|+
Killing in the Name|Rage Against the Machine|1992|+
Completamente|Thegiornalisti|2016|+
Waiting for Love|Avicii|2015
Wicked Game|Chris Isaak|1989
Ain't Your Mama|Jennifer Lopez|2016
Give Me Everything|Pitbull, AFROJACK, Ne-Yo, Nayer|2011
Walkin' on the Sun|Smash Mouth|1997|+
Gimme! Gimme! Gimme! (A Man After Midnight)|ABBA|1979|+
Infinito|Raf|2001
Stand by Me|John Lennon|1975
Nuvole rapide|Subsonica|2002|+
Toxic|Britney Spears|2003
My Sweet Lord|George Harrison|1970
Space Oddity|David Bowie|1969
Bam Bam|Camila Cabello, Ed Sheeran|2022
Feeling Good|Nina Simone|1965
Common People|Pulp|1995|+
La paranza|Daniele Silvestri|2007
Turbo|Cosmo|2018
Bohemian Like You|The Dandy Warhols|2000|+
29 settembre|Equipe 84|1967|+
We Found Love|Rihanna, Calvin Harris|2011
Sinceramente|Annalisa|2024
Big in Japan|Alphaville|1984|+
Ho visto un re|Enzo Jannacci|1968
Time After Time|Cyndi Lauper|1983
Welcome to the Jungle|Guns N' Roses|1987|+
Uomini soli|Pooh|1990|+
Con il nastro rosa|Lucio Battisti|1980
Beat It|Michael Jackson|1982
Reptilia|The Strokes|2003|+
Non è mica te|Eddie Brock|2025
Quattro amici|Gino Paoli|1991
It Must Be Love|Madness|1981|+
Die Young|Kesha|2012
Gli uomini non cambiano|Mia Martini|1992
La Perla|ROSALÍA, Yahritza Y Su Esencia|2025
I'm Still Standing|Elton John|1983
Walk Like an Egyptian|The Bangles|1986|+
Paper Planes|M.I.A.|2007
L'elefante e la farfalla|Michele Zarrillo|1996
Blank Space|Taylor Swift|2014
Back to Black|Amy Winehouse|2006
Tango|Tananai|2023
Rotolando verso sud|Negrita|2005|+
What's Up?|4 Non Blondes|1992|+
Don't Start Now|Dua Lipa|2019
Bandiera bianca|Franco Battiato|1981
Stay With Me|Sam Smith|2014
Candy|Robbie Williams|2012
Fuoco nel fuoco|Eros Ramazzotti|2000
Live and Let Die|Wings|1973|+
A me piace lei|Dente|2009
Right Here, Right Now|Fatboy Slim|1998
Tuca tuca|Raffaella Carrà|1971
Coccodrilli|Samuele Bersani|1997
Peacock|Katy Perry|2010
1973|James Blunt|2007
San Luca|Cesare Cremonini, Luca Carboni|2024
Parklife|Blur|1994|+
Personal Jesus|Depeche Mode|1989|+
Ricordati di me|Antonello Venditti|1988
Eye in the Sky|The Alan Parsons Project|1982|+
greedy|Tate McRae|2023
Heat Waves|Glass Animals|2020|+
A Khatmandu|Rino Gaetano|1974
Nothing Else Matters|Metallica|1991|+
Without Me|Eminem|2002
Depende|Jarabe De Palo|1998|+
Unstoppable|Sia|2016
Let's Go Surfing|The Drums|2009|+
Su di noi|Pupo|1980
What's Love Got to Do with It|Tina Turner|1984
abcdefu|GAYLE|2021
Per due che come noi|Brunori Sas|2019
Don't Cha|The Pussycat Dolls, Busta Rhymes|2005
Sei un mito|883|1993|+
Late Night Talking|Harry Styles|2022
APT.|ROSÉ, Bruno Mars|2024
Buoni o cattivi|Vasco Rossi|2004
Stronger (What Doesn't Kill You)|Kelly Clarkson|2011
Splendido splendente|Donatella Rettore|1979
Shivers|Ed Sheeran|2021
Mr. Tambourine Man|Bob Dylan|1965
Diamante|Zucchero|1989
Over My Shoulder|Mike + The Mechanics|1995|+
Tu corri!|Gemelli Diversi|2004|+
Feels|Calvin Harris, Pharrell Williams, Katy Perry, Big Sean|2017
True|Spandau Ballet|1983|+
Get Up (I Feel Like Being A) Sex Machine|James Brown|1970
Blame It on the Boogie|The Jacksons|1978|+
She's a Rainbow|The Rolling Stones|1967|+
Little Talks|Of Monsters and Men|2011|+
It's Gonna Be Me|*NSYNC|2000|+
Can't Get You Out of My Head|Kylie Minogue|2001
Porta Portese|Claudio Baglioni|1972
All Around the World|Lisa Stansfield|1989
Always on My Mind|Pet Shop Boys|1987|+
Ciao mamma|Jovanotti|1991
Ain't No Other Man|Christina Aguilera|2006
Message in a Bottle|The Police|1979|+
Higher Love|Whitney Houston|1990
Dear Future Husband|Meghan Trainor|2015
Breathless|The Corrs|2000|+
Friday I'm in Love|The Cure|1992|+
Io non mi sento italiano|Giorgio Gaber|2003
Better in Time|Leona Lewis|2007
Learn to Fly|Foo Fighters|1999|+
Back in Black|AC/DC|1980|+
Disperato erotico stomp|Lucio Dalla|1977
Careless Whisper|George Michael|1984
good 4 u|Olivia Rodrigo|2021
Il pescatore|Fabrizio De André|1970
Shake It Out|Florence + The Machine|2011|+
I'll Be There for You|Bon Jovi|1988|+
Good Feeling|Flo Rida|2011
Si Antes Te Hubiera Conocido|KAROL G|2024
Only Time|Enya|2000
Cosa hai messo nel caffè?|Riccardo Del Turco|1969
Amore senza fine|Pino Daniele|1998
Rome Wasn't Built in a Day|Morcheeba|2000|+
Just a Girl|No Doubt|1995|+
Alright|Supergrass|1995|+
Easy on Me|Adele|2021
No More "I Love You's"|Annie Lennox|1995
Don't Look Back in Anger|Oasis|1995|+
Parlami d'amore|Giorgia|1999
Maria|Blondie|1999|+
Together Again|Janet Jackson|1997
Cry Me a River|Justin Timberlake|2002
Scelte stupide|Fedez, CLARA|2025
Hall of Fame|The Script, will.i.am|2012
In the Shadows|The Rasmus|2003|+
Ti sento|Matia Bazar|1985|+
Rise & Fall|Craig David, Sting|2002
That's Not My Name|The Ting Tings|2007|+
Un nuovo bacio|Gigi D'Alessio, Anna Tatangelo|2002
Buonanotte fiorellino|Francesco De Gregori|1975
Treat You Better|Shawn Mendes|2016
How to Save a Life|The Fray|2005|+
Beggin'|Måneskin|2017|+
Boombastic|Shaggy|1995
Fuck You|Lily Allen|2009
La voglia, la pazzia|Ornella Vanoni, Toquinho, Vinícius de Moraes|1976
Beautiful Monster|Ne-Yo|2010
Let You Love Me|Rita Ora|2018
Baby Jane|Rod Stewart|1983
Maria Maria|Articolo 31|1994|+
Kids|MGMT|2007|+
Tutti vogliono viaggiare in prima|Ligabue|2002
Rasputin|Boney M.|1978|+
My Immortal|Evanescence|2003|+
Mi sei scoppiato dentro il cuore|Mina|1966
`;
const ANNI_US = `
Another Day in Paradise|Phil Collins|1989
Bad, Bad Leroy Brown|Jim Croce|1973
Surf City|Jan & Dean|1963|+
Right Here Waiting|Richard Marx|1989
No Role Modelz|J. Cole|2014
My Blue Heaven|Gene Austin|1927
Replay|Iyaz|2009
Scars to Your Beautiful|Alessia Cara|2016
Mr. Brightside|The Killers|2003|+
Black Hole Sun|Soundgarden|1994|+
I Gotta Feeling|Black Eyed Peas|2009|+
Girl You Know It's True|Milli Vanilli|1988|+
Monday, Monday|The Mamas & The Papas|1966|+
More Than a Feeling|Boston|1976|+
Africa|TOTO|1982|+
WHATS POPPIN|Jack Harlow|2020
Tequila|The Champs|1958|+
Glamorous|Fergie, Ludacris|2006
Hate It or Love It|The Game, 50 Cent|2005
Baby|Justin Bieber, Ludacris|2010
Baby Don't Get Hooked on Me|Mac Davis|1972
You Spin Me Round (Like a Record)|Dead Or Alive|1984|+
Beautiful Girls|Sean Kingston|2007
How's It Going to Be|Third Eye Blind|1997|+
Hey, Good Lookin'|Hank Williams|1951
Dilemma|Nelly, Kelly Rowland|2002
Soak Up the Sun|Sheryl Crow|2002
I Walk the Line|Johnny Cash|1956
Return of the Mack|Mark Morrison|1996
Another Brick in the Wall, Pt. 2|Pink Floyd|1979|+
Bye Bye Love|The Everly Brothers|1957|+
Hey Mickey|Toni Basil|1981
American Girl|Tom Petty and the Heartbreakers|1976|+
You Should Probably Leave|Chris Stapleton|2020
Piano Man|Billy Joel|1973
Glory Days|Bruce Springsteen|1984
Need You Tonight|INXS|1987|+
The Twist|Chubby Checker|1960
Mountain Music|Alabama|1982|+
Maneater|Daryl Hall & John Oates|1982|+
Little Red Corvette|Prince|1982
I Will Always Love You|Whitney Houston|1992
Candy Shop|50 Cent, Olivia|2005
Man in the Box|Alice In Chains|1990|+
Strangers in the Night|Frank Sinatra|1966
Iris|The Goo Goo Dolls|1998|+
The Wanderer|Dion|1961
Ring of Fire|Johnny Cash|1963
Blurred Lines|Robin Thicke, T.I., Pharrell Williams|2013
Anyone|Justin Bieber|2021
The Middle|Jimmy Eat World|2001|+
HUMBLE.|Kendrick Lamar|2017
Rhinestone Cowboy|Glen Campbell|1975
Sweet Caroline|Neil Diamond|1969
Cool Change|Little River Band|1979|+
Blister in the Sun|Violent Femmes|1983|+
Blue Bayou|Linda Ronstadt|1977
Rich Girl|Daryl Hall & John Oates|1976|+
Get Back|The Beatles|1969|+
Baker Street|Gerry Rafferty|1978
Mr. Jones|Counting Crows|1993|+
no tears left to cry|Ariana Grande|2018
I Want You to Want Me|Cheap Trick|1977|+
Mona Lisa|Nat King Cole|1950
Purple Rain|Prince|1984
You Shook Me All Night Long|AC/DC|1980|+
Flowers|Miley Cyrus|2023
Smoke Gets in Your Eyes|The Platters|1958|+
Jumpin', Jumpin'|Destiny's Child|1999|+
Follow You Down|Gin Blossoms|1996|+
Shake It Off|Taylor Swift|2014
Stairway to Heaven|Led Zeppelin|1971|+
Say So|Doja Cat|2019
I Can't Help Myself (Sugar Pie, Honey Bunch)|Four Tops|1965|+
Belfast Child|Simple Minds|1989|+
The Hustle|Van McCoy|1975
Everywhere|Fleetwood Mac|1987|+
Wheel of Fortune|Kay Starr|1952
The Whole of the Moon|The Waterboys|1985|+
Bye Bye Bye|*NSYNC|2000|+
Silly Love Songs|Wings|1976|+
Hypnotize|The Notorious B.I.G.|1997
Groove Is in the Heart|Deee-Lite|1990|+
Maneater|Nelly Furtado|2006
Because of You|Kelly Clarkson|2005
Somewhere on a Beach|Dierks Bentley|2016
Pinball Wizard|The Who|1969|+
I Like the Sound of That|Rascal Flatts|2014|+
Dirt Road Anthem|Jason Aldean|2010
Crank That (Soulja Boy)|Soulja Boy|2007
Superheroes|The Script|2014|+
You Get What You Give|New Radicals|1998|+
Timber|Pitbull, Kesha|2013
Rumor|Lee Brice|2017
Summer|Calvin Harris|2014
Survivor|Destiny's Child|2001|+
I Like to Move It|Reel 2 Real, The Mad Stuntman, Erick Morillo|1993
Jump|Van Halen|1983|+
Mr. Tambourine Man|The Byrds|1965|+
Girl All the Bad Guys Want|Bowling For Soup|2002|+
Black Beatles|Rae Sremmurd, Gucci Mane|2016
I Got You Babe|Sonny & Cher|1965|+
Wait so Long|Trampled by Turtles|2010|+
The Joker|Steve Miller Band|1973|+
Twist and Shout|The Isley Brothers|1962|+
Step by Step|New Kids On The Block|1990|+
Lola|The Kinks|1970|+
Since U Been Gone|Kelly Clarkson|2004
Bad Habit|Steve Lacy|2022
As It Was|Harry Styles|2022
Something in the Orange|Zach Bryan|2022
It's Tricky|Run–D.M.C.|1986|+
One Week|Barenaked Ladies|1998|+
Pour Some Sugar on Me|Def Leppard|1987|+
Call Me|Blondie|1980|+
Put Your Records On|Corinne Bailey Rae|2006
The Box|Roddy Ricch|2019
White Iverson|Post Malone|2015
Walk This Way|Aerosmith|1975|+
Love Train|The O'Jays|1972|+
Always on My Mind|Willie Nelson|1982
Escape (The Pina Colada Song)|Rupert Holmes|1979
Brandy (You're a Fine Girl)|Looking Glass|1972|+
Just a Friend|Biz Markie|1989
Let Her Cry|Hootie & The Blowfish|1994|+
I'd Do Anything for Love (But I Won't Do That)|Meat Loaf|1993
November Rain|Guns N' Roses|1991|+
Push It|Salt-N-Pepa|1987|+
Smile|Lily Allen|2006
Ballroom Blitz|Sweet|1973|+
Take a Chance on Me|ABBA|1977|+
STAY|The Kid LAROI, Justin Bieber|2021
Radar Love|Golden Earring|1973|+
What I Like About You|The Romantics|1979|+
Don't Stop Believin'|Journey|1981|+
If You Leave Me Now|Chicago|1976|+
No One|Alicia Keys|2007
Umbrella|Rihanna, JAŸ-Z|2007
SexyBack|Justin Timberlake, Timbaland|2006
Jolene|Dolly Parton|1973
Savage|Megan Thee Stallion|2020
What's Your Fantasy|Ludacris|2000
Y.M.C.A.|Village People|1978|+
With or Without You|U2|1987|+
Achy Breaky Heart|Billy Ray Cyrus|1992
Somethin' 'Bout a Truck|Kip Moore|2011
MMMBop|Hanson|1997|+
Waterfalls|TLC|1995|+
Ain't No Sunshine|Buddy Guy, Tracy Chapman|2005
She Likes It|Russell Dickerson, Jake Scott|2022
Basket Case|Green Day|1994|+
Wannabe|Spice Girls|1996|+
Body Like a Back Road|Sam Hunt|2017
A Thousand Miles|Vanessa Carlton|2002
Whatever You Like|T.I.|2008
Hey Ya!|Outkast|2003|+
H.O.L.Y.|Florida Georgia Line|2016|+
Afternoon Delight|Starland Vocal Band|1976|+
Crazy|Seal|1990
Work It|Missy Elliott|2002
Orinoco Flow|Enya|1988
I Shot the Sheriff|Eric Clapton|1974
Joy to the World|Three Dog Night|1970|+
Baby Got Back|Sir Mix-A-Lot|1992
Don't Speak|No Doubt|1996|+
Springsteen|Eric Church|2011
Ain't That a Shame|Fats Domino|1955
Runaway Train|Soul Asylum|1992|+
Closer|The Chainsmokers, Halsey|2016
I Like You (A Happier Song)|Post Malone, Doja Cat|2022
1, 2 Step|Ciara, Missy Elliott|2004
Paradise by the Dashboard Light|Meat Loaf|1978
Crazy|Gnarls Barkley|2006|+
Losing My Religion|R.E.M.|1991|+
No Diggity|Blackstreet, Dr. Dre, Queen Pen|1996
December, 1963 (Oh What a Night!)|The Four Seasons|1975|+
Take Me Home, Country Roads|John Denver|1971
Give a Little Bit|Supertramp|1977|+
Me and Bobby McGee|Janis Joplin|1971
Burning Heart|Survivor|1985|+
Bridge Over Troubled Water|Simon & Garfunkel|1970|+
Take on Me|a-ha|1984|+
INDUSTRY BABY|Lil Nas X, Jack Harlow|2021
I Will Wait|Mumford & Sons|2012|+
Hit the Road Jack|Ray Charles|1961
Whiskey Glasses|Morgan Wallen|2018
Hollaback Girl|Gwen Stefani|2004
`;
