// Dados do app Torá Viva. Textos escritos para o app; citações em tradução livre.
var DATA = {};

// Parashiot: [significado, resumo, leitura sugerida da Brit Chadashá]
DATA.PAR = {
"Bereshit":["No princípio","A criação, o Éden, a queda, Caim e Abel e as gerações até Noé.","João 1:1-18"],
"Noach":["Noé","O dilúvio, a arca, a aliança do arco-íris e a torre de Babel.","Mateus 24:36-44"],
"Lech-Lecha":["Vai-te","O chamado de Abrão, a aliança entre as partes, o nascimento de Ismael e a circuncisão.","Romanos 4:1-25"],
"Vayera":["E apareceu","Os visitantes em Manre, Sodoma, o nascimento de Isaque e a Akedá, a amarração de Isaque.","Hebreus 11:8-19"],
"Chayei Sara":["Vida de Sara","A morte de Sara, a caverna de Macpela e Rebeca escolhida para Isaque.","Mateus 1:1-17"],
"Toldot":["Gerações","Esaú e Jacó, a primogenitura vendida e a bênção de Isaque.","Romanos 9:6-16"],
"Vayetzei":["E saiu","A escada de Jacó, Labão, Lia e Raquel e o nascimento das tribos.","João 1:43-51"],
"Vayishlach":["E enviou","Jacó luta com o anjo e recebe o nome Israel, reencontra Esaú; a morte de Raquel.","Mateus 26:36-46"],
"Vayeshev":["E habitou","José e seus sonhos, vendido ao Egito; Judá e Tamar; José na prisão.","Atos 7:9-16"],
"Miketz":["Ao fim de","Os sonhos do faraó, José governador do Egito e os irmãos que vêm buscar alimento.","Filipenses 2:5-11"],
"Vayigash":["E aproximou-se","Judá intercede, José se revela aos irmãos e Jacó desce ao Egito.","Lucas 24:30-48"],
"Vayechi":["E viveu","Jacó abençoa Efraim, Manassés e as doze tribos; a morte de Jacó e de José.","Hebreus 11:21-22"],
"Shemot":["Nomes","A escravidão, o nascimento de Moisés e a sarça ardente.","Atos 7:17-35"],
"Vaera":["E apareci","As promessas de redenção e as primeiras sete pragas.","Romanos 9:14-21"],
"Bo":["Vem","As últimas pragas, a primeira Pessach e a saída do Egito.","1 Coríntios 5:6-8"],
"Beshalach":["Quando deixou ir","A travessia do mar, o Cântico do Mar, o maná e Amaleque.","João 6:25-35"],
"Yitro":["Jetro","O conselho de Jetro, o monte Sinai e os Dez Mandamentos.","Atos 2:1-21"],
"Mishpatim":["Juízos","Leis civis, justiça com o pobre e o estrangeiro e a aliança selada com sangue.","Mateus 5:38-42"],
"Terumah":["Oferta","As instruções do Mishkan: a arca, a mesa e a menorá.","Hebreus 8:1-6"],
"Tetzaveh":["Ordenarás","O azeite da menorá, as vestes sacerdotais e a consagração dos sacerdotes.","Hebreus 4:14-16"],
"Ki Tisa":["Quando contares","O meio shekel, o bezerro de ouro, a glória do Eterno e as novas tábuas.","2 Coríntios 3:7-18"],
"Vayakhel":["E reuniu","O Shabat, as ofertas generosas do povo e a construção do Mishkan.","2 Coríntios 9:6-11"],
"Pekudei":["Contas","A prestação de contas do Mishkan e a glória que enche a Tenda.","Apocalipse 21:1-7"],
"Vayikra":["E chamou","As ofertas: olá, minchá, shelamim, pecado e culpa.","Hebreus 10:1-14"],
"Tzav":["Ordena","As leis dos sacerdotes e a consagração de Arão e seus filhos.","Hebreus 13:10-16"],
"Shmini":["Oitavo","O início do serviço no Mishkan, Nadabe e Abiú e as leis de alimentação.","1 Pedro 1:13-16"],
"Tazria":["Concebeu","A pureza após o parto e as leis da tzaraat.","Lucas 2:22-24"],
"Metzora":["Leproso","A purificação do metzorá e outras impurezas.","Mateus 8:1-4"],
"Achrei Mot":["Depois da morte","Yom Kipur, o bode para Azazel e a santidade do sangue.","Hebreus 9:6-14"],
"Kedoshim":["Santos","Sede santos; ama o teu próximo como a ti mesmo.","Mateus 22:34-40"],
"Emor":["Fala","A santidade dos sacerdotes e as festas do Eterno, os Moedim.","1 Coríntios 15:20-23"],
"Behar":["No monte","O ano sabático, o jubileu e a redenção da terra.","Lucas 4:16-21"],
"Bechukotai":["Nos meus estatutos","Bênçãos da obediência, advertências e votos.","João 14:15-21"],
"Bamidbar":["No deserto","O censo, o acampamento ao redor do Mishkan e os levitas.","1 Coríntios 12:12-27"],
"Nasso":["Levanta","O nazireu, a Bênção Sacerdotal e as ofertas dos príncipes.","Atos 21:17-26"],
"Beha'alotcha":["Quando acenderes","A menorá, a nuvem que guia, os setenta anciãos e Miriã.","Lucas 10:1-12"],
"Sh'lach":["Envia","Os doze espias, a falta de fé do povo e os tsitsit.","Hebreus 3:7-19"],
"Korach":["Corá","A rebelião de Corá e a vara de Arão que floresce.","Judas 1:8-13"],
"Chukat":["Estatuto","A novilha vermelha, a água da rocha e a serpente de bronze.","João 3:10-21"],
"Balak":["Balaque","Balaão, a jumenta que fala e as bênçãos sobre Israel; a estrela de Jacó.","Apocalipse 2:12-17"],
"Pinchas":["Fineias","O zelo de Fineias, as filhas de Zelofeade, Josué e as ofertas das festas.","João 2:13-22"],
"Matot":["Tribos","Os votos, a guerra contra Midiã e as tribos a leste do Jordão.","Mateus 5:33-37"],
"Masei":["Jornadas","As 42 etapas no deserto, as fronteiras da terra e as cidades de refúgio.","Hebreus 11:13-16"],
"Devarim":["Palavras","Moisés relembra a jornada desde o Horebe.","Hebreus 4:1-11"],
"Vaetchanan":["E supliquei","O Shemá Israel e a repetição dos Dez Mandamentos.","Marcos 12:28-34"],
"Eikev":["Por causa de","Nem só de pão vive o homem; o bezerro relembrado; amar e temer o Eterno.","Mateus 4:1-11"],
"Re'eh":["Vê","Bênção e maldição, o lugar escolhido, os falsos profetas e as festas.","1 João 4:1-6"],
"Shoftim":["Juízes","Justiça, o rei e o profeta como Moisés que o Eterno levantaria.","Atos 3:17-26"],
"Ki Teitzei":["Quando saíres","Mandamentos da vida diária: compaixão, honestidade e cuidado com o próximo.","1 Coríntios 9:7-12"],
"Ki Tavo":["Quando entrares","As primícias e as bênçãos e maldições nos montes Ebal e Gerizim.","Gálatas 3:10-14"],
"Nitzavim":["Estais","A aliança renovada, a teshuvá e a escolha da vida.","Romanos 10:1-13"],
"Vayeilech":["E foi","Josué como sucessor e a Torá lida diante do povo a cada sete anos.","Hebreus 13:5-8"],
"Ha'azinu":["Escutai","O Cântico de Moisés.","Apocalipse 15:2-4"],
"Vezot Haberakhah":["Esta é a bênção","Moisés abençoa as tribos e morre no monte Nebo.","Mateus 17:1-9"]
};

