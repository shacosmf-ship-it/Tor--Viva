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