// Livros: [nome pt, abreviação bibliaonline, nome Sefaria, nome hebraico, capítulos]
DATA.BOOKS = [
["Torá",[["Gênesis","gn","Genesis","Bereshit",50],["Êxodo","ex","Exodus","Shemot",40],["Levítico","lv","Leviticus","Vayikra",27],["Números","nm","Numbers","Bamidbar",36],["Deuteronômio","dt","Deuteronomy","Devarim",34]]],
["Neviim — Profetas",[["Josué","js","Joshua","Yehoshua",24],["Juízes","jz","Judges","Shoftim",21],["1 Samuel","1sm","I Samuel","Shmuel Alef",31],["2 Samuel","2sm","II Samuel","Shmuel Bet",24],["1 Reis","1rs","I Kings","Melachim Alef",22],["2 Reis","2rs","II Kings","Melachim Bet",25],["Isaías","is","Isaiah","Yeshayahu",66],["Jeremias","jr","Jeremiah","Yirmeyahu",52],["Ezequiel","ez","Ezekiel","Yechezkel",48],["Oseias","os","Hosea","Hoshea",14],["Joel","jl","Joel","Yoel",3],["Amós","am","Amos","Amos",9],["Obadias","ob","Obadiah","Ovadia",1],["Jonas","jn","Jonah","Yona",4],["Miqueias","mq","Micah","Micha",7],["Naum","na","Nahum","Nachum",3],["Habacuque","hc","Habakkuk","Chavakuk",3],["Sofonias","sf","Zephaniah","Tzefania",3],["Ageu","ag","Haggai","Chagai",2],["Zacarias","zc","Zechariah","Zecharia",14],["Malaquias","ml","Malachi","Malachi",4]]],
["Ketuvim — Escritos",[["Salmos","sl","Psalms","Tehilim",150],["Provérbios","pv","Proverbs","Mishlei",31],["Jó","j%C3%B3","Job","Iyov",42],["Cântico dos Cânticos","ct","Song of Songs","Shir HaShirim",8],["Rute","rt","Ruth","Rut",4],["Lamentações","lm","Lamentations","Eicha",5],["Eclesiastes","ec","Ecclesiastes","Kohelet",12],["Ester","et","Esther","Ester",10],["Daniel","dn","Daniel","Daniel",12],["Esdras","ed","Ezra","Ezra",10],["Neemias","ne","Nehemiah","Nechemia",13],["1 Crônicas","1cr","I Chronicles","Divrei HaYamim Alef",29],["2 Crônicas","2cr","II Chronicles","Divrei HaYamim Bet",36]]],
["Brit Chadashá — Nova Aliança",[["Mateus","mt","","Mattityahu",28],["Marcos","mc","","Markos",16],["Lucas","lc","","Lukas",24],["João","jo","","Yochanan",21],["Atos","at","","Ma'asei HaShlichim",28],["Romanos","rm","","",16],["1 Coríntios","1co","","",16],["2 Coríntios","2co","","",13],["Gálatas","gl","","",6],["Efésios","ef","","",6],["Filipenses","fp","","",4],["Colossenses","cl","","",4],["1 Tessalonicenses","1ts","","",5],["2 Tessalonicenses","2ts","","",3],["1 Timóteo","1tm","","",6],["2 Timóteo","2tm","","",4],["Tito","tt","","",3],["Filemom","fm","","",1],["Hebreus","hb","","Ivrim",13],["Tiago","tg","","Ya'akov",5],["1 Pedro","1pe","","Kefa Alef",5],["2 Pedro","2pe","","Kefa Bet",3],["1 João","1jo","","",5],["2 João","2jo","","",1],["3 João","3jo","","",1],["Judas","jd","","Yehuda",1],["Apocalipse","ap","","Hitgalut",22]]]
];

// Citações: [texto, fonte, grupo]
DATA.Q = [
["O mundo se sustenta sobre três coisas: a Torá, o serviço a Deus e os atos de bondade.","Pirkei Avot 1:2 — Shimon HaTzadik","Avot"],
["Arranja para ti um mestre, adquire um amigo e julga cada pessoa pelo lado favorável.","Pirkei Avot 1:6 — Yehoshua ben Perachiá","Avot"],
["Sê dos discípulos de Arão: ama a paz, busca a paz, ama as criaturas e aproxima-as da Torá.","Pirkei Avot 1:12 — Hillel","Avot"],
["Se eu não for por mim, quem será por mim? E se eu for só por mim, o que sou? E se não agora, quando?","Pirkei Avot 1:14 — Hillel","Avot"],
["Faz do teu estudo algo fixo, fala pouco e faz muito, e recebe cada pessoa com rosto alegre.","Pirkei Avot 1:15 — Shamai","Avot"],
["O principal não é o estudo, mas a prática.","Pirkei Avot 1:17 — Shimon ben Gamliel","Avot"],
["Não julgues o teu próximo até chegares ao lugar dele.","Pirkei Avot 2:4 — Hillel","Avot"],
["Onde não há homens, esforça-te para ser homem.","Pirkei Avot 2:5 — Hillel","Avot"],
["Não cabe a ti terminar a obra, mas também não és livre para desistir dela.","Pirkei Avot 2:16 — Rabi Tarfon","Avot"],
["Onde não há farinha, não há Torá; onde não há Torá, não há farinha.","Pirkei Avot 3:17 — Rabi Elazar ben Azariá","Avot"],
["Quem é sábio? Quem aprende com todos. Quem é forte? Quem domina seu impulso. Quem é rico? Quem se alegra com sua porção. Quem é honrado? Quem honra os outros.","Pirkei Avot 4:1 — Ben Zomá","Avot"],
["Um mandamento puxa outro mandamento, e uma transgressão puxa outra transgressão.","Pirkei Avot 4:2 — Ben Azai","Avot"],
["Não desprezes nenhuma pessoa, porque não há pessoa que não tenha a sua hora.","Pirkei Avot 4:3 — Ben Azai","Avot"],
["Vira-a e revira-a, porque tudo está nela.","Pirkei Avot 5:22 — Ben Bag Bag","Avot"],
["Conforme o esforço, assim é a recompensa.","Pirkei Avot 5:23 — Ben Hei Hei","Avot"],
["O que é odioso para ti, não faças ao teu próximo. Esta é toda a Torá; o resto é comentário. Vai e aprende.","Talmud, Shabat 31a — Hillel","Talmud"],
["Quem salva uma vida é como se salvasse um mundo inteiro.","Mishná Sanhedrin 4:5 / Talmud, Sanhedrin 37a","Talmud"],
["No lugar onde estão os que fizeram teshuvá, nem os justos completos conseguem estar.","Talmud, Berakhot 34b","Talmud"],
["Assim como meus pais plantaram para mim, eu planto para meus filhos.","Talmud, Taanit 23a — a história de Honi","Talmud"],
["O estudo é grande, porque leva à prática.","Talmud, Kidushin 40b","Talmud"],
["Quem envergonha o próximo em público é como se derramasse sangue.","Talmud, Bava Metzia 58b","Talmud"],
["Todo Israel é responsável uns pelos outros.","Talmud, Shevuot 39a","Talmud"],
["Um faz muito e outro faz pouco, desde que o coração esteja voltado para o Céu.","Talmud, Berakhot 17a","Talmud"],
["Assim como Ele veste os nus, visita os doentes e consola os enlutados, faz tu também.","Talmud, Sotá 14a","Talmud"],
["Receber hóspedes é maior do que receber a Presença Divina.","Talmud, Shabat 127a","Talmud"],
["O Shabat foi entregue a vós, e não vós ao Shabat.","Talmud, Yomá 85b","Talmud"],
["As palavras da Torá são como a água: descem do lugar alto e permanecem no lugar baixo.","Talmud, Taanit 7a","Talmud"],
["Os estudiosos da Torá aumentam a paz no mundo.","Talmud, Berakhot 64a","Talmud"],
["A tsedaká equivale a todos os outros mandamentos juntos.","Talmud, Bava Batra 9a","Talmud"],
["Estas e aquelas são palavras do Deus vivo.","Talmud, Eruvin 13b","Talmud"]
];

// Ditos dos sábios sobre sonhos
DATA.SAGES = [
["Um sonho que não é interpretado é como uma carta que não foi lida.","Berakhot 55a"],
["Assim como não há trigo sem palha, não há sonho sem coisas sem sentido.","Berakhot 55a"],
["Os sonhos seguem a boca: seguem a interpretação que se dá a eles.","Berakhot 55b"],
["A pessoa só vê em sonho os pensamentos do seu coração.","Berakhot 55b (cf. Daniel 2:29)"],
["O sonho é a sexagésima parte da profecia.","Berakhot 57b"],
["Examinai tudo, retende o que é bom.","1 Tessalonicenses 5:21"]
];

// Sefirot (para a leitura cabalística)
DATA.SEF = {Keter:"coroa, vontade divina",Chochmá:"sabedoria, o lampejo inicial",Biná:"entendimento",Chessed:"bondade, generosidade",Guevurá:"força, limite, juízo",Tiferet:"beleza, harmonia, verdade",Netzach:"vitória, perseverança",Hod:"esplendor, gratidão",Yessod:"fundamento, ligação",Malchut:"reino, a Shechiná, o mundo concreto"};

// Símbolos dos sonhos: [palavras-chave, título, fonte, sefirá, reflexão]
DATA.SYM = [
[["gato","gata","gatos","felino"],"Gato","Talmud, Berakhot 56b","Hod","O Talmud joga com a palavra: onde o gato se chama shunra, o sonho anuncia uma bela canção (shirá naá); onde se chama shinara, uma mudança ruim (shinui ra). O ensino é que o sentido depende da palavra que você dá ao sonho. Pergunte-se: o gato era manso ou ameaçador? Que mudança você sente chegando?"],
[["esgoto","bueiro","lama","lodo","sujeira","sujo","lixo","fezes","fossa","imundicie"],"Esgoto, lama, sujeira","Zacarias 3:3-5; Salmo 40:2","Malchut","Josué, o sumo sacerdote, aparece com vestes sujas, que são tiradas e trocadas por vestes limpas. O salmista diz que o Eterno o tirou do lodo e firmou seus pés na rocha. Na cabalá, a sujeira lembra as kelipot, cascas que prendem centelhas de luz; a tarefa é o tikun, separar o bom do ruim. Pode indicar algo que precisa ser limpo, confessado ou deixado para trás."],
[["cobra","serpente","cobras","serpentes","vibora"],"Serpente","Talmud, Berakhot 57a; Números 21:8-9; João 3:14","Guevurá","Para o Talmud, ver uma serpente em sonho sinaliza sustento garantido. Na Torá, a serpente engana no Éden, mas a serpente de bronze erguida por Moisés trouxe cura, imagem que Yeshua aplica a si mesmo. Reflita: há uma tentação rondando, ou uma cura que vem de olhar para o alto?"],
[["rio","rios","correnteza"],"Rio","Talmud, Berakhot 56b; Isaías 66:12","Chessed","Quem vê um rio em sonho deve esperar paz, como diz Isaías: estenderei sobre ela a paz como um rio. A água que corre é bondade que se espalha."],
[["agua","aguas","chuva","chovendo"],"Água e chuva","Isaías 55:1; Deuteronômio 11:14; Taanit 7a","Chessed","A Torá é comparada à água, que desce aos lugares baixos: aprende quem é humilde. A chuva no tempo certo é bênção. Água limpa costuma falar de renovação; água turva, de emoções a serem acalmadas."],
[["poco","pocos","fonte","nascente"],"Poço e fonte","Talmud, Berakhot 56b; Gênesis 26; João 4:14","Yessod","O Talmud liga o poço à paz e à Torá. Isaque reabriu os poços do pai. Yeshua fala da água que se torna fonte dentro de quem crê. Talvez seja hora de voltar a uma fonte antiga de fé."],
[["fogo","chama","incendio","queimando","fogueira"],"Fogo","Deuteronômio 4:24; Êxodo 3:2; Malaquias 3:2","Guevurá","A sarça ardia e não se consumia. O fogo é presença divina, zelo e purificação, como o fogo do ourives. Pergunte se o fogo do sonho iluminava ou destruía."],
[["luz","brilho","sol","lampada","vela","menora"],"Luz","Gênesis 1:3; Provérbios 20:27; João 8:12","Tiferet","A alma humana é a lâmpada do Eterno, diz Provérbios. A luz no sonho fala de clareza, verdade revelada e direção."],
[["escada","escadas","subindo"],"Escada","Gênesis 28:12; João 1:51","Yessod","A escada de Jacó liga céu e terra, com anjos subindo e descendo. Fala de ligação com Deus, de crescimento passo a passo e de promessa."],
[["passaro","passaros","ave","aves"],"Pássaro","Talmud, Berakhot 57a; Isaías 31:5","Netzach","Os sábios associam ver um pássaro em sonho à paz, lembrando que o Eterno protege Jerusalém como aves que voam."],
[["pomba","pombas","pombo"],"Pomba","Gênesis 8:11; Mateus 3:16","Tiferet","A pomba trouxe a folha de oliveira a Noé e desceu sobre Yeshua no batismo. É sinal de paz, de recomeço e do Espírito."],
[["leao","leoa","leoes"],"Leão","Gênesis 49:9; Apocalipse 5:5","Guevurá","Judá é chamado filhote de leão, e o Messias, o Leão da tribo de Judá. Fala de autoridade, coragem e realeza, ou de um medo que precisa ser enfrentado."],
[["cordeiro","ovelha","ovelhas","carneiro"],"Cordeiro e ovelha","Êxodo 12; Isaías 53:7; João 1:29","Chessed","O cordeiro de Pessach livrou Israel no Egito; Yochanan chama Yeshua de Cordeiro de Deus. Mansidão, entrega e redenção."],
[["peixe","peixes","pescar","pescando"],"Peixe","Gênesis 48:16; Talmud, Berakhot 20a; Mateus 4:19","Yessod","Jacó abençoa os netos para que se multipliquem como peixes, e o Talmud diz que o mau-olhado não domina os peixes, escondidos na água. Fala de multiplicação, proteção e do chamado a ser pescador de pessoas."],
[["cachorro","cao","caes","cachorros"],"Cachorro","Êxodo 11:7","Hod","Na saída do Egito, nenhum cão latiu contra Israel. O cão pode lembrar lealdade e vigilância; se ameaçador, um conflito ou uma acusação."],
[["jumento","burro","jumenta","asno"],"Jumento","Talmud, Berakhot 56b; Zacarias 9:9","Malchut","Os sábios dizem que quem vê um jumento em sonho pode esperar salvação, porque o rei vem humilde, montado num jumento, imagem cumprida na entrada de Yeshua em Jerusalém."],
[["elefante","elefantes"],"Elefante","Talmud, Berakhot 56b","Netzach","Pela semelhança entre pil (elefante) e pelaot (maravilhas), os sábios ligam o elefante a maravilhas que vão acontecer."],
[["trigo","pao","paes","farinha"],"Trigo e pão","Salmo 147:14; Deuteronômio 8:3; João 6:35","Malchut","O Eterno põe paz nas tuas fronteiras e te farta com o melhor trigo. Nem só de pão vive o homem; Yeshua se apresenta como o pão da vida. Sustento físico e espiritual."],
[["cevada"],"Cevada","Talmud, Berakhot 57a","Biná","Os sábios leem a cevada (seorim) como sinal de que as transgressões (avonot) se afastam."],
[["uva","uvas","videira","vinho","parreira"],"Uva e videira","Talmud, Berakhot 57a; João 15:5","Netzach","Uvas brancas em sonho são consideradas bom sinal. Yeshua diz: eu sou a videira, vós os ramos. Fala de frutos, alegria e permanecer ligado."],
[["figo","figos","figueira"],"Figo e figueira","Talmud, Berakhot 57a; Provérbios 27:18","Chochmá","Quem guarda a figueira come do seu fruto: o Talmud liga o figo à Torá que fica guardada na pessoa. Também lembra a figueira de Mateus 24, sinal dos tempos."],
[["roma","romas"],"Romã","Talmud, Berakhot 57a; Cântico 4:3","Chessed","A romã, cheia de sementes, é imagem de méritos e boas ações. A tradição diz que tem 613 sementes, como os mandamentos."],
[["oliveira","azeitona","azeitonas","azeite","oleo"],"Oliveira e azeite","Talmud, Berakhot 57a; Zacarias 4; Romanos 11:17","Chochmá","O azeite alimenta a luz da menorá; os sábios o ligam à luz da Torá. Paulo fala dos ramos enxertados na oliveira. Unção, luz e pertencer."],
[["arvore","arvores","floresta"],"Árvore","Provérbios 3:18; Salmo 1:3","Tiferet","A Torá é árvore da vida para quem a abraça, e o justo é como árvore plantada junto às águas. Na cabalá, as sefirot são desenhadas como uma árvore."],
[["casa","lar","apartamento","quarto"],"Casa","Salmo 127:1; João 14:2","Malchut","Se o Eterno não edificar a casa, em vão trabalham os que a edificam. A casa costuma falar da própria vida interior e da família."],
[["porta","portao","portas"],"Porta","Gênesis 4:7; João 10:9; Apocalipse 3:20","Yessod","O pecado espreita à porta, diz a Torá; Yeshua se apresenta como a porta e diz que bate e espera. Uma oportunidade, uma decisão ou uma passagem."],
[["montanha","monte","morro","montanhas"],"Monte","Isaías 2:2-3; Êxodo 19","Keter","O Sinai e o monte da casa do Eterno são lugares de encontro e revelação. Subir um monte fala de esforço espiritual e de ver mais longe."],
[["mar","oceano","onda","ondas","praia"],"Mar","Êxodo 14; Mateus 14:25-31","Biná","O mar se abriu diante de Israel; Yeshua andou sobre as águas e segurou Pedro. O mar agitado pode falar de medo; o mar aberto, de livramento."],
[["escuro","escuridao","trevas","noite","breu"],"Escuridão","Gênesis 1:2-3; Salmo 139:12; Isaías 9:2","Biná","A criação começa nas trevas antes da luz. Para o Eterno, as trevas não são escuras. Fase de incerteza que antecede uma revelação."],
[["morte","morto","morta","mortos","enterro","funeral","caixao","cemiterio"],"Morte","Eclesiastes 3:1-2; João 12:24","Malchut","Em sonhos, a morte raramente fala de morte literal. Costuma marcar o fim de um ciclo: o grão de trigo que morre para dar fruto."],
[["sangue","sangrando","ferida"],"Sangue","Levítico 17:11; Êxodo 12:13","Guevurá","A vida está no sangue, e o sangue nos umbrais protegeu Israel. Pode falar de aliança, de proteção ou de algo que feriu você."],
[["voar","voando","voava","asas"],"Voar","Isaías 40:31","Netzach","Os que esperam no Eterno sobem com asas como águias. Liberdade, superação e esperança renovada."],
[["cair","caindo","queda","caia"],"Cair","Provérbios 24:16; Salmo 37:24","Hod","O justo cai sete vezes e se levanta. Medo de perder o controle ou de falhar, junto com a promessa de ser sustentado."],
[["coroa","rei","rainha","trono"],"Coroa e rei","Apocalipse 2:10; Salmo 24:7","Keter","Keter, a coroa, é a sefirá mais alta. Autoridade, propósito e a coroa da vida prometida aos fiéis."],
[["anjo","anjos"],"Anjo","Gênesis 28:12; Hebreus 1:14","Tiferet","Anjos são mensageiros enviados para servir. Atenção à mensagem do sonho mais do que à figura."],
[["estrela","estrelas","ceu"],"Estrelas e céu","Gênesis 15:5; Números 24:17","Chochmá","Abrão foi chamado a contar as estrelas; Balaão viu a estrela que procede de Jacó. Promessa, descendência e direção."],
[["ouro","dinheiro","moeda","moedas","riqueza","joia","joias"],"Ouro e dinheiro","Ageu 2:8; Mateus 6:21","Malchut","Minha é a prata e meu é o ouro, diz o Eterno. Onde está o teu tesouro, aí está o teu coração. Prioridades e provisão."],
[["bebe","crianca","criancas","filho","filha","gravida","gravidez"],"Criança e bebê","Isaías 9:6; Salmo 127:3","Yessod","Uma criança costuma anunciar algo novo nascendo: um projeto, uma fase, uma promessa."],
[["casamento","noiva","noivo","casando"],"Casamento","Cântico dos Cânticos; Oseias 2:19; Apocalipse 19:7","Tiferet","Aliança, união e compromisso. A tradição lê o Cântico como o amor entre o Eterno e Israel; a Brit Chadashá fala das bodas do Cordeiro."],
[["rato","ratos","ratazana","barata","baratas","inseto","insetos"],"Ratos e pragas","Levítico 11:29; Êxodo 8","Guevurá","Animais impuros e pragas podem apontar para algo pequeno que está corroendo por dentro e precisa ser tratado."],
[["caminho","estrada","rua","viagem","viajando","carro","onibus"],"Caminho e viagem","Salmo 119:105; Jeremias 6:16","Netzach","Lâmpada para os meus pés é a tua palavra. Perguntai pelas veredas antigas e andai nelas. Direção, decisões e o rumo da vida."],
[["dente","dentes"],"Dentes","Leitura reflexiva","Hod","Não há um ensino clássico direto sobre dentes. Muitas vezes ligam-se à fala, à aparência ou ao medo de perder algo. Ore e observe o que no seu dia a dia despertou essa imagem."]
];

DATA.FEAST = {"Chanukah":"Chanucá — Festa da Dedicação (João 10:22)","Tu BiShvat":"Tu BiShvat — Ano Novo das Árvores","Purim":"Purim — o livramento de Ester","Pesach":"Pessach — Páscoa","Pesach Sheni":"Pessach Sheni — a segunda Páscoa","Lag BaOmer":"Lag BaOmer","Shavuot":"Shavuot — Pentecostes","Tish'a B'Av":"Tishá BeAv — luto pelo Templo","Tu B'Av":"Tu BeAv — festa do amor","Rosh Hashana":"Rosh Hashaná — Yom Teruá, Festa das Trombetas","Yom Kippur":"Yom Kipur — Dia da Expiação","Sukkot":"Sucot — Festa dos Tabernáculos","Shmini Atzeret":"Shemini Atzeret — oitavo dia de reunião","Simchat Torah":"Simchat Torá — alegria da Torá"};

DATA.GLOSS = [
["Torá","Os cinco livros de Moisés; em sentido amplo, todo o ensino de Deus."],
["Tanakh","A Bíblia hebraica: Torá, Neviim (Profetas) e Ketuvim (Escritos)."],
["Brit Chadashá","A Nova Aliança (Jeremias 31:31), nome hebraico do Novo Testamento."],
["Parashá","A porção da Torá lida a cada Shabat; o ciclo anual tem 54 porções."],
["Haftará","Leitura dos Profetas que acompanha a parashá."],
["Aliyá","Cada uma das sete partes em que a parashá é lida na sinagoga."],
["Talmud","Mishná (lei oral, c. 200 d.C.) mais Guemará (discussões dos sábios)."],
["Pirkei Avot","Ética dos Pais: tratado da Mishná com ditos sobre caráter e sabedoria."],
["Cabalá","Tradição mística judaica; descreve Deus agindo pelas dez sefirot."],
["Sefirot","As dez emanações da cabalá, de Keter (coroa) a Malchut (reino)."],
["Yeshua","Nome hebraico de Jesus; significa salvação."],
["Shabat","O sétimo dia, do pôr do sol de sexta ao de sábado."],
["Moedim","Os tempos marcados, as festas do Eterno de Levítico 23."],
["Teshuvá","Arrependimento; literalmente, retorno."],
["Tikun","Reparo; na cabalá, restaurar o que foi quebrado no mundo."]
];
