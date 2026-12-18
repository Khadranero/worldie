// Player sheet: name;aliases;nation;position;clubs;honours;fame(1-9)[!]
// honours: W World Cup, C European Cup/Champions League, B Ballon d'Or, E Euros, A Copa America.  "!" = cult-hero trap
const CLUBS={ARS:['Arsenal','en'],AVL:['Aston Villa','en'],CHE:['Chelsea','en'],EVE:['Everton','en'],LIV:['Liverpool','en'],MCI:['Manchester City','en'],MUN:['Manchester United','en'],NEW:['Newcastle United','en'],TOT:['Tottenham','en'],WHU:['West Ham','en'],LEI:['Leicester City','en'],SOU:['Southampton','en'],FUL:['Fulham','en'],CRY:['Crystal Palace','en'],BHA:['Brighton','en'],WOL:['Wolves','en'],LEE:['Leeds United','en'],NFO:['Nottingham Forest','en'],BOL:['Bolton','en'],PMT:['Portsmouth','en'],BLB:['Blackburn','en'],MID:['Middlesbrough','en'],SUN:['Sunderland','en'],STO:['Stoke City','en'],BOU:['Bournemouth','en'],BRE:['Brentford','en'],WAT:['Watford','en'],BUR:['Burnley','en'],WBA:['West Brom','en'],HUL:['Hull City','en'],SWA:['Swansea','en'],QPR:['QPR','en'],WIG:['Wigan','en'],BIR:['Birmingham City','en'],ENX:['an English club','en'],
RMA:['Real Madrid','es'],BAR:['Barcelona','es'],ATM:['Atlético Madrid','es'],SEV:['Sevilla','es'],VAL:['Valencia','es'],VIL:['Villarreal','es'],BET:['Real Betis','es'],RSO:['Real Sociedad','es'],ATH:['Athletic Club','es'],DEP:['Deportivo La Coruña','es'],ESX:['a Spanish club','es'],
JUV:['Juventus','it'],MIL:['AC Milan','it'],INT:['Inter Milan','it'],ROM:['Roma','it'],NAP:['Napoli','it'],LAZ:['Lazio','it'],FIO:['Fiorentina','it'],PRM:['Parma','it'],ITX:['an Italian club','it'],
BAY:['Bayern Munich','de'],BVB:['Borussia Dortmund','de'],LEV:['Bayer Leverkusen','de'],RBL:['RB Leipzig','de'],S04:['Schalke','de'],SVW:['Werder Bremen','de'],WOB:['Wolfsburg','de'],HSV:['Hamburg','de'],DEX:['a German club','de'],
PSG:['Paris Saint-Germain','fr'],OM:['Marseille','fr'],OL:['Lyon','fr'],MON:['Monaco','fr'],LIL:['Lille','fr'],FRX:['a French club','fr'],
AJA:['Ajax','nl'],PSV:['PSV','nl'],FEY:['Feyenoord','nl'],NLX:['a Dutch club','nl'],BEN:['Benfica','pt'],FCP:['Porto','pt'],SCP:['Sporting CP','pt'],PTX:['a Portuguese club','pt'],CEL:['Celtic','sc'],RAN:['Rangers','sc'],GAL:['Galatasaray','tr'],FEN:['Fenerbahçe','tr'],BES:['Beşiktaş','tr'],TRX:['a Turkish club','tr'],
MLS:['an MLS club','us'],KSA:['a Saudi club','sa'],CHN:['a Chinese club','cn'],BRA:['a Brazilian club','br'],ARG:['an Argentine club','ar'],NON:['',''],};
const NATS={ENG:'English',FRA:'French',ESP:'Spanish',GER:'German',ITA:'Italian',BRA:'Brazilian',ARG:'Argentine',POR:'Portuguese',NED:'Dutch',BEL:'Belgian',CRO:'Croatian',URU:'Uruguayan',COL:'Colombian',NGA:'Nigerian',CIV:'Ivorian',GHA:'Ghanaian',SEN:'Senegalese',CMR:'Cameroonian',EGY:'Egyptian',MAR:'Moroccan',ALG:'Algerian',SCO:'Scottish',WAL:'Welsh',IRL:'Irish',SRB:'Serbian',DEN:'Danish',SWE:'Swedish',NOR:'Norwegian',KOR:'South Korean',JPN:'Japanese',USA:'American',AUS:'Australian',TUR:'Turkish',POL:'Polish'};
const AFR='NGA CIV GHA SEN CMR EGY MAR ALG MLI TOG GAB LBR GUI ZAM RSA TUN ZIM KEN'.split(' '),ASI='KOR JPN IRN LBN KSA'.split(' '),SAM='BRA ARG URU COL CHL PAR ECU PER VEN BOL'.split(' '),NAM='USA MEX CRC JAM CAN TRI HON'.split(' ');
const RAW=`Lionel Messi;leo messi;ARG;F;BAR PSG MLS;WCBA;9
Cristiano Ronaldo;cr7,ronaldo;POR;F;SCP MUN RMA JUV KSA;CBE;9
Neymar;neymar jr,neymar junior;BRA;F;BRA BAR PSG KSA;C;9
Kylian Mbappe;mbappe;FRA;F;MON PSG RMA;W;9
Erling Haaland;haland;NOR;F;NON DEX BVB MCI;C;9
Pele;;BRA;F;BRA NON;W;9
Diego Maradona;;ARG;F;ARG BAR NAP SEV;W;9
Ronaldo Nazario;r9,ronaldo,brazilian ronaldo,el fenomeno;BRA;F;BRA PSV BAR INT RMA MIL;WBA;9
Ronaldinho;ronaldinho gaucho;BRA;F;BRA PSG BAR MIL;WCBA;9
Zinedine Zidane;zizou;FRA;M;FRX JUV RMA;WCBE;9
David Beckham;becks;ENG;M;MUN RMA MLS MIL PSG;C;9
Thierry Henry;;FRA;F;MON JUV ARS BAR MLS;WCE;9
Wayne Rooney;;ENG;F;EVE MUN MLS ENX;C;9
Mohamed Salah;mo salah;EGY;F;CHE FIO ROM LIV NON;C;9
Harry Kane;;ENG;F;TOT LEI ENX BAY;B;9
Luka Modric;;CRO;M;TOT RMA MIL;CB;8
Andres Iniesta;;ESP;M;BAR;WCE;8
Xavi Hernandez;xavi;ESP;M;BAR;WCE;8
Zlatan Ibrahimovic;zlatan,ibra;SWE;F;AJA JUV INT BAR MIL PSG MUN MLS;;9
Karim Benzema;;FRA;F;OL RMA KSA;CB;8
Robert Lewandowski;lewa,lewy;POL;F;BVB BAY BAR;C;8
Jude Bellingham;;ENG;M;BIR BVB RMA;C;8
Lamine Yamal;yamal;ESP;F;BAR;WE;8
Vinicius Junior;vini,vini jr,vinicius,vinicius jr;BRA;F;BRA RMA;C;8
Ousmane Dembele;;FRA;F;FRX BVB BAR PSG;WCB;7
Kevin De Bruyne;kdb,de bruyne;BEL;M;CHE SVW WOB MCI NAP;C;8
Sergio Aguero;kun aguero;ARG;F;ARG ATM MCI BAR;A;8
Luis Suarez;;URU;F;AJA LIV BAR ATM BRA MLS NLX;CA;8
Gareth Bale;;WAL;F;SOU TOT RMA MLS;C;8
Eden Hazard;;BEL;F;LIL CHE RMA;C;8
Antoine Griezmann;;FRA;F;RSO ATM BAR;W;8
Paul Pogba;;FRA;M;MUN JUV MON;W;8
N'Golo Kante;kante,ngolo kante;FRA;M;FRX LEI CHE KSA FEN;WC;8
Sergio Ramos;;ESP;D;SEV RMA PSG;WCE;8
Gerard Pique;;ESP;D;MUN BAR ESX;WCE;7
Virgil van Dijk;van dijk,vvd;NED;D;NLX CEL SOU LIV;C;8
Steven Gerrard;stevie g;ENG;M;LIV MLS;C;8
Frank Lampard;;ENG;M;WHU SWA CHE MCI MLS;C;8
John Terry;;ENG;D;CHE NFO AVL;C;7
Paul Scholes;;ENG;M;MUN;C;7
Ryan Giggs;;WAL;M;MUN;C;7
Rio Ferdinand;;ENG;D;WHU LEE MUN QPR BOU;C;7
Didier Drogba;;CIV;F;OM CHE GAL CHN MLS FRX;C;8
Samuel Eto'o;etoo,eto o,samuel etoo;CMR;F;RMA BAR INT CHE EVE ESX ITX TRX;C;7
Yaya Toure;;CIV;M;MON BAR MCI;C;7
Kolo Toure;;CIV;D;ARS MCI LIV CEL;;5
George Weah;weah;LBR;F;MON PSG MIL CHE MCI OM;B;6
Sadio Mane;;SEN;F;FRX SOU LIV BAY KSA;C;7
Kaka;ricardo kaka;BRA;M;BRA MIL RMA MLS;WCB;8
Andrea Pirlo;;ITA;M;INT MIL JUV MLS;WC;7
Gianluigi Buffon;gigi buffon;ITA;G;PRM JUV PSG;W;8
Francesco Totti;;ITA;F;ROM;W;7
Alessandro Del Piero;del piero;ITA;F;JUV NON;WC;7
Paolo Maldini;;ITA;D;MIL;C;7
Alessandro Nesta;;ITA;D;LAZ MIL MLS;WC;6
Fabio Cannavaro;;ITA;D;NAP PRM INT JUV RMA;WB;6
Filippo Inzaghi;pippo inzaghi;ITA;F;PRM JUV MIL ITX;WC;6
Gennaro Gattuso;rino gattuso;ITA;M;RAN MIL ITX;WC;6
Franco Baresi;;ITA;D;MIL;WC;6
Roberto Baggio;;ITA;F;FIO JUV MIL INT ITX;B;7
Christian Vieri;bobo vieri;ITA;F;JUV ATM LAZ INT MIL MON FIO;;5
Luca Toni;;ITA;F;FIO BAY ROM JUV ITX;W;5
Daniele De Rossi;de rossi;ITA;M;ROM ARG;W;5
Giorgio Chiellini;;ITA;D;FIO JUV MLS;E;6
Leonardo Bonucci;;ITA;D;JUV MIL DEX FEN INT;E;6
Marco Materazzi;;ITA;D;EVE INT ITX;WC;5
Mario Balotelli;super mario,balotelli;ITA;F;INT MCI MIL LIV OM FRX TRX;C;7!
Antonio Cassano;;ITA;F;ROM RMA MIL INT PRM ITX;;4
Gianluigi Donnarumma;;ITA;G;MIL PSG MCI;CE;7
Marco Verratti;;ITA;M;PSG ITX NON;E;5
Nicolo Barella;;ITA;M;INT ITX;E;5
Federico Chiesa;;ITA;F;FIO JUV LIV;E;5
Ciro Immobile;;ITA;F;BVB SEV LAZ JUV BES ITX;E;4
Jorginho;;ITA;M;NAP CHE ARS BRA ITX;CE;5
Gianfranco Zola;;ITA;F;NAP PRM CHE ITX;;5
Paolo Di Canio;di canio;ITA;F;LAZ JUV NAP MIL CEL WHU ENX;;4!
Fabrizio Ravanelli;;ITA;F;JUV MID OM LAZ ITX;C;3
Attilio Lombardo;;ITA;M;JUV CRY LAZ ITX;C;1
Salvatore Schillaci;toto schillaci;ITA;F;JUV INT ITX;;4
Dino Zoff;;ITA;G;JUV NAP ITX;WE;5
Paolo Rossi;;ITA;F;JUV MIL ITX;WCB;5
Gianni Rivera;;ITA;M;MIL ITX;CBE;3
Sebastian Giovinco;;ITA;F;JUV PRM MLS KSA ITX;;3
Fabio Grosso;;ITA;D;INT JUV OL ITX;W;3
Mauro Camoranesi;;ITA;M;JUV DEX ARG ITX;W;2
Simone Perrotta;;ITA;M;ROM JUV ITX;W;1
Iker Casillas;;ESP;G;RMA FCP;WCE;7
Raul Gonzalez;raul;ESP;F;RMA S04 NON;C;7
Fernando Torres;el nino;ESP;F;ATM LIV CHE MIL NON;WCE;7
David Villa;;ESP;F;VAL BAR ATM MLS ESX;WCE;6
Cesc Fabregas;fabregas,cesc;ESP;M;ARS BAR CHE MON ITX;WE;7
David Silva;;ESP;M;VAL MCI RSO ESX;WE;7
Xabi Alonso;;ESP;M;RSO LIV RMA BAY;WCE;6
Sergio Busquets;;ESP;M;BAR MLS;WCE;6
Carles Puyol;;ESP;D;BAR;WCE;6
Juan Mata;;ESP;M;VAL CHE MUN GAL;WCE;5
David de Gea;de gea;ESP;G;ATM MUN FIO;;7
Pepe Reina;;ESP;G;BAR VIL LIV NAP BAY MIL AVL LAZ;WE;4
Santi Cazorla;;ESP;M;VIL ARS ESX;E;5
Pedro Rodriguez;pedro;ESP;F;BAR CHE ROM LAZ;WCE;5
Diego Costa;;ESP;F;ATM CHE WOL BRA ESX;;6
Alvaro Morata;;ESP;F;RMA JUV CHE ATM MIL GAL;CE;6
Jesus Navas;;ESP;D;SEV MCI;WE;4
Fernando Llorente;;ESP;F;ATH JUV SEV SWA TOT NAP;WE;3
Joan Capdevila;;ESP;D;DEP VIL BEN ATM ESX;WE;1
Carlos Marchena;;ESP;D;SEV VAL VIL DEP BEN;WE;1
Raul Albiol;;ESP;D;VAL RMA NAP VIL;WE;2
Michu;;ESP;F;SWA NAP ESX;;4!
Roque Santa Cruz;;PAR;F;BAY BLB MCI BET ESX;C;3
Gaizka Mendieta;;ESP;M;VAL LAZ BAR MID;;3
Fernando Morientes;;ESP;F;RMA MON LIV VAL OM ESX;C;4
Luis Garcia;;ESP;F;ATM BAR LIV ESX;C;3
Rodri;rodrigo hernandez,rodri hernandez;ESP;M;VIL ATM MCI BAR;WCBE;7
Pedri;;ESP;M;BAR ESX;WE;7
Gavi;;ESP;M;BAR;W;6
Dani Olmo;;ESP;M;NON RBL BAR;WE;5
Nico Williams;;ESP;F;ATH;WE;6
Mikel Oyarzabal;;ESP;F;RSO;WE;4
Mikel Merino;;ESP;M;BVB NEW RSO ARS ESX;WE;4
Ferran Torres;;ESP;F;VAL MCI BAR PSG;W;5
Pau Cubarsi;;ESP;D;BAR;W;5
Fabian Ruiz;;ESP;M;BET NAP PSG;WCE;4
Unai Simon;;ESP;G;ATH;WE;4
Aymeric Laporte;;ESP;D;ATH MCI KSA;WCE;4
Pedro Porro;;ESP;D;TOT SCP ESX;W;4
Marc Cucurella;;ESP;D;BAR ESX BHA CHE;WE;5
David Raya;;ESP;G;BLB BRE ARS;WE;5
Joan Garcia;;ESP;G;BAR ESX;W;4
Alejandro Grimaldo;alex grimaldo;ESP;D;BEN LEV;WE;4
Martin Zubimendi;;ESP;M;RSO ARS;WE;5
Eric Garcia;;ESP;D;MCI BAR ESX;W;4
Marcos Llorente;;ESP;D;RMA ATM ESX;WC;3
Alex Baena;;ESP;M;VIL ATM ESX;WE;3
Yeremy Pino;yeremi pino;ESP;F;VIL CRY;W;3
Borja Iglesias;;ESP;F;BET LEV ESX;W;2
Marc Pubill;;ESP;D;ATM ESX;W;1
Victor Munoz;;ESP;F;RMA ESX;W;1
Dean Huijsen;;ESP;D;JUV ROM BOU RMA;;4
Fermin Lopez;;ESP;M;BAR;E;4
Dani Carvajal;;ESP;D;LEV RMA;CE;5
Isco;;ESP;M;VAL RMA SEV BET ESX;C;5
Marco Asensio;;ESP;M;RMA PSG AVL ESX;C;4
Thiago Alcantara;thiago;ESP;M;BAR BAY LIV;C;5
Hector Bellerin;;ESP;D;ARS WAT BET BAR SCP;;4
Adama Traore;;ESP;F;BAR AVL MID WOL FUL;;5!
Mikel Arteta;;ESP;M;PSG RAN RSO EVE ARS;;5
Emilio Butragueno;;ESP;F;RMA NON;;3
Zinedine Ferhat;;ALG;F;FRX;;1
Michel Platini;;FRA;M;FRX JUV;CBE;6
Eric Cantona;;FRA;F;OM LEE MUN FRX;;7
Patrick Vieira;;FRA;M;FRX MIL ARS JUV INT MCI;WE;6
Claude Makelele;;FRA;M;FRX OM RMA CHE PSG;C;6
Robert Pires;;FRA;M;FRX OM ARS VIL AVL;WE;5
Marcel Desailly;;FRA;D;FRX OM MIL CHE NON;WCE;4
Lilian Thuram;;FRA;D;MON PRM JUV BAR;WE;5
Laurent Blanc;;FRA;D;FRX NAP BAR OM INT MUN;WE;4
Fabien Barthez;;FRA;G;OM MON MUN FRX;WCE;5
Didier Deschamps;;FRA;M;FRX OM JUV CHE VAL;WCE;5
Emmanuel Petit;;FRA;M;MON ARS BAR CHE;WE;4
Youri Djorkaeff;;FRA;M;MON PSG INT BOL BLB MLS DEX FRX;WE;4
David Trezeguet;;FRA;F;MON JUV ARG ESX;WE;5
Nicolas Anelka;;FRA;F;PSG ARS RMA LIV MCI FEN BOL CHE JUV CHN WBA;CE;6
Franck Ribery;;FRA;F;FRX GAL OM BAY FIO ITX;C;6
Samir Nasri;;FRA;M;OM ARS MCI SEV WHU TRX;;5
Olivier Giroud;;FRA;F;FRX ARS CHE MIL MLS LIL;WC;7
Hugo Lloris;;FRA;G;FRX OL TOT MLS;W;6
Raphael Varane;;FRA;D;FRX RMA MUN ITX;WC;6
Samuel Umtiti;;FRA;D;OL BAR LIL ITX;W;4
Benjamin Pavard;;FRA;D;LIL DEX BAY INT OM;WC;4
Lucas Hernandez;;FRA;D;ATM BAY PSG;WC;4
Theo Hernandez;;FRA;D;RMA RSO MIL KSA ESX;C;5
Presnel Kimpembe;;FRA;D;PSG;W;3
Blaise Matuidi;;FRA;M;FRX PSG JUV MLS;W;4
Steven N'Zonzi;nzonzi,steven nzonzi;FRA;M;BLB STO SEV ROM GAL FRX;W;3
Adil Rami;;FRA;D;LIL VAL MIL SEV OM FEN FRX;W;2
Florian Thauvin;;FRA;F;OM NEW LIL FRX ITX NON;W;3
Nabil Fekir;;FRA;M;OL BET NON;W;3
Djibril Sidibe;;FRA;D;LIL MON EVE NON;W;2
Corentin Tolisso;;FRA;M;OL BAY;WC;3
Steve Mandanda;;FRA;G;OM CRY FRX;W;3
Alphonse Areola;;FRA;G;PSG VIL RMA FUL WHU FRX;W;2
Dimitri Payet;;FRA;M;FRX LIL OM WHU BRA;;5
Hatem Ben Arfa;ben arfa;FRA;F;OL OM NEW PSG LIL ESX FRX;;5!
Louis Saha;;FRA;F;FRX NEW FUL MUN EVE TOT SUN LAZ;C;4
Sylvain Wiltord;;FRA;F;FRX ARS OL OM;E;3
Mathieu Flamini;;FRA;M;OM ARS MIL CRY ESX;;3
Laurent Koscielny;;FRA;D;FRX ARS;;4
Bacary Sagna;;FRA;D;FRX ARS MCI ITX MLS;;4
Gael Clichy;;FRA;D;ARS MCI TRX;;4
Patrice Evra;;FRA;D;MON MUN JUV OM WHU FRX ITX;C;6
Mikael Silvestre;;FRA;D;FRX INT MUN ARS SVW MLS;C;3
William Gallas;;FRA;D;FRX OM CHE ARS TOT NON;;4
Moussa Sissoko;;FRA;M;FRX NEW TOT WAT;;4
Yohan Cabaye;;FRA;M;LIL NEW PSG CRY FRX;;3
Alexandre Lacazette;;FRA;F;OL ARS KSA;;5
William Saliba;;FRA;D;FRX OM ARS;;5
Aurelien Tchouameni;;FRA;M;FRX MON RMA;C;5
Eduardo Camavinga;;FRA;M;FRX RMA;C;5
Michael Olise;;FRA;F;CRY BAY ENX;;6
Desire Doue;;FRA;F;FRX PSG;C;5
Bradley Barcola;;FRA;F;OL PSG;C;4
Kingsley Coman;;FRA;F;PSG JUV BAY KSA;C;5
Jules Kounde;;FRA;D;FRX SEV BAR;;5
Ibrahima Konate;;FRA;D;FRX RBL LIV;;5
Dayot Upamecano;;FRA;D;NON RBL BAY;;4
Anthony Martial;;FRA;F;OL MON MUN SEV NON;;5
Jean-Pierre Papin;jpp,papin;FRA;F;OM MIL BAY NON FRX;CB;4
Just Fontaine;;FRA;F;FRX NON;;3
Raymond Kopa;;FRA;F;RMA FRX;CB;3
Allan Saint-Maximin;saint maximin,asm;FRA;F;NEW MON KSA FEN FRX DEX;;5!
Franz Beckenbauer;der kaiser;GER;D;BAY HSV NON;WCBE;7
Gerd Muller;gerd mueller,muller;GER;F;BAY NON;WCBE;6
Thomas Muller;thomas mueller,muller;GER;F;BAY MLS;WC;7
Lothar Matthaus;matthaeus;GER;M;BAY INT MLS DEX;WBE;5
Jurgen Klinsmann;;GER;F;DEX INT MON TOT BAY ITX;WE;6
Rudi Voller;voeller;GER;F;SVW ROM OM LEV DEX;WC;4
Andreas Brehme;;GER;D;BAY INT DEX ESX;W;3
Matthias Sammer;;GER;D;BVB INT DEX;CBE;3
Oliver Kahn;;GER;G;BAY DEX;CE;7
Michael Ballack;;GER;M;LEV BAY CHE DEX;;6
Miroslav Klose;;GER;F;SVW BAY LAZ DEX;W;6
Lukas Podolski;poldi;GER;F;DEX BAY ARS INT GAL NON;W;6
Bastian Schweinsteiger;basti schweinsteiger;GER;M;BAY MUN MLS;WC;6
Philipp Lahm;;GER;D;BAY DEX;WC;6
Manuel Neuer;;GER;G;S04 BAY;WC;7
Toni Kroos;;GER;M;BAY LEV RMA;WC;7
Mesut Ozil;oezil;GER;M;S04 SVW RMA ARS FEN TRX;W;7
Sami Khedira;;GER;M;DEX RMA JUV;WC;5
Mats Hummels;;GER;D;BAY BVB ROM;W;5
Jerome Boateng;;GER;D;HSV MCI BAY OL ITX;WC;5
Mario Gotze;goetze,gotze;GER;M;BVB BAY PSV DEX;W;6
Andre Schurrle;schuerrle;GER;F;DEX LEV CHE WOB BVB FUL NON;W;4
Benedikt Howedes;hoewedes;GER;D;S04 JUV NON;W;3
Per Mertesacker;bfg;GER;D;SVW ARS DEX;W;4
Shkodran Mustafi;;GER;D;VAL ARS S04 ITX ESX;W;4
Christoph Kramer;;GER;M;LEV DEX;W;2
Roman Weidenfeller;;GER;G;BVB DEX;W;3
Kevin Grosskreutz;;GER;M;BVB DEX;W;2
Erik Durm;;GER;D;BVB DEX HUL;W;1
Julian Draxler;;GER;M;S04 WOB PSG BEN NON;W;4
Marco Reus;;GER;F;DEX BVB MLS;;6
Ilkay Gundogan;guendogan;GER;M;DEX BVB MCI BAR GAL;C;6
Leroy Sane;;GER;F;S04 MCI BAY GAL;C;6
Joshua Kimmich;;GER;M;RBL BAY DEX;C;6
Leon Goretzka;;GER;M;S04 BAY DEX;C;5
Serge Gnabry;;GER;F;ARS WBA SVW BAY DEX;C;5
Antonio Rudiger;ruediger;GER;D;DEX ROM CHE RMA;C;6
Kai Havertz;;GER;F;LEV CHE ARS;C;6
Timo Werner;;GER;F;DEX RBL CHE TOT MLS;C;5
Florian Wirtz;;GER;M;LEV LIV;;6
Jamal Musiala;;GER;M;BAY;;6
Marc-Andre ter Stegen;ter stegen;GER;G;DEX BAR ESX;C;6
Jens Lehmann;;GER;G;S04 MIL BVB ARS DEX;;5
Thomas Hitzlsperger;;GER;M;AVL DEX LAZ WHU WOB EVE;;3
Torsten Frings;;GER;M;SVW BVB BAY MLS;;2
Bernd Schneider;;GER;M;LEV DEX;;1
Robert Huth;;GER;D;CHE MID STO LEI;;4
Mario Gomez;;GER;F;DEX BAY FIO BES WOB;C;4
Uwe Seeler;;GER;F;HSV NON;;3
Kevin Volland;;GER;F;DEX LEV MON FRX;;1
Romario;;BRA;F;BRA PSV BAR VAL NON;WA;6
Rivaldo;;BRA;F;BRA DEP BAR MIL NON;WCBA;6
Roberto Carlos;;BRA;D;BRA INT RMA FEN NON;WCA;7
Cafu;;BRA;D;BRA ROM MIL ESX;WCA;6
Dani Alves;daniel alves;BRA;D;BRA SEV BAR JUV PSG NON;CA;6
Marcelo;;BRA;D;BRA RMA NON;C;7
Thiago Silva;;BRA;D;BRA MIL PSG CHE FCP;CA;6
David Luiz;;BRA;D;BEN CHE PSG ARS BRA NON;C;6
Marquinhos;;BRA;D;BRA ROM PSG;CA;5
Casemiro;;BRA;M;BRA FCP RMA MUN;CA;6
Fernandinho;;BRA;M;BRA MCI NON;A;5
Gabriel Jesus;;BRA;F;BRA MCI ARS;A;6
Roberto Firmino;bobby firmino;BRA;F;BRA DEX LIV KSA;CA;6
Philippe Coutinho;;BRA;M;INT LIV BAR BAY AVL BRA ESX NON;CA;6
Oscar;;BRA;M;BRA CHE CHN;;5
Willian;;BRA;F;BRA CHE ARS FUL NON;A;5
Robinho;;BRA;F;BRA RMA MCI MIL CHN TRX;A;5
Adriano;adriano leite;BRA;F;BRA INT FIO PRM ROM;A;6
Gilberto Silva;;BRA;M;BRA ARS NON;WA;4
Edmilson;;BRA;D;BRA OL BAR VIL ESX;WC;2
Lucio;;BRA;D;BRA LEV BAY INT JUV;WC;4
Juninho Pernambucano;juninho;BRA;M;BRA OL NON MLS;;5
Juninho Paulista;juninho;BRA;M;BRA MID ATM CEL;W;3
Denilson;;BRA;M;BRA BET MLS FRX;W;3
Kleberson;;BRA;M;BRA MUN BES MLS;WA;2
Anderson;;BRA;M;BRA FCP MUN FIO;CA;4
Ederson;;BRA;G;BEN MCI FEN PTX;CA;6
Alisson Becker;alisson;BRA;G;BRA ROM LIV;CA;7
Dida;;BRA;G;BRA MIL;WCA;4
Julio Cesar;;BRA;G;BRA INT QPR MLS BEN;CA;4
Heurelho Gomes;;BRA;G;BRA PSV TOT WAT DEX;;3
Taffarel;claudio taffarel;BRA;G;BRA PRM GAL ITX;WA;3
Socrates;;BRA;M;BRA FIO;;5
Zico;;BRA;M;BRA ITX NON;;5
Garrincha;;BRA;F;BRA;W;5
Jairzinho;;BRA;F;BRA OM;W;4
Carlos Alberto;carlos alberto torres;BRA;D;BRA NON;W;4
Bebeto;;BRA;F;BRA DEP SEV;WA;4
Dunga;;BRA;M;BRA FIO DEX ITX NON;WA;3
Branco;;BRA;D;BRA FCP MID ITX;WA;2
Jardel;mario jardel;BRA;F;BRA FCP GAL SCP BOL;;2
Elano;;BRA;M;BRA MCI GAL NON;;3
Jo;;BRA;F;BRA MCI EVE GAL CHN NON;;3
Afonso Alves;;BRA;F;NLX MID NON;;2!
Hulk;;BRA;F;FCP CHN BRA NON;;5
Lucas Moura;;BRA;F;BRA PSG TOT;;5
Richarlison;;BRA;F;BRA WAT EVE TOT;A;5
Raphinha;;BRA;F;PTX SCP FRX LEE BAR;;7
Rodrygo;;BRA;F;BRA RMA;C;6
Endrick;;BRA;F;BRA RMA OL;C;5
Estevao;estevao willian;BRA;F;BRA CHE;;5
Antony;;BRA;F;BRA AJA MUN BET;;5
Fabinho;;BRA;M;MON LIV KSA ESX PTX;C;5
Bruno Guimaraes;;BRA;M;BRA OL NEW;;6
Gabriel Martinelli;;BRA;F;BRA ARS;;5
Gabriel Magalhaes;gabriel;BRA;D;LIL ARS BRA;;5
Matheus Cunha;;BRA;F;NON RBL DEX ATM WOL MUN;;5
Joao Pedro;;BRA;F;BRA WAT BHA CHE;;5
Igor Thiago;;BRA;F;BRA NON BRE;;3
Emerson Palmieri;;ITA;D;BRA ROM CHE OL WHU OM ITX;CE;2
Deco;;POR;M;FCP BAR CHE BRA PTX;C;5
Grafite;;BRA;F;BRA WOB FRX NON;;2!
Amauri;;ITA;F;JUV PRM FIO ITX NAP;;1
Gabriel Batistuta;batigol;ARG;F;ARG FIO ROM INT NON;A;6
Hernan Crespo;;ARG;F;ARG PRM LAZ INT CHE MIL ITX;;5
Javier Zanetti;;ARG;D;ARG INT;C;5
Juan Sebastian Veron;veron,seba veron;ARG;M;ARG PRM LAZ MUN CHE INT ITX;;5
Juan Roman Riquelme;riquelme;ARG;M;ARG BAR VIL;;6
Pablo Aimar;;ARG;M;ARG VAL BEN ESX;;4
Carlos Tevez;;ARG;F;ARG BRA WHU MUN MCI JUV CHN;C;7
Javier Mascherano;;ARG;M;ARG BRA WHU LIV BAR CHN;C;6
Gonzalo Higuain;;ARG;F;ARG RMA NAP JUV MIL CHE MLS;;6
Angel Di Maria;di maria;ARG;F;ARG BEN RMA MUN PSG JUV;WCA;7
Ezequiel Lavezzi;;ARG;F;ARG NAP PSG CHN;;4
Pablo Zabaleta;;ARG;D;ARG MCI WHU ESX;;4
Diego Simeone;;ARG;M;ARG SEV ATM INT LAZ ITX;A;5
Diego Milito;;ARG;F;ARG INT ESX ITX;C;4
Esteban Cambiasso;;ARG;M;ARG RMA INT LEI NON;C;4
Gabriel Heinze;;ARG;D;PSG MUN RMA OM ROM ARG ESX;;3
Nicolas Otamendi;;ARG;D;ARG FCP VAL MCI BEN;WA;5
Emiliano Martinez;emi martinez,dibu martinez,dibu;ARG;G;ARS AVL ENX ESX;WA;7
Cristian Romero;cuti romero;ARG;D;ARG TOT ITX;WA;5
Lisandro Martinez;;ARG;D;ARG AJA MUN;WA;5
Nahuel Molina;;ARG;D;ARG ITX ATM;WA;2
Marcos Acuna;;ARG;D;ARG SCP SEV;WA;2
Nicolas Tagliafico;;ARG;D;ARG AJA OL;WA;3
Rodrigo De Paul;de paul;ARG;M;ARG VAL ITX ATM MLS;WA;5
Enzo Fernandez;;ARG;M;ARG BEN CHE;WA;6
Alexis Mac Allister;macallister,mac allister;ARG;M;ARG BHA LIV;WA;6
Leandro Paredes;;ARG;M;ARG ROM PSG JUV ITX NON;WA;4
Giovani Lo Celso;;ARG;M;ARG PSG BET TOT VIL;A;3
Julian Alvarez;;ARG;F;ARG MCI ATM;WCA;6
Lautaro Martinez;;ARG;F;ARG INT;WA;6
Paulo Dybala;;ARG;F;ARG JUV ROM ITX;W;6
Papu Gomez;alejandro gomez,papu;ARG;M;ARG SEV ITX NON;WA;3
Exequiel Palacios;;ARG;M;ARG LEV;WA;2
Thiago Almada;;ARG;M;ARG MLS BRA OL ATM;W;3
Mauro Icardi;;ARG;F;INT PSG GAL ITX;;5
Mario Kempes;;ARG;F;ARG VAL NON ESX;W;5
Alfredo Di Stefano;di stefano;ARG;F;ARG RMA NON ESX;CB;6
Ossie Ardiles;osvaldo ardiles;ARG;M;ARG TOT PSG QPR BLB;W;4
Ricky Villa;ricardo villa;ARG;M;ARG TOT;W;2
Daniel Passarella;;ARG;D;ARG FIO INT;W;3
Claudio Caniggia;;ARG;F;ARG ROM BEN RAN ITX;A;4
Jonas Gutierrez;;ARG;M;ARG NEW ESX DEP;;3
Faustino Asprilla;tino asprilla;COL;F;PRM NEW BRA;;4!
Carlos Valderrama;;COL;M;FRX MLS NON ESX;;5
Rene Higuita;;COL;G;NON ESX;;4!
Radamel Falcao;falcao;COL;F;ARG FCP ATM MON MUN CHE GAL ESX;;6
James Rodriguez;james;COL;M;ARG FCP MON RMA BAY EVE BRA NON ESX MLS;C;7
Juan Cuadrado;;COL;M;FIO CHE JUV INT ITX;;4
Davinson Sanchez;;COL;D;AJA TOT GAL;;3
Yerry Mina;;COL;D;BRA BAR EVE FIO ITX;;3
Luis Diaz;;COL;F;FCP LIV BAY;;6
David Ospina;;COL;G;FRX ARS NAP KSA;;4
Jhon Duran;;COL;F;MLS AVL KSA FEN;;4
Daniel Munoz;;COL;D;NON CRY;;3
Ivan Cordoba;;COL;D;ARG INT;CA;2
Jackson Martinez;;COL;F;FCP ATM CHN NON;;2
Juan Pablo Angel;;COL;F;ARG AVL MLS;;3
Hugo Rodallega;;COL;F;WIG FUL TRX BRA NON;;2
Edinson Cavani;;URU;F;NAP PSG MUN VAL ARG ITX;A;6
Diego Forlan;;URU;F;ARG MUN VIL ATM INT BRA NON;A;6
Diego Godin;;URU;D;VIL ATM INT ITX BRA;A;5
Federico Valverde;;URU;M;RMA DEP;C;6
Darwin Nunez;;URU;F;BEN LIV KSA ESX;;6
Ronald Araujo;;URU;D;BAR;;5
Lucas Torreira;;URU;M;ARS ATM FIO GAL ITX;;3
Fernando Muslera;;URU;G;LAZ GAL ARG;A;3
Alvaro Recoba;;URU;F;INT ITX NON;;3
Enzo Francescoli;;URU;F;ARG OM ITX FRX;A;3
Gus Poyet;gustavo poyet;URU;M;CHE TOT ESX FRX;A;3
Jose Maria Gimenez;;URU;D;ATM;;3
Rodrigo Bentancur;;URU;M;ARG JUV TOT;;4
Manuel Ugarte;;URU;M;SCP PSG MUN PTX;;3
Sebastian Coates;;URU;D;LIV SUN SCP;A;2
Alexis Sanchez;;CHL;F;ARG BAR ARS MUN INT OM ITX SEV;A;6
Arturo Vidal;;CHL;M;LEV JUV BAY BAR INT BRA;A;6
Claudio Bravo;;CHL;G;RSO BAR MCI BET;A;4
Gary Medel;;CHL;D;ARG SEV INT BES ENX ITX BRA;A;2
Ivan Zamorano;;CHL;F;SEV RMA INT NON;;3
Marcelo Salas;;CHL;F;ARG LAZ JUV;;3
Antonio Valencia;;ECU;M;VIL WIG MUN;;4
Moises Caicedo;;ECU;M;BHA CHE NON;;6
Enner Valencia;;ECU;F;WHU EVE FEN BRA NON;;3
Pervis Estupinan;;ECU;D;BHA MIL VIL WAT ESX;;2
Piero Hincapie;;ECU;D;ARG LEV ARS;;3
Willian Pacho;;ECU;D;NON DEX PSG;C;3
Claudio Pizarro;;PER;F;SVW BAY CHE DEX;C;3
Nolberto Solano;nobby solano;PER;M;ARG NEW AVL WHU;;3
Paolo Guerrero;;PER;F;BAY HSV BRA;;2
Jefferson Farfan;;PER;F;PSV S04 NON;;2
Jose Luis Chilavert;chilavert;PAR;G;ARG ESX FRX;;4!
Miguel Almiron;;PAR;M;ARG MLS NEW;;4
Salomon Rondon;;VEN;F;WBA NEW EVE ARG ESX NON CHN;;3
Juan Arango;;VEN;M;ESX DEX NON;;1
Marco Etcheverry;el diablo etcheverry;BOL;M;MLS ESX NON;;1
Eusebio;;POR;F;BEN MLS PTX;CB;7
Luis Figo;;POR;F;SCP BAR RMA INT;CB;7
Rui Costa;;POR;M;BEN FIO MIL;C;5
Pepe;;POR;D;FCP RMA BES PTX;CE;6
Ricardo Carvalho;;POR;D;FCP CHE RMA MON CHN;CE;5
Nani;;POR;F;SCP MUN FEN VAL LAZ MLS;CE;5
Ricardo Quaresma;;POR;F;SCP BAR FCP INT CHE BES TRX;E;5
Joao Moutinho;;POR;M;SCP FCP MON WOL PTX;E;3
Bruno Fernandes;;POR;M;ITX SCP MUN;;8
Bernardo Silva;;POR;M;BEN MON MCI;C;7
Ruben Dias;;POR;D;BEN MCI;C;6
Joao Cancelo;;POR;D;BEN VAL INT JUV MCI BAY BAR KSA;;5
Joao Felix;;POR;F;BEN ATM CHE BAR MIL KSA;;6
Diogo Jota;;POR;F;PTX FCP WOL LIV;;6
Rafael Leao;;POR;F;SCP LIL MIL;;6
Nuno Mendes;;POR;D;SCP PSG;C;5
Vitinha;;POR;M;FCP WOL PSG;C;6
Joao Neves;;POR;M;BEN PSG;C;5
Ruben Neves;;POR;M;FCP WOL KSA;;4
Renato Sanches;;POR;M;BEN BAY SWA LIL PSG ROM NON;E;4
Goncalo Ramos;;POR;F;BEN PSG;C;4
Eder;;POR;F;SWA LIL PTX NON;E;4!
Rui Patricio;;POR;G;SCP WOL ROM ITX;E;4
Diogo Costa;;POR;G;FCP;;4
Paulo Futre;;POR;F;SCP FCP ATM BEN OM MIL WHU;C;3
Tiago Mendes;tiago;POR;M;BEN CHE OL JUV ATM PTX;;2
Helder Postiga;;POR;F;FCP TOT SCP LAZ ESX;;2
Bosingwa;jose bosingwa;POR;D;FCP CHE QPR TRX;C;3
Johan Cruyff;cruijff;NED;F;AJA BAR FEY ESX;CB;8
Marco van Basten;van basten;NED;F;AJA MIL;CBE;6
Ruud Gullit;;NED;M;FEY PSV MIL CHE NLX ITX;CBE;6
Frank Rijkaard;;NED;M;AJA MIL ESX;CE;5
Ronald Koeman;;NED;D;AJA PSV BAR FEY NLX;CE;5
Dennis Bergkamp;;NED;F;AJA INT ARS;;7
Patrick Kluivert;;NED;F;AJA MIL BAR NEW VAL PSV LIL;C;5
Edgar Davids;;NED;M;AJA MIL JUV BAR INT TOT CRY ENX;C;6
Clarence Seedorf;;NED;M;AJA RMA INT MIL BRA ITX;C;6
Edwin van der Sar;van der sar;NED;G;AJA JUV FUL MUN;C;6
Jaap Stam;;NED;D;PSV MUN LAZ MIL AJA NLX;C;5
Frank de Boer;;NED;D;AJA BAR GAL RAN NON;C;4
Ronald de Boer;;NED;M;AJA BAR RAN NLX NON;C;3
Marc Overmars;;NED;F;AJA ARS BAR NLX;C;4
Ruud van Nistelrooy;van nistelrooy,rvn;NED;F;PSV MUN RMA HSV ESX NLX;;6
Robin van Persie;van persie,rvp;NED;F;FEY ARS MUN FEN;;7
Arjen Robben;;NED;F;PSV CHE RMA BAY NLX;C;7
Wesley Sneijder;;NED;M;AJA RMA INT GAL FRX NON;C;6
Rafael van der Vaart;van der vaart,rafa van der vaart;NED;M;AJA HSV RMA TOT BET NON;;5
Dirk Kuyt;;NED;F;NLX FEY LIV FEN;;5
Nigel de Jong;de jong;NED;M;AJA HSV MCI MIL MLS GAL DEX;;4
Mark van Bommel;van bommel;NED;M;PSV BAR BAY MIL NLX;C;4
Giovanni van Bronckhorst;van bronckhorst;NED;D;FEY RAN ARS BAR NLX;C;3
Memphis Depay;memphis;NED;F;PSV MUN OL BAR ATM BRA;;6
Georginio Wijnaldum;gini wijnaldum;NED;M;FEY PSV NEW LIV PSG ROM KSA;C;5
Frenkie de Jong;de jong;NED;M;AJA BAR NLX;;6
Matthijs de Ligt;de ligt;NED;D;AJA JUV BAY MUN;;5
Cody Gakpo;;NED;F;PSV LIV;;5
Micky van de Ven;van de ven;NED;D;WOB TOT NLX;;5
Nathan Ake;;NED;D;CHE BOU MCI WAT ENX;C;4
Tijjani Reijnders;;NED;M;NLX MIL MCI;;4
Donyell Malen;;NED;F;PSV BVB AVL ROM;;3
Jimmy Floyd Hasselbaink;hasselbaink,jfh;NED;F;PTX LEE ATM CHE MID ENX;;5
Pierre van Hooijdonk;van hooijdonk;NED;F;CEL NFO BEN FEY FEN NLX;;3
Royston Drenthe;;NED;F;FEY RMA EVE ESX ENX NON;;2!
Ryan Babel;;NED;F;AJA LIV BES FUL GAL DEX ESX;;4
Wout Weghorst;;NED;F;NLX WOB BUR BES MUN DEX AJA;;4!
Klaas-Jan Huntelaar;huntelaar;NED;F;PSV AJA RMA MIL S04 NLX;;4
Roy Makaay;;NED;F;DEP BAY FEY NLX ESX;;3
Boudewijn Zenden;bolo zenden;NED;M;PSV BAR CHE MID LIV OM SUN;;2
Romelu Lukaku;;BEL;F;NON CHE WBA EVE MUN INT ROM NAP;;7
Thibaut Courtois;;BEL;G;NON ATM CHE RMA;C;7
Vincent Kompany;;BEL;D;NON HSV MCI;;6
Jan Vertonghen;;BEL;D;AJA TOT BEN NLX NON;;5
Toby Alderweireld;;BEL;D;AJA ATM SOU TOT NON;;5
Dries Mertens;;BEL;F;PSV NAP GAL NLX;;5
Marouane Fellaini;;BEL;M;NON EVE MUN CHN;;6!
Axel Witsel;;BEL;M;NON BEN CHN BVB ATM;;4
Mousa Dembele;;BEL;M;NLX FUL TOT CHN;;5
Christian Benteke;;BEL;F;NON AVL LIV CRY MLS;;4
Divock Origi;;BEL;F;LIL LIV WOB MIL NFO;C;5!
Jeremy Doku;;BEL;F;NON FRX MCI;;5
Leandro Trossard;;BEL;F;NON BHA ARS;;5
Youri Tielemans;;BEL;M;NON MON LEI AVL;;4
Amadou Onana;;BEL;M;HSV LIL EVE AVL;;3
Thomas Vermaelen;;BEL;D;AJA ARS BAR ROM NLX NON;;4
Simon Mignolet;;BEL;G;NON SUN LIV;;4
Kevin Mirallas;;BEL;F;LIL FRX EVE NON FIO;;3
Luc Nilis;;BEL;F;PSV AVL NON;;1
Enzo Scifo;;BEL;M;INT FRX MON NON ITX;;2
Jean-Marie Pfaff;;BEL;G;BAY NON;;1
Davor Suker;;CRO;F;SEV RMA ARS WHU DEX NON;C;5
Zvonimir Boban;;CRO;M;MIL ESX ITX NON;C;4
Robert Prosinecki;;CRO;M;RMA BAR PMT SEV NON;C;3
Ivan Rakitic;;CRO;M;NON S04 SEV BAR KSA;C;5
Mario Mandzukic;;CRO;F;WOB BAY ATM JUV MIL NON;C;5
Ivan Perisic;;CRO;F;BVB WOB INT BAY TOT PSV NON;C;5
Dejan Lovren;;CRO;D;OL SOU LIV NON;C;4
Niko Kranjcar;;CRO;M;PMT TOT RAN QPR NON;;2
Mateo Kovacic;;CRO;M;INT RMA CHE MCI NON;C;5
Marcelo Brozovic;;CRO;M;INT KSA NON;;4
Josko Gvardiol;;CRO;D;RBL MCI NON;;5
Luka Vuskovic;;CRO;D;HSV NON;;2
Eduardo da Silva;eduardo;CRO;F;ARS NON BRA;;4
Vedran Corluka;;CRO;D;MCI TOT LEV NON;;2
Darijo Srna;;CRO;D;NON ITX;;2
Dado Prso;;CRO;F;MON RAN FRX;;1
Nemanja Vidic;;SRB;D;MUN INT NON;C;6
Branislav Ivanovic;;SRB;D;CHE WBA NON;C;4
Aleksandar Kolarov;;SRB;D;LAZ MCI ROM INT NON;;4
Nemanja Matic;;SRB;M;CHE BEN MUN ROM OL FRX ITX;;5
Dejan Stankovic;;SRB;M;LAZ INT NON;C;4
Dusan Tadic;;SRB;F;NLX SOU AJA FEN NON;;4
Dusan Vlahovic;;SRB;F;FIO JUV NON;;4
Aleksandar Mitrovic;;SRB;F;NEW FUL KSA NON;;5
Sinisa Mihajlovic;;SRB;D;ROM LAZ INT ITX NON;C;4
Savo Milosevic;;SRB;F;AVL PRM ESX NON;;2
Mateja Kezman;;SRB;F;PSV CHE ATM FEN PSG NON;;3
Sergej Milinkovic-Savic;milinkovic savic,sms;SRB;M;LAZ KSA NON;;4
Nikola Zigic;;SRB;F;VAL BIR ESX NON;;1
Alan Shearer;;ENG;F;SOU BLB NEW;;7
Michael Owen;;ENG;F;LIV RMA NEW MUN STO;B;7
Paul Gascoigne;gazza;ENG;M;NEW TOT LAZ RAN MID EVE;;7
Gary Lineker;;ENG;F;LEI EVE BAR TOT NON;;7
Bobby Moore;;ENG;D;WHU FUL NON;W;6
Bobby Charlton;;ENG;M;MUN;WCB;6
Jack Charlton;;ENG;D;LEE;W;4
Geoff Hurst;;ENG;F;WHU STO WBA NON;W;6
Gordon Banks;;ENG;G;LEI STO ENX NON;W;5
Nobby Stiles;;ENG;M;MUN MID ENX;WC;4
Martin Peters;;ENG;M;WHU TOT ENX;W;3
Alan Ball;;ENG;M;EVE ARS SOU ENX;W;3
Roger Hunt;;ENG;F;LIV BOL;W;2
George Cohen;;ENG;D;FUL;W;1
Ray Wilson;;ENG;D;EVE ENX;W;1
Stanley Matthews;;ENG;F;STO ENX;B;5
Kevin Keegan;;ENG;F;LIV HSV SOU NEW ENX;CB;6
Peter Shilton;;ENG;G;LEI STO NFO SOU ENX;C;5
Ian Rush;;WAL;F;LIV JUV LEE NEW ENX;C;5
John Barnes;;ENG;F;WAT LIV NEW;;5
Glenn Hoddle;;ENG;M;TOT MON CHE SWA ENX;;4
Chris Waddle;;ENG;F;NEW TOT OM ENX SUN BUR;;4
Ian Wright;;ENG;F;CRY ARS WHU NFO CEL BUR;;6
Tony Adams;;ENG;D;ARS;;5
Ashley Cole;;ENG;D;ARS CHE ROM MLS CRY ENX;C;6
Sol Campbell;;ENG;D;TOT ARS PMT NEW ENX;;5
Robbie Fowler;;ENG;F;LIV LEE MCI BLB NON ENX;;5
Steve McManaman;;ENG;M;LIV RMA MCI;C;4
Teddy Sheringham;;ENG;F;NFO TOT MUN PMT WHU ENX;C;5
Andy Cole;andrew cole;ENG;F;NEW MUN BLB FUL MCI PMT BIR SUN NFO ARS ENX;C;5
Gary Neville;;ENG;D;MUN;C;6
Phil Neville;;ENG;D;MUN EVE;C;4
Nicky Butt;;ENG;M;MUN NEW BIR;C;4
Joe Cole;;ENG;M;WHU CHE LIV LIL AVL ENX MLS;;5
Peter Crouch;crouchy;ENG;F;QPR PMT AVL SOU LIV TOT STO BUR ENX;;7!
Emile Heskey;;ENG;F;LEI LIV BIR WIG AVL BOL NON;;5!
Jermain Defoe;;ENG;F;WHU TOT PMT SUN BOU RAN MLS;;5
Shaun Wright-Phillips;wright phillips,swp;ENG;F;MCI CHE QPR MLS;;4
David James;;ENG;G;WAT LIV AVL WHU MCI PMT ENX NON;;4
David Seaman;;ENG;G;QPR ARS MCI BIR ENX;;5
Joe Hart;;ENG;G;MCI BIR ITX WHU BUR CEL TOT ENX;;6
Jordan Pickford;;ENG;G;SUN EVE ENX;;6
Nick Pope;;ENG;G;BUR NEW ENX;;4
Aaron Ramsdale;;ENG;G;BOU ARS SOU NEW ENX;;4
Dean Henderson;;ENG;G;MUN NFO CRY ENX;;4
Jack Grealish;;ENG;F;AVL MCI EVE ENX;C;7
Phil Foden;;ENG;M;MCI;C;7
Bukayo Saka;;ENG;F;ARS;;8
Declan Rice;;ENG;M;WHU ARS;;7
Cole Palmer;;ENG;F;MCI CHE;C;7
Marcus Rashford;;ENG;F;MUN AVL BAR;;7
Jadon Sancho;;ENG;F;BVB MUN CHE AVL;;6
Raheem Sterling;;ENG;F;LIV MCI CHE ARS;;6
Trent Alexander-Arnold;trent,taa,alexander arnold;ENG;D;LIV RMA;C;7
Kyle Walker;;ENG;D;TOT MCI MIL BUR AVL QPR ENX;C;6
John Stones;;ENG;D;EVE MCI ENX;C;5
Harry Maguire;;ENG;D;HUL LEI MUN WIG ENX;;7!
Kieran Trippier;;ENG;D;BUR TOT ATM NEW ENX;;5
Luke Shaw;;ENG;D;SOU MUN;;5
Reece James;;ENG;D;CHE WIG;C;5
Mason Mount;;ENG;M;CHE MUN NLX ENX;C;5
Kobbie Mainoo;;ENG;M;MUN;;5
Jordan Henderson;;ENG;M;SUN LIV KSA AJA BRE ENX;C;6
James Milner;;ENG;M;LEE NEW AVL MCI LIV BHA SWA;C;6
Danny Welbeck;;ENG;F;MUN SUN ARS WAT BHA;C;4
Jamie Vardy;;ENG;F;LEI ENX ITX;;7
Ollie Watkins;;ENG;F;BRE AVL ENX;;5
Ivan Toney;;ENG;F;NEW BRE KSA WIG ENX;;5
Eberechi Eze;;ENG;M;QPR CRY ARS ENX;;5
Anthony Gordon;;ENG;F;EVE NEW;;5
Morgan Rogers;;ENG;M;MID AVL ENX;;5
Dominic Solanke;;ENG;F;CHE LIV BOU TOT NLX;;4
Callum Wilson;;ENG;F;BOU NEW WHU ENX;;3
Patrick Bamford;;ENG;F;MID LEE CRY BUR ENX;;3
Adebayo Akinfenwa;the beast akinfenwa,beast;ENG;F;SWA ENX NON;;5!
Rickie Lambert;;ENG;F;SOU LIV WBA ENX;;4!
Grant Holt;;ENG;F;WIG AVL WOL ENX;;2!
Jay Bothroyd;;ENG;F;BLB WOL STO QPR ENX ITX NON;;1
Kevin Phillips;;ENG;F;WAT SUN SOU AVL BIR WBA CRY LEI ENX;;4
Stan Collymore;;ENG;F;CRY NFO LIV AVL FUL LEI ENX;;4
Les Ferdinand;;ENG;F;QPR NEW TOT WHU LEI BOL BES ENX;;3
Darren Bent;;ENG;F;TOT SUN AVL FUL DEX ENX;;4
Gareth Barry;;ENG;M;AVL MCI EVE WBA;;4
Owen Hargreaves;;ENG;M;BAY MUN MCI;C;4
Michael Carrick;;ENG;M;WHU TOT MUN SWA BIR;C;5
Ashley Young;;ENG;F;WAT AVL MUN INT EVE ENX;;5
Theo Walcott;;ENG;F;SOU ARS EVE;;5
Jack Wilshere;;ENG;M;ARS BOL BOU WHU NON;;5
Leighton Baines;;ENG;D;WIG EVE;;4
Wilfried Zaha;;CIV;F;CRY MUN GAL OL MLS ENX;;5
Steven Caulker;;ENG;D;TOT SWA QPR LIV SOU TRX ENX;;1
Francis Jeffers;;ENG;F;EVE ARS BLB WBA ENX NON;;2!
Titus Bramble;;ENG;D;NEW WIG SUN ENX;;3!
Bobby Zamora;;ENG;F;BHA TOT WHU FUL QPR ENX;;3
David Platt;;ENG;M;AVL JUV ARS NFO ITX;;3
Paul Ince;;ENG;M;WHU MUN INT LIV MID WOL ENX;;4
Trevor Francis;;ENG;F;BIR NFO MCI RAN QPR ITX NON ENX;C;2
Trevor Steven;;ENG;M;EVE RAN OM BUR;;1
Fikayo Tomori;;ENG;D;CHE MIL BHA HUL ENX;;4
Chris Smalling;;ENG;D;FUL MUN ROM KSA;;4
Tammy Abraham;;ENG;F;CHE AVL SWA ROM MIL BES ENX;C;4
Kenny Dalglish;;SCO;F;CEL LIV;C;6
Denis Law;;SCO;F;MUN MCI ITX ENX;CB;5
Graeme Souness;;SCO;M;MID LIV RAN ITX;C;5
Andy Robertson;andrew robertson;SCO;D;HUL LIV NON;C;6
Scott McTominay;;SCO;M;MUN NAP;;7
John McGinn;;SCO;M;NON AVL;;5
Kieran Tierney;;SCO;D;CEL ARS RSO;;4
Billy Gilmour;;SCO;M;CHE BHA NAP ENX;;4
Darren Fletcher;;SCO;M;MUN WBA STO;C;4
Ally McCoist;;SCO;F;SUN RAN NON;;4
Duncan Ferguson;big dunc;SCO;F;RAN EVE NEW NON;;4!
Gary McAllister;;SCO;M;LEI LEE LIV ENX NON;;3
Paul Lambert;;SCO;M;BVB CEL NON;C;2
Lewis Ferguson;;SCO;M;ITX NON;;2
Che Adams;;SCO;F;BIR SOU ITX ENX;;2
Lyndon Dykes;;SCO;F;QPR BIR NON;;1
Archie Gemmill;;SCO;M;NFO BIR ENX NON;;2
Aaron Ramsey;;WAL;M;ARS NFO JUV RAN NON ENX FRX;;5
Ben Davies;;WAL;D;SWA TOT;;4
Craig Bellamy;;WAL;F;NEW BLB LIV WHU MCI CEL ENX;;4
Mark Hughes;;WAL;F;MUN BAR BAY CHE SOU EVE BLB;;4
Neville Southall;;WAL;G;EVE ENX;;4
Gary Speed;;WAL;M;LEE EVE NEW BOL ENX;;4
John Toshack;;WAL;F;LIV SWA ENX;;2
Robbie Savage;;WAL;M;LEI BIR BLB BHA ENX;;4
John Hartson;;WAL;F;ARS WHU CEL WBA ENX;;3
Hal Robson-Kanu;robson kanu;WAL;F;WBA ENX;;3!
Joe Allen;;WAL;M;SWA LIV STO;;4!
Brennan Johnson;;WAL;F;NFO TOT CRY ENX;;4
Daniel James;dan james;WAL;F;SWA MUN LEE FUL;;4
Harry Wilson;;WAL;F;LIV BOU FUL HUL ENX NON;;3
Roy Keane;;IRL;M;NFO MUN CEL;C;7
Robbie Keane;;IRL;F;WOL INT LEE TOT LIV CEL WHU AVL MLS ENX;;5
Damien Duff;;IRL;F;BLB CHE NEW FUL NON;;4
Shay Given;;IRL;G;NEW MCI AVL STO BLB SUN MID ENX;;4
Denis Irwin;;IRL;D;LEE MUN WOL ENX;C;4
Seamus Coleman;;IRL;D;EVE ENX;;4
John O'Shea;oshea,john oshea;IRL;D;MUN SUN ENX;C;4
Paul McGrath;;IRL;D;MUN AVL ENX;;4
Liam Brady;;IRL;M;ARS JUV INT WHU ITX;;3
Stephen Ireland;;IRL;M;MCI AVL NEW STO BOL;;3!
Evan Ferguson;;IRL;F;BHA WHU ROM;;3
Troy Parrott;;IRL;F;TOT NLX ENX;;4
Stephen Hunt;;IRL;M;HUL WOL ENX;;1
George Best;;NIR;F;MUN FUL NON ENX;CB;7
Peter Schmeichel;;DEN;G;MUN SCP AVL MCI NON;CE;6
Kasper Schmeichel;;DEN;G;MCI LEE LEI NON CEL ENX;;5
Michael Laudrup;;DEN;M;LAZ JUV BAR RMA AJA NON;C;5
Brian Laudrup;;DEN;F;BAY FIO MIL RAN CHE AJA DEX;CE;4
Christian Eriksen;;DEN;M;AJA TOT INT BRE MUN WOB;;6
Nicklas Bendtner;lord bendtner;DEN;F;ARS BIR SUN JUV WOB NFO NON;;6!
Daniel Agger;;DEN;D;LIV NON;;4
Simon Kjaer;;DEN;D;ITX WOB ROM LIL FEN SEV MIL NON;;3
Rasmus Hojlund;;DEN;F;MUN NAP ITX NON;;5
Pierre-Emile Hojbjerg;hojbjerg;DEN;M;BAY SOU TOT OM DEX;;4
Thomas Gravesen;;DEN;M;HSV EVE RMA CEL NON;;3!
Jesper Gronkjaer;;DEN;F;AJA CHE BIR ATM DEX NON;;2
Allan Simonsen;;DEN;F;BAR DEX ENX NON;B;2
Ebbe Sand;;DEN;F;S04 NON;;1
Andreas Christensen;;DEN;D;CHE BAR DEX;C;4
Henrik Larsson;;SWE;F;FEY CEL BAR MUN NON;C;5
Freddie Ljungberg;;SWE;F;ARS WHU MLS CEL NON;;5
Alexander Isak;;SWE;F;BVB RSO NEW LIV NLX NON;;7
Viktor Gyokeres;;SWE;F;SWA SCP ARS ENX DEX;;6
Dejan Kulusevski;;SWE;F;PRM JUV TOT ITX;;5
Emil Forsberg;;SWE;M;RBL MLS NON;;3
Victor Lindelof;;SWE;D;BEN MUN AVL NON;;4
Tomas Brolin;;SWE;F;PRM LEE CRY NON;;2!
Martin Dahlin;;SWE;F;DEX ROM BLB HSV NON;;1
Olof Mellberg;;SWE;D;AVL JUV VIL NON ESX;;3
Sebastian Larsson;;SWE;M;ARS BIR SUN HUL NON;;3
Anthony Elanga;;SWE;F;MUN NFO NEW;;4
Gunnar Nordahl;;SWE;F;MIL ROM NON;;1
Ole Gunnar Solskjaer;solskjaer,ole;NOR;F;MUN NON;C;6
Tore Andre Flo;;NOR;F;CHE RAN SUN LEE ITX NON ENX;;3
John Arne Riise;;NOR;D;MON LIV ROM FUL NON;C;5
John Carew;;NOR;F;VAL ROM BES OL AVL STO WHU NON;;3
Martin Odegaard;;NOR;M;RMA NLX RSO ARS NON;;7
Alexander Sorloth;;NOR;F;CRY RBL RSO VIL ATM TRX NLX NON;;4
Morten Gamst Pedersen;gamst pedersen;NOR;M;BLB NON TRX;;3!
Steffen Iversen;;NOR;F;TOT WOL CRY NON;;1
Erik Thorstvedt;;NOR;G;TOT NON;;1
Sander Berge;;NOR;M;BUR FUL ENX NON;;2
Antonio Nusa;;NOR;F;RBL NON;;3
Joshua King;;NOR;F;BLB BOU EVE WAT FEN NON;;3
Jay-Jay Okocha;okocha,jay jay okocha;NGA;M;DEX FEN PSG BOL HUL NON;;6!
Nwankwo Kanu;kanu;NGA;F;AJA INT ARS WBA PMT;C;5
John Obi Mikel;mikel,obi mikel;NGA;M;CHE MID STO CHN TRX NON;C;5
Victor Osimhen;;NGA;F;WOB LIL NAP GAL NON;;7
Ademola Lookman;;NGA;F;EVE FUL LEI RBL ATM ITX;;5
Yakubu Aiyegbeni;yakubu,the yak;NGA;F;PMT MID EVE LEI BLB CHN ENX NON;;4!
Obafemi Martins;;NGA;F;INT NEW WOB MLS BIR CHN NON;;4
Odion Ighalo;;NGA;F;WAT MUN CHN KSA ITX ESX;;4!
Ahmed Musa;;NGA;F;LEI KSA NLX NON;;3
Kelechi Iheanacho;;NGA;F;MCI LEI SEV MID CEL;;4
Alex Iwobi;;NGA;M;ARS EVE FUL;;5
Wilfred Ndidi;;NGA;M;LEI BES NON;;4
Taribo West;;NGA;D;FRX INT MIL ENX DEX NON;;3!
Finidi George;;NGA;F;AJA BET ESX ENX;C;2
Daniel Amokachi;;NGA;F;EVE BES NON;;2
Sunday Oliseh;;NGA;M;AJA JUV BVB DEX NON ITX;;2
Celestine Babayaro;;NGA;D;CHE NEW NON;;2
Peter Odemwingie;;NGA;F;LIL WBA STO CRY ENX NON;;3!
Rashidi Yekini;;NGA;F;PTX ESX NON;;2
Samuel Chukwueze;;NGA;F;VIL MIL FUL;;3
Victor Boniface;;NGA;F;LEV SVW NON;;3
Gervinho;;CIV;F;FRX LIL ARS ROM PRM CHN;;5!
Salomon Kalou;;CIV;F;FEY CHE LIL DEX BRA;C;4
Emmanuel Eboue;;CIV;D;ARS GAL NON;;4!
Wilfried Bony;;CIV;F;NLX SWA MCI STO KSA NON;;3
Cheick Tiote;;CIV;M;NLX NEW CHN NON;;3
Eric Bailly;;CIV;D;VIL MUN OM BES ESX;;4
Serge Aurier;;CIV;D;FRX PSG TOT VIL NFO GAL;;3
Nicolas Pepe;;CIV;F;LIL ARS FRX VIL TRX;;5
Seko Fofana;;CIV;M;ITX FRX KSA FUL;;2
Franck Kessie;;CIV;M;MIL BAR KSA ITX;;4
Amad Diallo;amad;CIV;F;MUN RAN SUN ITX;;5
Sebastien Haller;;CIV;F;NLX DEX WHU AJA BVB FRX;;4
Simon Adingra;;CIV;F;NON BHA SUN;;3
Michael Essien;;GHA;M;FRX OL CHE RMA MIL NON;C;6
Asamoah Gyan;;GHA;F;ITX FRX SUN CHN NON;;5
Abedi Pele;abedi ayew;GHA;M;LIL OM OL ITX DEX FRX NON;C;4
Tony Yeboah;;GHA;F;DEX LEE HSV NON;;4!
Sulley Muntari;;GHA;M;PMT INT MIL SUN ITX ESX;C;4
Kevin-Prince Boateng;kevin prince boateng;GHA;M;TOT BVB PMT MIL S04 BAR FIO BES DEX ESX ITX;;5
Andre Ayew;;GHA;F;OM SWA WHU FEN FRX NFO NON;;4
Jordan Ayew;;GHA;F;OM AVL SWA CRY LEI FRX;;3
Thomas Partey;;GHA;M;ATM ARS VIL ESX;;5
Mohammed Kudus;;GHA;M;NON AJA WHU TOT;;5
Antoine Semenyo;;GHA;F;BOU MCI ENX;;5
Samuel Kuffour;;GHA;D;BAY ROM AJA DEX ITX;C;3
Stephen Appiah;;GHA;M;JUV PRM FEN ITX;;2
Christian Atsu;;GHA;F;NEW EVE BOU NLX ESX KSA TRX PTX;;3
Daniel Amartey;;GHA;D;LEI BES NON;;2
Inaki Williams;;GHA;F;ATH;;4
Patrick M'Boma;mboma,patrick mboma;CMR;F;PSG PRM SUN ITX NON;;2
Roger Milla;;CMR;F;MON FRX NON;;5!
Rigobert Song;;CMR;D;FRX LIV WHU GAL DEX ITX TRX;;4
Alex Song;;CMR;M;ARS BAR WHU ENX NON;;4
Geremi Njitap;geremi;CMR;M;RMA MID CHE NEW TRX;C;3
Lauren;lauren etame mayer;CMR;D;ARS PMT ESX;;3
Marc-Vivien Foe;foe;CMR;M;FRX WHU OL MCI;;3
Joel Matip;;CMR;D;S04 LIV;C;5
Andre Onana;;CMR;G;AJA INT MUN TRX;;6
Bryan Mbeumo;;CMR;F;FRX BRE MUN;;6
Vincent Aboubakar;;CMR;F;FRX FCP BES KSA;;3
Eric Maxim Choupo-Moting;choupo moting;CMR;F;DEX S04 STO PSG BAY HSV MLS;;4!
Thomas N'Kono;nkono,thomas nkono;CMR;G;ESX NON;;1
Pierre Webo;;CMR;F;ESX FEN TRX;;1
Benoit Assou-Ekotto;assou ekotto;CMR;D;FRX TOT QPR;;3!
El Hadji Diouf;diouf;SEN;F;FRX LIV BOL SUN BLB RAN LEE;;4!
Papiss Cisse;papiss demba cisse;SEN;F;FRX DEX NEW CHN TRX;;4!
Demba Ba;;SEN;F;DEX WHU NEW CHE BES CHN;;5
Kalidou Koulibaly;;SEN;D;FRX NON NAP CHE KSA;;5
Edouard Mendy;;SEN;G;FRX CHE KSA;C;5
Idrissa Gueye;gana gueye;SEN;M;LIL AVL EVE PSG;;4
Nicolas Jackson;;SEN;F;VIL CHE BAY;;5
Ismaila Sarr;;SEN;F;FRX WAT OM CRY;;4
Iliman Ndiaye;;SEN;F;ENX OM EVE;;3
Papa Bouba Diop;bouba diop;SEN;M;FRX FUL PMT WHU BIR NON;;3
Henri Camara;;SEN;F;FRX WOL CEL SOU WIG WHU STO NON;;2
Salif Diao;;SEN;M;MON LIV BIR PMT STO FRX;;2!
Tony Sylva;;SEN;G;MON LIL TRX FRX;;1
Aliou Cisse;;SEN;M;LIL PSG BIR PMT FRX;;2
Pape Matar Sarr;;SEN;M;FRX TOT;;4
Lamine Camara;;SEN;M;FRX MON;;2
Riyad Mahrez;;ALG;F;FRX LEI MCI KSA;C;7
Islam Slimani;;ALG;F;SCP LEI NEW FEN MON OL NON;;3
Rabah Madjer;;ALG;F;FCP VAL FRX NON;C;3
Sofiane Feghouli;;ALG;M;VAL WHU GAL FRX ESX;;2
Rachid Mekhloufi;;ALG;F;FRX NON;;1
Nadir Belhadj;;ALG;D;OL PMT FRX NON;;1
Ismael Bennacer;;ALG;M;MIL ITX OM NON;;3
Rayan Ait-Nouri;ait nouri;ALG;D;FRX WOL MCI;;4
Amine Gouiri;;ALG;F;OL OM FRX;;2
Achraf Hakimi;;MAR;D;RMA BVB INT PSG;C;7
Hakim Ziyech;;MAR;M;NLX AJA CHE GAL NON;C;6
Yassine Bounou;bono;MAR;G;ATM SEV KSA ESX NON;;5
Sofyan Amrabat;;MAR;M;NLX FEY FIO MUN FEN NON ITX BET;;4
Noussair Mazraoui;;MAR;D;AJA BAY MUN;;4
Brahim Diaz;;MAR;F;MCI RMA MIL;C;5
Youssef En-Nesyri;en nesyri;MAR;F;SEV FEN ESX KSA;;4
Mehdi Benatia;;MAR;D;ITX ROM BAY JUV NON FRX;;3
Marouane Chamakh;;MAR;F;FRX ARS WHU CRY;;4!
Noureddine Naybet;;MAR;D;DEP TOT FRX SCP NON;;2
Mustapha Hadji;;MAR;M;FRX SCP DEP AVL ENX ESX;;2
Adel Taarabt;;MAR;M;TOT QPR FUL MIL BEN FRX NON ITX;;4!
Nayef Aguerd;;MAR;D;FRX WHU RSO OM;;3
Romain Saiss;;MAR;D;FRX WOL BES NON;;2
Azzedine Ounahi;;MAR;M;FRX OM ESX NON;;3
Mido;ahmed hossam mido;EGY;F;AJA OM ROM TOT MID WIG WHU NLX NON ESX;;3!
Mohamed Elneny;;EGY;M;NON ARS BES;;4
Omar Marmoush;;EGY;F;WOB DEX MCI;;5
Ahmed Hegazi;;EGY;D;FIO WBA KSA NON ITX;;2
Trezeguet;mahmoud hassan;EGY;F;AVL TRX NON;;3
Amr Zaki;;EGY;F;WIG HUL NON;;2!
Ahmed Fathy;;EGY;D;HUL NON;;1
Essam El-Hadary;el hadary;EGY;G;NON;;2
Hossam Hassan;;EGY;F;NON;;1
Mohamed Aboutrika;aboutrika;EGY;M;NON;;3
Emmanuel Adebayor;;TOG;F;FRX MON ARS MCI RMA TOT CRY TRX;;6
Pierre-Emerick Aubameyang;aubameyang,auba;GAB;F;FRX LIL MON BVB ARS BAR CHE OM KSA MIL;;7
Mario Lemina;;GAB;M;FRX OM JUV SOU FUL WOL GAL;;2
Frederic Kanoute;;MLI;F;OL WHU TOT SEV CHN;;4
Seydou Keita;;MLI;M;FRX SEV BAR VAL ROM CHN ESX;C;3
Yves Bissouma;;MLI;M;LIL BHA TOT;;4
Mohamed Sissoko;momo sissoko;MLI;M;VAL LIV JUV PSG FIO ESX;;3
Naby Keita;;GUI;M;NON RBL LIV SVW FRX;C;4
Serhou Guirassy;;GUI;F;LIL DEX FRX BVB;;5
Benni McCarthy;;RSA;F;AJA FCP BLB WHU ESX;C;3
Steven Pienaar;;RSA;M;AJA BVB EVE TOT SUN NON;;3
Lucas Radebe;;RSA;D;LEE NON;;3
Aaron Mokoena;;RSA;D;AJA BLB PMT NON;;1
Quinton Fortune;;RSA;M;ATM MUN BOL NON;;2
Percy Tau;;RSA;F;BHA NON;;1
Victor Wanyama;;KEN;M;CEL SOU TOT MLS NON;;4
Bruce Grobbelaar;;ZIM;G;LIV SOU ENX NON;C;4
Peter Ndlovu;;ZIM;F;BIR ENX NON;;1
Hannibal Mejbri;;TUN;M;MUN BIR SEV BUR;;2
Wahbi Khazri;;TUN;M;FRX SUN;;2
Radhi Jaidi;;TUN;D;BOL BIR SOU NON;;1
Son Heung-min;son,heung min son,sonny,son heung min;KOR;F;HSV LEV TOT MLS;;8
Park Ji-sung;ji sung park,park ji sung,park;KOR;M;PSV MUN QPR NON;C;6
Cha Bum-kun;cha bum kun,bum kun cha;KOR;F;DEX LEV;;2
Kim Min-jae;min jae kim,kim min jae;KOR;D;CHN FEN NAP BAY NON;;5
Lee Kang-in;kang in lee,lee kang in;KOR;M;VAL PSG ESX;C;4
Hwang Hee-chan;hee chan hwang,hwang hee chan,hwang;KOR;F;NON RBL WOL HSV;;4
Lee Young-pyo;young pyo lee,lee young pyo;KOR;D;PSV TOT BVB KSA MLS NON;;2
Ki Sung-yueng;ki sung yueng,sung yueng ki,ki;KOR;M;CEL SWA SUN NEW ESX NON;;3
Ahn Jung-hwan;ahn jung hwan,jung hwan ahn,ahn;KOR;F;ITX FRX DEX NON;;2!
Lee Chung-yong;lee chung yong,chung yong lee;KOR;M;BOL CRY DEX NON;;2
Seol Ki-hyeon;seol ki hyeon,seol;KOR;F;WOL FUL ENX NON;;1
Shinji Kagawa;;JPN;M;BVB MUN BES ESX NON;;5
Keisuke Honda;;JPN;M;NLX MIL NON BRA;;5
Hidetoshi Nakata;nakata;JPN;M;ITX ROM PRM FIO BOL;;5
Shunsuke Nakamura;nakamura;JPN;M;CEL ITX ESX NON;;4
Shinji Okazaki;;JPN;F;DEX LEI ESX;;4
Takumi Minamino;;JPN;F;NON LIV SOU MON;;4
Kaoru Mitoma;;JPN;F;BHA NON;;5
Takehiro Tomiyasu;;JPN;D;ITX ARS NON AJA;;4
Takefusa Kubo;take kubo;JPN;F;RSO VIL ESX NON;;4
Wataru Endo;;JPN;M;DEX LIV NON;;4
Junichi Inamoto;;JPN;M;ARS FUL WBA GAL DEX FRX NON;;2!
Maya Yoshida;;JPN;D;NLX SOU S04 MLS ITX;;3
Yuto Nagatomo;;JPN;D;ITX INT GAL OM NON;;3
Daichi Kamada;;JPN;M;DEX LAZ CRY NON;;3
Ritsu Doan;;JPN;F;NLX PSV DEX;;3
Kazuyoshi Miura;king kazu,kazu;JPN;F;BRA ITX NON;;3!
Makoto Hasebe;;JPN;M;WOB DEX NON;;2
Yasuhiko Okudera;;JPN;M;DEX SVW NON;;1
Ali Daei;;IRN;F;DEX BAY NON;;4
Mehdi Taremi;;IRN;F;FCP INT PTX NON;;3
Ali Karimi;;IRN;M;BAY S04 NON;;2
Mehdi Mahdavikia;;IRN;D;HSV DEX NON;;2
Sardar Azmoun;;IRN;F;LEV ROM NON;;3
Alireza Jahanbakhsh;;IRN;F;NLX BHA FEY;;2
Andranik Teymourian;;IRN;M;BOL FUL NON;;1
Tim Cahill;;AUS;M;EVE MLS CHN ENX NON;;5
Harry Kewell;;AUS;F;LEE LIV GAL NON;C;5
Mark Viduka;;AUS;F;CEL LEE MID NEW NON;;4
Mark Schwarzer;;AUS;G;MID FUL CHE LEI DEX ENX;;3
Lucas Neill;;AUS;D;BLB WHU EVE GAL ENX;;2
Aaron Mooy;;AUS;M;BHA CEL CHN ENX NON;;3
Mile Jedinak;;AUS;M;CRY AVL TRX NON;;2
Mat Ryan;mathew ryan;AUS;G;VAL BHA ARS RSO ESX ITX NON FRX;;3
Brett Emerton;;AUS;M;FEY BLB NON;;2
Mark Bosnich;;AUS;G;MUN AVL CHE;;3
John Aloisi;;AUS;F;PMT ESX ENX ITX NON;;1
Roda Antar;;LBN;M;DEX CHN NON;;1
Youssef Mohamad;;LBN;D;DEX NON;;1
Hassan Maatouk;;LBN;F;NON;;1
Salem Al-Dawsari;al dawsari;KSA;F;KSA VIL;;4
Saeed Al-Owairan;al owairan;KSA;F;KSA;;2
Sami Al-Jaber;al jaber;KSA;F;KSA WOL;;1
Christian Pulisic;;USA;F;BVB CHE MIL;C;6
Landon Donovan;;USA;F;LEV BAY EVE MLS;;5
Clint Dempsey;;USA;F;MLS FUL TOT;;5
Tim Howard;;USA;G;MLS MUN EVE;;5
Brad Friedel;;USA;G;LIV BLB AVL TOT MLS GAL;;4
Kasey Keller;;USA;G;LEI TOT SOU FUL DEX ESX MLS ENX;;2
Freddy Adu;;USA;M;MLS BEN MON PTX TRX FRX;;5!
Jozy Altidore;;USA;F;MLS VIL HUL NLX SUN ESX TRX;;3!
Weston McKennie;;USA;M;S04 JUV LEE;;4
Tyler Adams;;USA;M;MLS RBL LEE BOU;;4
Gio Reyna;giovanni reyna;USA;M;BVB NFO DEX;;3
Folarin Balogun;;USA;F;ARS FRX MON ENX;;4
Claudio Reyna;;USA;M;LEV WOB RAN SUN MCI MLS;;2
Brian McBride;;USA;F;MLS FUL EVE DEX ENX;;3
Alexi Lalas;;USA;D;ITX MLS;;3
Antonee Robinson;jedi robinson;USA;D;FUL WIG BOL;;4
Tim Weah;timothy weah;USA;F;PSG CEL LIL JUV OM;;3
Carlos Bocanegra;;USA;D;MLS FUL RAN FRX ESX;;1
Javier Hernandez;chicharito;MEX;F;MUN RMA LEV WHU SEV MLS NON;;6
Hugo Sanchez;;MEX;F;ATM RMA ESX MLS NON;;4
Rafael Marquez;rafa marquez;MEX;D;MON BAR MLS ITX NON;C;4
Guillermo Ochoa;memo ochoa;MEX;G;FRX ESX NON ITX PTX;;5!
Raul Jimenez;;MEX;F;ATM BEN WOL FUL NON;;5
Cuauhtemoc Blanco;;MEX;F;ESX MLS NON;;3
Hirving Lozano;chucky lozano;MEX;F;PSV NAP MLS NON;;4
Carlos Vela;;MEX;F;ARS RSO WBA MLS ESX;;4
Jorge Campos;;MEX;G;MLS NON;;3!
Santiago Gimenez;;MEX;F;FEY MIL NON;;3
Keylor Navas;;CRC;G;RMA PSG NFO ESX NON ARG;C;5
Paulo Wanchope;;CRC;F;WHU MCI ENX ESX NON;;3!
Joel Campbell;;CRC;F;ARS VIL BET SCP NON FRX;;3!
Dwight Yorke;;TRI;F;AVL MUN BLB BIR SUN NON;C;5
Shaka Hislop;;TRI;G;NEW WHU PMT ENX MLS;;2
Russell Latapy;;TRI;M;FCP RAN NON PTX;;1
Alphonso Davies;;CAN;D;MLS BAY;C;6
Jonathan David;;CAN;F;LIL JUV NON;;5
Cyle Larin;;CAN;F;MLS BES ESX NLX NON;;2
Tomasz Radzinski;;CAN;F;EVE FUL NON;;1
Leon Bailey;;JAM;F;LEV AVL ROM NON;;4
Michail Antonio;;JAM;F;WHU NFO ENX;;4
Ricardo Gardner;;JAM;D;BOL ENX NON;;1
Wilson Palacios;;HON;M;BIR WIG TOT STO;;2
Maynor Figueroa;;HON;D;WIG HUL MLS;;1
Hakan Sukur;;TUR;F;GAL INT PRM BLB ITX;;4
Arda Turan;;TUR;M;GAL ATM BAR TRX;;5
Arda Guler;;TUR;M;FEN RMA;C;6
Hakan Calhanoglu;;TUR;M;HSV LEV MIL INT DEX;;5
Kenan Yildiz;;TUR;F;JUV;;5
Burak Yilmaz;;TUR;F;BES FEN GAL LIL TRX CHN NLX;;3
Emre Belozoglu;emre;TUR;M;GAL INT NEW FEN ATM TRX;;3
Nuri Sahin;;TUR;M;BVB FEY RMA LIV SVW TRX;;4
Tuncay Sanli;tuncay;TUR;F;FEN MID STO WOB BOL;;2
Rustu Recber;;TUR;G;FEN BAR BES TRX;;3
Cenk Tosun;;TUR;F;BES EVE CRY FEN DEX;;2
Altay Bayindir;;TUR;G;FEN MUN TRX;;3
Wojciech Szczesny;;POL;G;ARS ROM JUV BAR BRE;;6
Jerzy Dudek;;POL;G;FEY LIV RMA NON;C;5!
Lukasz Fabianski;;POL;G;ARS SWA WHU NON;;4
Jakub Blaszczykowski;kuba;POL;M;BVB FIO WOB NON;;4
Lukasz Piszczek;;POL;D;DEX BVB NON;;3
Zbigniew Boniek;;POL;F;JUV ROM NON;C;4
Grzegorz Lato;;POL;F;NON;;2
Piotr Zielinski;;POL;M;ITX NAP INT;;4
Krzysztof Piatek;;POL;F;ITX MIL DEX FIO TRX NON;;3!
Artur Boruc;;POL;G;CEL FIO SOU BOU NON;;3
Euzebiusz Smolarek;ebi smolarek;POL;F;FEY BVB BOL ESX NON;;1
Petr Cech;;CZE;G;FRX CHE ARS NON;C;7
Pavel Nedved;;CZE;M;LAZ JUV NON;B;6
Tomas Rosicky;;CZE;M;BVB ARS NON;;5
Milan Baros;;CZE;F;LIV AVL OL PMT GAL NON TRX;C;3
Jan Koller;;CZE;F;BVB MON NON DEX FRX;;3!
Karel Poborsky;;CZE;M;MUN BEN LAZ NON;;3
Patrik Schick;;CZE;F;ROM RBL LEV ITX NON;;4
Vladimir Smicer;;CZE;M;FRX LIV NON;C;3
Tomas Soucek;;CZE;M;WHU NON;;4
Josef Masopust;;CZE;M;NON;B;1
Andriy Shevchenko;sheva;UKR;F;NON MIL CHE;CB;7
Oleksandr Zinchenko;;UKR;D;MCI ARS PSV NFO NON AJA;;5
Mykhailo Mudryk;;UKR;F;CHE NON;;5
Andriy Yarmolenko;;UKR;F;BVB WHU NON;;3
Oleg Blokhin;;UKR;F;NON;B;2
Igor Belanov;;UKR;F;DEX NON;B;1
Andrei Arshavin;arshavin;RUS;F;NON ARS;;5!
Roman Pavlyuchenko;;RUS;F;TOT NON;;3!
Andrei Kanchelskis;;RUS;M;MUN EVE FIO RAN MCI SOU NON;;3
Yuri Zhirkov;;RUS;D;CHE NON;;2
Lev Yashin;;RUS;G;NON;BE;6
Matvey Safonov;safonov;RUS;G;NON PSG;C;3
Hristo Stoichkov;;BUL;F;BAR PRM MLS NON KSA;CB;5
Dimitar Berbatov;;BUL;F;LEV TOT MUN FUL MON NON;;6
Stiliyan Petrov;;BUL;M;CEL AVL NON;;4
Gheorghe Hagi;;ROU;M;RMA BAR GAL ITX NON;;5
Adrian Mutu;;ROU;F;INT PRM CHE JUV FIO ITX NON FRX;;4
Dan Petrescu;;ROU;D;CHE SOU ENX ITX NON;;3
Cristian Chivu;;ROU;D;AJA ROM INT NON;C;4
Ferenc Puskas;;HUN;F;RMA NON;C;6
Dominik Szoboszlai;;HUN;M;RBL LIV NON;;6
Zoltan Gera;;HUN;M;WBA FUL NON;;2!
Florian Albert;;HUN;F;NON;B;1
Sami Hyypia;;FIN;D;LIV LEV NLX NON;C;4
Jari Litmanen;;FIN;F;AJA BAR LIV DEX NON;C;4
Teemu Pukki;;FIN;F;SEV S04 CEL ENX NON MLS;;4!
Mikael Forssell;;FIN;F;CHE CRY BIR DEX LEE NON;;1
Eidur Gudjohnsen;gudjohnsen;ISL;F;PSV BOL CHE BAR MON TOT STO FUL NON;C;5
Gylfi Sigurdsson;;ISL;M;SWA TOT EVE DEX ENX NON;;4
Hermann Hreidarsson;;ISL;D;CRY PMT BRE ENX NON;;2
Granit Xhaka;;SUI;M;NON DEX ARS LEV SUN;;6
Xherdan Shaqiri;;SUI;F;BAY INT STO LIV OL MLS NON;C;6!
Yann Sommer;;SUI;G;DEX BAY INT NON;;4
Manuel Akanji;;SUI;D;BVB MCI INT NON;C;4
Stephan Lichtsteiner;;SUI;D;LIL LAZ JUV ARS DEX NON;;3
Philippe Senderos;;SUI;D;ARS MIL EVE FUL AVL VAL RAN NON MLS;;3!
Breel Embolo;;SUI;F;S04 DEX MON FRX NON;;3
David Alaba;;AUT;D;BAY RMA DEX;C;6
Marko Arnautovic;;AUT;F;NLX INT SVW STO WHU CHN ITX NON;;4
Marcel Sabitzer;;AUT;M;RBL BAY MUN BVB NON;;4
Christian Fuchs;;AUT;D;S04 LEI MLS DEX NON;;3
Paul Scharner;;AUT;D;WIG WBA HSV NON;;1
Giorgos Karagounis;;GRE;M;INT BEN FUL NON;E;2
Theodoros Zagorakis;;GRE;M;LEI ITX NON;E;2
Angelos Charisteas;;GRE;F;SVW AJA FEY LEV S04 DEX NON FRX;E;3!
Traianos Dellas;;GRE;D;ROM ENX ITX NON;E;1
Sokratis Papastathopoulos;sokratis;GRE;D;MIL SVW BVB ARS ITX BET NON;;4
Georgios Samaras;;GRE;F;NLX MCI CEL WBA NON;;3!
Kostas Tsimikas;;GRE;D;LIV ROM NON NLX;;3
Edin Dzeko;;BIH;F;WOB MCI ROM INT FEN FIO S04 NON;;6
Miralem Pjanic;;BIH;M;FRX OL ROM JUV BAR BES NON;;4
Asmir Begovic;;BIH;G;PMT STO CHE BOU MIL EVE QPR LEI;;3
Jan Oblak;;SVN;G;BEN ATM PTX;;6
Benjamin Sesko;;SVN;F;RBL MUN NON;;5
Samir Handanovic;;SVN;G;LAZ INT ITX NON;;4
Goran Pandev;;MKD;F;LAZ INT NAP GAL ITX;C;3
Dejan Savicevic;;MNE;F;MIL NON;C;3
Stevan Jovetic;;MNE;F;FIO MCI INT MON SEV DEX NON;;3
Marek Hamsik;;SVK;M;NAP CHN ITX TRX NON;;5
Martin Skrtel;;SVK;D;LIV FEN NON TRX;;4
Milan Skriniar;;SVK;D;INT PSG FEN ITX NON;;4
Khvicha Kvaratskhelia;kvara,kvaradona;GEO;F;NAP PSG NON;C;7
Giorgi Mamardashvili;;GEO;G;VAL LIV NON;;4
Georgi Kinkladze;;GEO;M;MCI AJA NON ENX;;3!
Henrikh Mkhitaryan;micki,mkhitaryan;ARM;M;BVB MUN ARS ROM INT NON;;5
Alexander Hleb;;BLR;M;DEX ARS BAR BIR NON WOB;;4
Lorik Cana;;ALB;D;PSG OM SUN GAL LAZ FRX;;2
Armando Broja;;ALB;F;CHE SOU FUL EVE BUR NLX;;2
Abdukodir Khusanov;khusanov;UZB;D;FRX MCI NON;;4
Nigel Reo-Coker;;ENG;M;WHU AVL BOL ENX MLS;;2
Chris Wood;;NZL;F;WBA LEI LEE BUR NEW NFO ENX;;4
Winston Reid;;NZL;D;WHU NON MLS ENX;;2`;
/* ---------- hand-tiered lists: "answer,alias,alias:points" ---------- */
const LISTS=[
{q:"Name a club that has won the European Cup or Champions League",k:"club",a:`real madrid,madrid:10|barcelona,barca,fc barcelona:10|liverpool:10|bayern munich,bayern:10|ac milan,milan:10|manchester united,man united,man utd:10|manchester city,man city:10|paris saint germain,psg:10|chelsea:30|inter milan,inter,internazionale:30|juventus,juve:30|ajax:30|nottingham forest,forest,notts forest:15|fc porto,porto:60|borussia dortmund,dortmund,bvb:60|celtic:60|benfica:60|aston villa,villa:60|marseille,om:85|feyenoord:85|hamburg,hamburger sv,hsv:85|psv eindhoven,psv:85|red star belgrade,red star:100|steaua bucharest,steaua,fcsb:100`},
{q:"Name a country that has hosted or co-hosted a men's World Cup",k:"country",a:`qatar:10|brazil:10|germany,west germany:10|usa,united states,america,us:10|south africa:15|russia:30|france:30|england:30|mexico:30|canada:30|italy:60|spain:60|argentina:60|japan:60|south korea,korea:60|uruguay:85|sweden:100|switzerland:100|chile:100`},
{q:"Name a country that has won the men's Euros",k:"country",a:`spain:10|france:10|germany,west germany:10|italy:10|portugal:30|netherlands,holland:60|greece:15|denmark:60|czechoslovakia,czech republic,czechia,slovakia:100|soviet union,ussr,russia:100`},
{q:"Name a manager who has won the Champions League or European Cup",k:"manager",a:`pep guardiola,guardiola,pep:10|carlo ancelotti,ancelotti:10|jose mourinho,mourinho:10|alex ferguson,ferguson,fergie,sir alex ferguson:10|jurgen klopp,klopp:10|zinedine zidane,zidane:10|luis enrique,enrique:30|thomas tuchel,tuchel:30|hansi flick,flick:30|roberto di matteo,di matteo:15|rafa benitez,benitez,rafael benitez:30|vicente del bosque,del bosque:60|frank rijkaard,rijkaard:60|jupp heynckes,heynckes:60|louis van gaal,van gaal:60|johan cruyff,cruyff:60|arrigo sacchi,sacchi:60|fabio capello,capello:60|marcello lippi,lippi:60|brian clough,clough:60|bob paisley,paisley:60|matt busby,busby,sir matt busby:60|jock stein,stein:60|ottmar hitzfeld,hitzfeld:85|guus hiddink,hiddink:85|giovanni trapattoni,trapattoni:85|rinus michels,michels:85|helenio herrera,herrera:85|joe fagan,fagan:85|ernst happel,happel:85|udo lattek,lattek:100|raymond goethals,goethals:100|tony barton,barton:100|artur jorge,jorge:100|stefan kovacs,kovacs:100|dettmar cramer,cramer:100|nereo rocco,rocco:100|bela guttmann,guttmann:100|miguel munoz,munoz:100|jose villalonga,villalonga:100|emerich jenei,jenei:100|ljupko petrovic,petrovic:100`},
{q:"Name a skill move, trick or type of kick",k:"trick",a:`nutmeg,nuts,panna,megs:10|stepover,step over,stepovers:10|bicycle kick,overhead kick,scissor kick,overhead:10|header,diving header:10|volley,half volley:10|free kick:10|penalty:10|rabona:30|panenka:15|rainbow flick,rainbow:30|cruyff turn,cruyff:30|chip,dink,lob:30|backheel,back heel:30|tap in:30|curler,curl,finesse shot:30|roulette,marseille turn,marseille roulette,maradona turn,maradona spin,360:30|elastico,flip flap:60|knuckleball,knuckle ball:60|scorpion kick,scorpion:60|trivela,outside of the boot,outside foot:60|drag back,dragback,ball roll:60|no look pass,no look:60|toe poke,toe punt,toe bash:60|rondo:85|la croqueta,croqueta:85|mcgeady spin,mcgeady:85|sombrero,sombrero flick,hat:85|body feint,feint,shoulder drop:60|fake shot,shot fake:60|heel to heel,heel flick:85|ronaldo chop,chop:60|around the world:60|berba spin,berbatov spin:85|puskas turn,puskas drag:100|seal dribble,seal:100|hocus pocus:100|bolasie flick:100|waka waka:100|folha seca,dead leaf,dry leaf:100|lambretta:100|la cuauhteminha,cuauhteminha,blanco hop,bunny hop:100|rulet:100|akka,akka 3000:100|gol olimpico,olimpico,olympic goal:100`},
{q:"Name a football club based in London",k:"club",a:`arsenal:10|chelsea:10|tottenham,spurs,tottenham hotspur:10|west ham,west ham united:10|crystal palace,palace:10|fulham:30|brentford:30|millwall:15|qpr,queens park rangers:30|charlton,charlton athletic:60|leyton orient,orient:60|afc wimbledon,wimbledon:60|barnet:85|bromley:85|sutton united,sutton:85|dagenham and redbridge,dagenham,dagenham & redbridge:85|wealdstone:85|dulwich hamlet,dulwich:100|welling united,welling:100|corinthian casuals,corinthian-casuals:100|cray wanderers:100|enfield town,enfield:100|hampton and richmond,hampton & richmond borough,hampton & richmond:100|haringey borough:100|tooting and mitcham,tooting & mitcham united,tooting & mitcham:100|clapton,clapton community,clapton cfc:100|hendon:100|cray valley,cray valley paper mills:100`},
{q:"Name a brand that has made football kits",k:"brand",a:`nike:10|adidas:10|puma:10|umbro:10|new balance:30|kappa:30|under armour,under armor:30|castore:30|hummel:15|macron:60|joma:60|reebok:60|lotto:60|jordan,air jordan:60|diadora:85|errea:85|le coq sportif:85|kelme:85|admiral:85|mizuno:85|asics:85|warrior:60|fila:85|uhlsport:100|jako:100|topper:100|penalty:100|burrda:100|bukta:100|carbrini:100|olympikus:100|marathon:100|o neills,oneills:100|legea:100|mitre:85|capelli,capelli sport:100|xara:100|nanque:100`},
{q:"Name a Brazilian club",k:"club",a:`flamengo:10|santos:10|corinthians:10|palmeiras:10|sao paulo:10|fluminense:30|botafogo:30|gremio:30|vasco da gama,vasco:30|internacional:60|cruzeiro:60|atletico mineiro:60|chapecoense:15|bahia:60|athletico paranaense,atletico paranaense:85|red bull bragantino,bragantino:85|fortaleza:85|ceara:85|vitoria:85|sport recife,sport:85|goias:85|coritiba:100|juventude:100|ponte preta:100|portuguesa:100|guarani:100|cuiaba:100|atletico goianiense:100|america mineiro:100|avai:100|figueirense:100|parana:100|criciuma:100|nautico:100|santa cruz:100|mirassol:85|remo:100|paysandu:100|sao caetano:100|santo andre:100|novorizontino:100`},
{q:"Name an Italian club",k:"club",a:`juventus,juve:10|ac milan,milan:10|inter milan,inter:10|roma,as roma:10|napoli:10|lazio:30|fiorentina:30|atalanta:30|parma:15|como:30|bologna:60|torino:60|sampdoria:60|genoa:60|udinese:60|cagliari:60|palermo:60|hellas verona,verona:85|lecce:85|sassuolo:85|empoli:85|monza:85|venezia:85|bari:85|brescia:85|salernitana:85|chievo,chievo verona:85|cremonese:85|pisa:85|spezia:100|frosinone:100|crotone:100|benevento:100|pescara:100|catania:100|siena:100|livorno:100|reggina:100|perugia:100|vicenza:100|cesena:100|piacenza:100|treviso:100|ancona:100|messina:100|avellino:100|foggia:100|modena:100|padova:100|ascoli:100|pro vercelli:100|spal:100|carpi:100|novara:100|ternana:100|cosenza:100|cittadella:100|sudtirol:100|mantova:100|catanzaro:100|juve stabia:100|reggiana:100`},
{q:"Name a German club",k:"club",a:`bayern munich,bayern:10|borussia dortmund,dortmund,bvb:10|bayer leverkusen,leverkusen:10|rb leipzig,leipzig:10|schalke,schalke 04:30|st pauli,fc st pauli,saint pauli:15|eintracht frankfurt,frankfurt:30|werder bremen,bremen:30|wolfsburg:30|hamburg,hsv,hamburger sv:30|stuttgart,vfb stuttgart:30|borussia monchengladbach,monchengladbach,gladbach:60|hertha berlin,hertha,hertha bsc:60|union berlin:60|hoffenheim:60|freiburg:60|mainz,mainz 05:60|koln,cologne,fc koln,fc cologne,koeln:60|augsburg:60|nurnberg,nuremberg:85|hannover,hannover 96,hanover:85|kaiserslautern:85|fortuna dusseldorf,dusseldorf:85|bochum:85|heidenheim:85|darmstadt:85|holstein kiel,kiel:85|1860 munich,1860:85|paderborn:100|greuther furth,furth,greuther fuerth:100|arminia bielefeld,bielefeld:100|hansa rostock,rostock:100|karlsruher,karlsruhe:100|duisburg:100|energie cottbus,cottbus:100|dynamo dresden,dresden:100|magdeburg:100|elversberg:100|ingolstadt:100|braunschweig,eintracht braunschweig:100|alemannia aachen,aachen:100|bayer uerdingen,uerdingen,kfc uerdingen:100|rot weiss essen,essen:100|carl zeiss jena,jena:100|regensburg,jahn regensburg:100|osnabruck:100|unterhaching:100|saarbrucken:100|munster,preussen munster:100|lokomotive leipzig:100|tasmania berlin:100|erzgebirge aue,aue:100|sandhausen:100|waldhof mannheim:100`},
{q:"Name a British club nicknamed after a bird",k:"club",a:`newcastle,newcastle united:10|crystal palace,palace:10|norwich,norwich city:10|brighton,brighton & hove albion,brighton and hove albion:10|sheffield wednesday,wednesday:30|cardiff,cardiff city:30|swansea,swansea city:30|bristol city:60|notts county:60|bradford,bradford city:60|west brom,west bromwich albion,wba:85|swindon,swindon town:85|torquay,torquay united:85|cheltenham,cheltenham town:85|altrincham:100|wimborne,wimborne town:100|chorley:100|ilkeston,ilkeston town:100`},
{q:"Name a nation that has played at a men's World Cup",k:"country",a:`brazil:10|argentina:10|france:10|germany,west germany:10|england:10|spain:10|portugal:10|italy:10|netherlands,holland:10|belgium:10|croatia:10|usa,united states,america:30|mexico:30|uruguay:30|japan:30|south korea,korea:30|morocco:30|switzerland:30|denmark:30|sweden:30|poland:30|senegal:30|ghana:30|nigeria:30|cameroon:30|colombia:30|australia:30|saudi arabia:30|qatar:30|canada:30|iceland:15|egypt:30|ivory coast,cote d ivoire:30|scotland:30|wales:30|ireland,republic of ireland:60|norway:60|turkey,turkiye:60|russia,soviet union,ussr:30|serbia,yugoslavia,serbia and montenegro:60|greece:60|ecuador:60|chile:60|paraguay:60|peru:60|costa rica:60|south africa:60|tunisia:60|algeria:60|iran:60|austria:60|hungary:60|czechia,czech republic,czechoslovakia:60|ukraine:60|romania:60|bulgaria:60|bosnia,bosnia and herzegovina,bosnia & herzegovina:60|northern ireland:85|slovenia:85|slovakia:85|new zealand:85|jamaica:85|honduras:85|panama:85|cape verde,cabo verde:60|curacao:60|uzbekistan:60|jordan:60|bolivia:85|china:85|togo:85|angola:85|trinidad and tobago,trinidad & tobago,trinidad:85|north korea:85|iraq:85|dr congo,zaire,congo,drc:85|haiti:85|israel:100|kuwait:100|uae,united arab emirates:100|el salvador:100|cuba:100|indonesia,dutch east indies:100`},
{q:"Name a women's international footballer, past or present",k:"player",a:`alexia putellas,putellas,alexia:10|aitana bonmati,bonmati,aitana:10|megan rapinoe,rapinoe:10|alex morgan,morgan:10|marta,marta vieira da silva:10|leah williamson,williamson:10|lauren james,james:10|alessia russo,russo:10|chloe kelly,kelly:30|lucy bronze,bronze:30|beth mead,mead:30|mia hamm,hamm:30|mary earps,earps:30|sam kerr,kerr:30|ella toone,toone:30|lauren hemp,hemp:30|keira walsh,walsh:30|michelle agyemang,agyemang:30|hannah hampton,hampton:30|carli lloyd,lloyd:30|hope solo,solo:30|ada hegerberg,hegerberg:60|abby wambach,wambach:60|vivianne miedema,miedema:60|trinity rodman,rodman:60|sophia smith,sophia wilson:60|mallory swanson,mallory pugh:60|jill scott,scott:15|kelly smith,smith:60|ellen white,white:60|alex scott:60|millie bright,bright:60|rachel daly,daly:60|georgia stanway,stanway:60|caroline graham hansen,graham hansen:60|salma paralluelo,paralluelo:60|jenni hermoso,hermoso:60|mariona caldentey,mariona,caldentey:60|irene paredes,paredes:85|cata coll,coll:85|wendie renard,renard:60|lieke martens,martens:85|khadija shaw,bunny shaw,shaw:60|pernille harder,harder:85|asisat oshoala,oshoala:85|christine sinclair,sinclair:85|birgit prinz,prinz:85|eugenie le sommer,le sommer:85|amandine henry,henry:85|kadidiatou diani,diani:85|alexandra popp,popp:85|lena oberdorf,oberdorf:85|guro reiten,reiten:85|frida maanum,maanum:100|stina blackstenius,blackstenius:85|fridolina rolfo,rolfo:85|homare sawa,sawa:85|formiga:85|cristiane:100|debinha:85|sissi:100|sun wen:100|michelle akers,akers:85|julie foudy,foudy:100|kristine lilly,lilly:100|julie ertz,ertz:85|crystal dunn,dunn:85|lindsey horan,horan,lindsey heaps:85|rose lavelle,lavelle:60|naomi girma,girma:60|fara williams,williams:85|eniola aluko,aluko:85|casey stoney,stoney:100|steph houghton,houghton:60|nikita parris,parris:85|katie mccabe,mccabe:60|denise o sullivan:100|caroline weir,weir:85|erin cuthbert,cuthbert:85|kim little,little:85|jess fishlock,fishlock:85|sophie ingle,ingle:100|barbra banda,banda:85|racheal kundananji,kundananji:100|temwa chawinga,chawinga:100|linda caicedo,caicedo:85|catalina usme,usme:100|charlyn corral,corral:100|jordyn huitema,huitema:100|jessie fleming,fleming:100|ashley lawrence,lawrence:100|steph catley,catley:85|caitlin foord,foord:85|ellie carpenter,carpenter:100|yui hasegawa,hasegawa:100|aoba fujino,fujino:100|ji so yun:100|jill roord,roord:100|danielle van de donk,van de donk:100|jackie groenen,groenen:100|tessa wullaert,wullaert:100|cristiana girelli,girelli:100|sofia cantore,cantore:100|kika nazareth,nazareth:100|jessica silva:100|ann katrin berger,berger:85|christiane endler,endler:85|vicky lopez:85|claudia pina,pina:85|esther gonzalez,esther:85|ona batlle,batlle:85|patri guijarro,patri,guijarro:85`},
{q:"Name a football stadium",k:"stadium",a:`old trafford:10|anfield:10|wembley,wembley stadium:10|camp nou,nou camp,spotify camp nou:10|santiago bernabeu,bernabeu:10|emirates,emirates stadium,the emirates:10|stamford bridge:10|etihad,etihad stadium,the etihad:10|san siro,giuseppe meazza:10|allianz arena,allianz:10|maracana:30|signal iduna park,westfalenstadion,signal iduna:30|parc des princes:30|st james park,st james' park:30|goodison park,goodison:30|villa park:30|celtic park,parkhead:30|tottenham hotspur stadium,tottenham stadium:30|highbury:30|white hart lane:30|london stadium,olympic stadium:30|azteca,estadio azteca:60|la bombonera,bombonera:15|ibrox:30|stadio olimpico,olimpico:60|metropolitano,wanda metropolitano:60|johan cruyff arena,johan cruijff arena,amsterdam arena:60|velodrome,stade velodrome:60|selhurst park:60|craven cottage:60|elland road:60|hillsborough:60|metlife stadium,metlife:60|lusail,lusail stadium:60|hampden park,hampden:60|st marys:60|molineux:60|stadium of light:60|portman road:60|the hawthorns,hawthorns:60|turf moor:60|king power stadium,king power:60|upton park,boleyn ground:60|hill dickinson stadium,bramley moore dock,hill dickinson:60|stade de france:60|estadio da luz,stadium of light lisbon,da luz:60|estadio do dragao,dragao:85|monumental,el monumental:60|mestalla:85|san mames:85|diego armando maradona stadium,san paolo,maradona stadium:60|de kuip,kuip:85|juventus stadium:60|veltins arena:85|the den,den:85|fratton park,fratton:85|ewood park:85|carrow road:85|bramall lane:85|the valley,valley:85|loftus road:85|the dell,dell:85|maine road:85|highfield road:100|filbert street:85|ayresome park:100|roker park:100|burnden park:100|boothferry park:100|kenilworth road:85|philips stadion:85|ataturk olympic stadium,ataturk:85|ali sami yen,rams park:85|soccer city,fnb stadium:85|luzhniki:85|puskas arena:85|aviva stadium,aviva:85|principality stadium,millennium stadium:60|riazor:100|stade louis ii,louis ii:100|marakana belgrade,rajko mitic:100|centenario,estadio centenario:100|nef stadium:100|estadio municipal de braga,braga stadium,the quarry:100|camille chamoun sports city stadium,camille chamoun:100|salt lake stadium:100|rungrado,rungrado 1st of may stadium:100|azadi,azadi stadium:100|red bull arena:85|rose bowl:60|tannadice,tannadice park:100|dens park:100|tynecastle:85|easter road:85|pittodrie:85|gayfield park,gayfield:100`},
{q:"Name a Spanish club",k:"club",a:`real madrid,madrid:10|barcelona,barca:10|atletico madrid,atletico,atleti:10|sevilla:10|valencia:30|athletic bilbao,athletic club,bilbao:30|villarreal:30|real betis,betis:30|real sociedad,sociedad:30|girona:30|rayo vallecano,rayo:15|getafe:60|espanyol:60|celta vigo,celta:60|mallorca,real mallorca:60|osasuna:60|deportivo la coruna,deportivo,la coruna,depor:60|malaga:60|levante:60|las palmas:60|alaves,deportivo alaves:60|real zaragoza,zaragoza:60|granada:60|cadiz:60|real valladolid,valladolid:60|almeria:60|leganes:60|eibar:60|elche:60|real oviedo,oviedo:85|sporting gijon,gijon:85|racing santander,santander:85|huesca:85|tenerife:85|cordoba:85|numancia:100|xerez:100|recreativo huelva,recreativo,huelva:100|hercules:100|real murcia,murcia:100|albacete:100|gimnastic,gimnastic tarragona,tarragona:100|burgos:100|castellon:100|ponferradina:100|mirandes:100|lugo:100|salamanca:100|compostela:100|logrones:100|extremadura:100|merida:100|lleida:100|alcorcon:100|cartagena:100|sabadell:100|real union:100|cultural leonesa:100|andorra,fc andorra:100|ceuta:100`},
{q:"Name a French club",k:"club",a:`paris saint germain,psg:10|marseille,om:10|lyon,ol:10|monaco:10|lille,losc:30|nice:30|lens:30|rennes:30|saint etienne,st etienne:60|bordeaux:60|nantes:60|montpellier:60|strasbourg:60|toulouse:60|reims:60|brest:60|auxerre:60|metz:60|lorient:60|angers:85|guingamp:15|le havre:85|caen:85|dijon:85|sochaux:85|bastia:85|nancy:85|paris fc:60|troyes:85|clermont,clermont foot:85|ajaccio,ac ajaccio:85|valenciennes:85|amiens:85|nimes:85|cannes:85|evian,evian thonon gaillard:100|le mans:100|sedan:100|grenoble:100|arles avignon,arles:100|istres:100|boulogne:100|gazelec ajaccio,gazelec:100|martigues:100|laval:100|rodez:100|pau:100|chateauroux:100|gueugnon:100|red star:100|toulon:100|calais:100|niort:100|annecy:100|dunkerque,dunkirk:100|les herbiers:100|quevilly:100`},
{q:"Name a Dutch club",k:"club",a:`ajax:10|psv,psv eindhoven:10|feyenoord:10|az alkmaar,az:30|fc twente,twente:30|fc utrecht,utrecht:30|vitesse,vitesse arnhem:60|heerenveen,sc heerenveen:60|groningen:60|sparta rotterdam,sparta:60|nec nijmegen,nec,nijmegen:60|fortuna sittard,sittard:85|ado den haag,den haag:85|heracles,heracles almelo:85|willem ii,willem 2:85|rkc waalwijk,waalwijk,rkc:85|go ahead eagles:15|excelsior:85|nac breda,nac,breda:85|pec zwolle,zwolle:85|roda jc,roda:85|fc volendam,volendam:85|cambuur:100|vvv venlo,venlo,vvv:100|de graafschap:100|fc emmen,emmen:100|almere city,almere:100|telstar:100|fc den bosch,den bosch:100|fc dordrecht,dordrecht:100|helmond sport,helmond:100|top oss,oss:100|mvv maastricht,mvv,maastricht:100|fc eindhoven,eindhoven:100|haarlem:100|katwijk:100|ijsselmeervogels:100`},
{q:"Name a Scottish club",k:"club",a:`celtic:10|rangers,glasgow rangers:10|aberdeen:10|hearts,heart of midlothian:10|hibernian,hibs:30|dundee united:30|dundee:30|st mirren:60|motherwell:60|kilmarnock:60|st johnstone:60|ross county:60|livingston:60|inverness caledonian thistle,inverness:60|partick thistle,partick:60|falkirk:60|hamilton academical,hamilton:85|queen of the south:15|raith rovers,raith:85|dunfermline,dunfermline athletic:85|greenock morton,morton:85|ayr united,ayr:85|airdrieonians,airdrie:85|queens park,queen s park:85|gretna:85|arbroath:85|cove rangers:100|east fife:100|forfar,forfar athletic:100|brechin,brechin city:100|montrose:100|peterhead:100|elgin,elgin city:100|stirling albion,stirling:100|alloa,alloa athletic:100|cowdenbeath:100|clyde:85|dumbarton:100|stenhousemuir:100|annan,annan athletic:100|stranraer:100|albion rovers:100|berwick rangers,berwick:100|east stirlingshire:100|kelty hearts:100|spartans:100|bonnyrigg rose:100|edinburgh city:100|clydebank:100`},
{q:"Name an MLS club, past or present",k:"club",a:`inter miami,miami:10|la galaxy,galaxy:10|lafc,los angeles fc:10|new york city fc,new york city,nycfc:30|new york red bulls,red bulls,metrostars:30|seattle sounders,seattle,sounders:30|atlanta united,atlanta:30|toronto fc,toronto:30|chicago fire,chicago:30|orlando city,orlando:30|portland timbers,portland,timbers:60|columbus crew,columbus:60|dc united,d c united:60|philadelphia union,philadelphia:60|new england revolution,new england:60|fc dallas,dallas,dallas burn:60|houston dynamo,houston:60|sporting kansas city,kansas city,kansas city wizards:60|vancouver whitecaps,vancouver:60|montreal,cf montreal,montreal impact:60|san jose earthquakes,san jose:60|fc cincinnati,cincinnati:60|austin fc,austin:60|charlotte fc,charlotte:60|nashville sc,nashville:60|minnesota united,minnesota:60|real salt lake,salt lake:15|colorado rapids,colorado:85|st louis city,st louis:85|san diego fc,san diego:60|chivas usa:100|tampa bay mutiny,tampa bay:100|miami fusion:100`},
{q:"Name a Saudi Arabian club",k:"club",a:`al nassr,nassr:10|al hilal,hilal:10|al ittihad,ittihad:10|al ahli,ahli:10|al ettifaq,ettifaq:30|al shabab,shabab:60|al qadsiah,al qadisiyah,qadsiah:60|neom,neom sc:60|al taawoun,taawoun:85|al fateh,fateh:85|al raed,raed:85|al fayha,fayha:85|damac:85|al khaleej,khaleej:100|al wehda,wehda:100|al riyadh:100|abha:100|al okhdood,okhdood:100|al tai,al taee:100|al hazem,hazem:100|al batin,batin:100|al orobah,orobah:100|al najma,najma:100|al adalah:100|al faisaly,faisaly:100|ohod:100`},
{q:"Name an Argentine club",k:"club",a:`boca juniors,boca:10|river plate,river:10|racing club,racing:30|independiente:30|san lorenzo:30|newell s old boys,newells old boys,newells:30|estudiantes,estudiantes de la plata:60|velez sarsfield,velez:60|rosario central:60|argentinos juniors:60|lanus:60|banfield:85|huracan:85|talleres,talleres de cordoba:85|gimnasia la plata,gimnasia:85|godoy cruz:85|defensa y justicia:85|colon,colon de santa fe:85|union,union de santa fe:85|belgrano:85|arsenal de sarandi,arsenal sarandi:15|tigre:85|platense:85|quilmes:100|atletico tucuman,tucuman:100|central cordoba:100|barracas central,barracas:100|instituto:100|sarmiento:100|ferro carril oeste,ferro:100|chacarita juniors,chacarita:100|all boys:100|aldosivi:100|patronato:100|olimpo:100|nueva chicago:100|almirante brown:100|deportivo riestra,riestra:100|san martin de tucuman,san martin de san juan:100|temperley:100|los andes:100`},
{q:"Name a Turkish club",k:"club",a:`galatasaray:10|fenerbahce:10|besiktas:10|trabzonspor:30|istanbul basaksehir,basaksehir:30|bursaspor:60|antalyaspor:60|konyaspor:60|sivasspor:60|kayserispor:60|alanyaspor:60|kasimpasa:60|rizespor,caykur rizespor:85|gaziantep,gaziantepspor:85|genclerbirligi:85|goztepe:60|samsunspor:85|adana demirspor:85|ankaragucu:85|eskisehirspor:85|denizlispor:100|hatayspor:85|fatih karagumruk,karagumruk:85|malatyaspor,yeni malatyaspor:100|akhisar,akhisarspor:100|kocaelispor:85|eyupspor:85|pendikspor:100|umraniyespor:100|giresunspor:100|istanbulspor:100|altay:100|adanaspor:100|bodrum,bodrum fk,bodrumspor:100|sariyer:100|zonguldakspor:100|mersin idmanyurdu:100|manisaspor:100|orduspor:100|karabukspor:100|elazigspor:100|bucaspor:100|diyarbakirspor:100|amedspor:100`},
{q:"Name a Portuguese club",k:"club",a:`benfica:10|porto,fc porto:10|sporting,sporting cp,sporting lisbon:10|braga,sporting braga:10|vitoria guimaraes,guimaraes,vitoria sc:30|boavista:30|maritimo:60|rio ave:60|belenenses:60|famalicao:60|estoril:60|gil vicente:60|santa clara:60|nacional:60|pacos de ferreira:60|vitoria setubal,setubal:85|portimonense:85|moreirense:85|casa pia:85|academica,academica coimbra:85|arouca:85|tondela:85|estrela amadora,estrela da amadora:85|farense:85|chaves,desportivo chaves:85|vizela:85|beira mar:100|leiria,uniao leiria:100|naval:100|feirense:100|aves,desportivo aves:100|salgueiros:100|campomaiorense:100|varzim:100|olhanense:100|penafiel:100|leixoes:100|alverca:100|mafra:100|torreense:100|barreirense:100|cuf:100`},
{q:"Name an African nation that has played at a men's World Cup",k:"country",a:`morocco:10|senegal:10|nigeria:10|ghana:10|cameroon:10|egypt:10|ivory coast,cote d ivoire:30|south africa:30|algeria:30|tunisia:30|togo:60|cape verde,cabo verde:60|angola:85|dr congo,zaire,congo,drc:100`},
{q:"Name a country that has won the Africa Cup of Nations",k:"country",a:`egypt:10|nigeria:10|senegal:10|ivory coast,cote d ivoire:10|cameroon:10|algeria:30|ghana:30|morocco:30|zambia:15|south africa:60|tunisia:60|dr congo,zaire,drc,congo kinshasa:85|sudan:100|ethiopia:100|congo,republic of congo,congo brazzaville:100`},
{q:"Name a permanent or caretaker England men's manager",k:"manager",a:`gareth southgate,southgate:10|thomas tuchel,tuchel:10|roy hodgson,hodgson:10|fabio capello,capello:10|sven goran eriksson,eriksson,sven:10|steve mcclaren,mcclaren:30|sam allardyce,allardyce,big sam:15|kevin keegan,keegan:30|glenn hoddle,hoddle:30|terry venables,venables:30|bobby robson,robson:30|alf ramsey,ramsey:30|graham taylor,taylor:60|lee carsley,carsley:60|ron greenwood,greenwood:85|don revie,revie:85|stuart pearce,pearce:85|peter taylor:100|howard wilkinson,wilkinson:100|joe mercer,mercer:100|walter winterbottom,winterbottom:100`},
{q:"Name a Manchester United manager, caretakers included",k:"manager",a:`alex ferguson,ferguson,fergie,sir alex,sir alex ferguson:10|ruben amorim,amorim:10|erik ten hag,ten hag:10|jose mourinho,mourinho:10|ole gunnar solskjaer,solskjaer,ole:10|david moyes,moyes:30|louis van gaal,van gaal:30|ralf rangnick,rangnick:30|michael carrick,carrick:30|matt busby,busby,sir matt busby:30|ryan giggs,giggs:60|ruud van nistelrooy,van nistelrooy:60|ron atkinson,atkinson:60|tommy docherty,docherty:85|dave sexton,sexton:85|darren fletcher,fletcher:85|frank o farrell:100|wilf mcguinness,mcguinness:100|jimmy murphy,murphy:100|ernest mangnall,mangnall:100|scott duncan:100|walter crickmer,crickmer:100|herbert bamlett,bamlett:100|jack robson:100|john chapman,chapman:100`},
{q:"Name a Chelsea men's manager since 1990, caretakers included",k:"manager",a:`jose mourinho,mourinho:10|thomas tuchel,tuchel:10|antonio conte,conte:10|carlo ancelotti,ancelotti:10|frank lampard,lampard:10|enzo maresca,maresca:10|mauricio pochettino,pochettino:30|roberto di matteo,di matteo:30|maurizio sarri,sarri:30|graham potter,potter:15|rafa benitez,rafael benitez,benitez:30|guus hiddink,hiddink:60|claudio ranieri,ranieri:60|ruud gullit,gullit:60|gianluca vialli,vialli:60|glenn hoddle,hoddle:60|andre villas boas,villas boas,avb:60|liam rosenior,rosenior:60|luiz felipe scolari,scolari:60|avram grant,grant:60|david webb,webb:100|ian porterfield,porterfield:100|bobby campbell,campbell:100|bruno saltor,bruno:100|steve holland,holland:100|calum mcfarlane,mcfarlane:100|ray wilkins,wilkins:100|graham rix,rix:100`},
{q:"Name a British club with United in its name",k:"club",a:`manchester united,man united,man utd:10|newcastle united,newcastle:10|west ham united,west ham:10|leeds united,leeds:10|sheffield united:10|dundee united:30|oxford united,oxford:30|peterborough united,peterborough:60|colchester united,colchester:60|cambridge united,cambridge:60|rotherham united,rotherham:60|carlisle united,carlisle:60|hereford united,hereford:60|scunthorpe united,scunthorpe:60|southend united,southend:60|torquay united,torquay:60|sutton united,sutton:85|ebbsfleet united,ebbsfleet:85|ayr united,ayr:85|boston united,boston:85|hartlepool united,hartlepool:60|maidenhead united,maidenhead:100|welling united,welling:100|basford united,basford:100|eastbourne united:100|maidstone united,maidstone:85`},
{q:"Name a British club with City in its name",k:"club",a:`manchester city,man city:10|leicester city,leicester:10|birmingham city,birmingham:10|norwich city,norwich:10|stoke city,stoke:10|cardiff city,cardiff:10|swansea city,swansea:10|hull city,hull:10|bristol city:30|coventry city,coventry:30|exeter city,exeter:60|bradford city,bradford:60|lincoln city,lincoln:60|york city,york:60|salford city,salford:60|elgin city,elgin:85|brechin city,brechin:85|worcester city,worcester:100|bath city,bath:85|chelmsford city,chelmsford:85|gloucester city,gloucester:85|oxford city:85|edinburgh city:100|st albans city,st albans:85|truro city,truro:85|lancaster city,lancaster:100|durham city,durham:100|ely city,ely:100|wells city,wells:100|bangor city,bangor:100|chester city,chester:85|derry city,derry:85|winchester city,winchester:100`},
{q:"Name a position or role on the pitch",k:"role",a:`goalkeeper,keeper,goalie,gk:10|striker,st:10|winger,left winger,right winger:10|centre back,center back,cb:10|left back,right back,full back,fullback:10|midfielder,central midfielder,centre midfielder,cm:10|defender:10|attacker,forward:10|false nine,false 9:15|number 10,number ten,ten:30|wing back,wingback:30|holding midfielder,defensive midfielder,cdm,dm:30|attacking midfielder,cam:30|box to box midfielder,box to box:30|centre forward,center forward,cf:30|second striker,support striker:60|sweeper keeper:60|sweeper,libero:60|playmaker:60|inverted winger:60|inverted full back,inverted fullback,inverted wing back:60|target man:60|poacher,fox in the box:60|regista,deep lying playmaker:85|anchor man,anchor:85|ball winning midfielder,ball winner,destroyer:85|inside forward:85|wide midfielder,left midfielder,right midfielder:60|ball playing defender:85|stopper:85|trequartista:85|mezzala:85|raumdeuter:85|enganche:100|segundo volante:100|carrilero:100|shadow striker:85|half back:100|wing half:100|inside left,inside right:100|outside left,outside right:100|fantasista:100|water carrier:100|pressing forward,defensive forward:100|super sub,supersub,substitute:85`},
{q:"Name a city or area that hosted 2026 World Cup games",k:"city",a:`new york,new jersey,new york new jersey,east rutherford:10|los angeles,la,inglewood:10|miami,miami gardens:10|mexico city:10|toronto:10|dallas,arlington:30|atlanta:30|boston,foxborough:30|vancouver:30|seattle:30|houston:60|philadelphia:60|san francisco,san francisco bay area,santa clara,bay area:60|kansas city:60|guadalajara,zapopan:85|monterrey,guadalupe:85`},
{q:"Name a football film, documentary or TV series",k:"title",a:`ted lasso:10|goal,goal the dream begins:10|bend it like beckham:10|all or nothing,all or nothing arsenal,all or nothing manchester city,all or nothing tottenham:30|sunderland til i die:30|welcome to wrexham:10|the damned united,damned united:60|escape to victory,victory:60|green street,green street hooligans,hooligans:30|the football factory,football factory:60|shaolin soccer:15|shes the man:30|mean machine:60|captain tsubasa:30|blue lock:30|inazuma eleven:60|the two escobars:85|diego maradona:60|beckham:30|kicking and screaming:60|next goal wins:60|fever pitch:60|footballers wives:60|dream team:60|the keeper:85|offside:100|looking for eric:85|pele birth of a legend,pele:60|the beautiful game:60|there s only one jimmy grimble,jimmy grimble,theres only one jimmy grimble:85|when saturday comes:100|gregorys girl:100|mike bassett england manager,mike bassett:85|the english game:60|la mano de dios,the hand of god:100|giants of brazil:100|hero:100|renegades:100|the class of 92,class of 92:60|bobby robson more than a manager:100|soul in the game:100|air bud world pup:100|the big green:100|ladybugs:100|puerta 7:100|apache:100|zidane a 21st century portrait:100|early man:85`},
{q:"Name a football video game or series",k:"game",a:`fifa:10|ea fc,ea sports fc,fc 26,fc 25,fc 24:10|pes,pro evolution soccer,pro evo:10|efootball,e football:10|football manager,fm:10|fifa street:30|rocket league:15|dream league soccer,dls:30|championship manager:60|top eleven:60|score hero,score hero 2:60|head soccer,big head football:60|fifa mobile,fc mobile:30|sensible soccer:60|winning eleven:60|super mario strikers,mario strikers:60|international superstar soccer,iss:85|captain tsubasa rise of new champions,captain tsubasa:60|retro goal:85|new star soccer:85|inazuma eleven:85|rematch:60|fifa manager:85|sega soccer slam:100|red card,redcard:100|kick off:100|actua soccer:100|this is football:100|ucl,uefa champions league:85|lma manager:85|premier manager:100|virtua striker:100|goal,goal football:100|mini football:85|soccer stars:60|soccer kid:100|libero grande:100|emlyn hughes international soccer:100|pele s soccer:100|nintendo world cup:100|soccer manager:60|osm,online soccer manager:60|ufl:85|tiny football:100`},
{q:"Name a World Cup mascot",k:"mascot",a:`laeeb,la eeb:10|zabivaka:30|fuleco:30|zakumi:30|world cup willie,willie:60|footix:60|goleo,goleo vi:60|naranjito:60|clutch:30|zayu:30|maple:30|striker:85|ciao:85|pique:85|juanito:100|gauchito:100|tip and tap,tip,tap:100|ato,kaz,nik,ato kaz and nik,spheriks:100`},
{q:"Name a Real Madrid manager since 1990",k:"manager",a:`zinedine zidane,zidane:10|carlo ancelotti,ancelotti:10|jose mourinho,mourinho:10|xabi alonso,alonso:10|alvaro arbeloa,arbeloa:30|rafa benitez,rafael benitez,benitez:30|vicente del bosque,del bosque:30|fabio capello,capello:30|julen lopetegui,lopetegui:15|santiago solari,solari:60|manuel pellegrini,pellegrini:60|bernd schuster,schuster:60|juande ramos,ramos:60|guus hiddink,hiddink:60|jupp heynckes,heynckes:60|carlos queiroz,queiroz:60|jorge valdano,valdano:85|john toshack,toshack:85|vanderlei luxemburgo,luxemburgo:85|alfredo di stefano,di stefano:85|jose antonio camacho,camacho:85|mariano garcia remon,garcia remon:100|juan ramon lopez caro,lopez caro:100|arsenio iglesias,arsenio:100|radomir antic,antic:100|leo beenhakker,beenhakker:100|benito floro,floro:100`},
{q:"Name a Premier League Golden Boot winner",k:"player",a:`mohamed salah,salah:10|harry kane,kane:10|erling haaland,haaland:10|thierry henry,henry:10|alan shearer,shearer:10|cristiano ronaldo,ronaldo:10|didier drogba,drogba:30|robin van persie,van persie:30|luis suarez,suarez:30|sergio aguero,aguero:30|michael owen,owen:30|jamie vardy,vardy:30|son heung min,son,heung min son:30|sadio mane,mane:30|pierre emerick aubameyang,aubameyang:30|ruud van nistelrooy,van nistelrooy:60|jimmy floyd hasselbaink,hasselbaink:60|nicolas anelka,anelka:60|carlos tevez,tevez:60|dimitar berbatov,berbatov:60|andy cole,andrew cole:60|teddy sheringham,sheringham:85|dwight yorke,yorke:85|kevin phillips,phillips:85|chris sutton,sutton:100|dion dublin,dublin:100`},
{q:"Name a country that has won the men's World Cup",k:"country",a:`brazil:10|argentina:10|germany,west germany:10|france:10|italy:10|spain:30|england:30|uruguay:60`},
{q:"Name a club that has won the Premier League",k:"club",a:`manchester united,man united,man utd:10|manchester city,man city:10|chelsea:10|arsenal:10|liverpool:10|leicester city,leicester:30|blackburn rovers,blackburn:85`},
{q:"Name a club that has won La Liga",k:"club",a:`real madrid,madrid:10|barcelona,barca:10|atletico madrid,atletico:10|valencia:30|athletic bilbao,athletic club,bilbao:60|real sociedad,sociedad:60|deportivo la coruna,deportivo,depor:85|sevilla:85|real betis,betis:100`},
{q:"Name a club that has won Serie A",k:"club",a:`juventus,juve:10|inter milan,inter:10|ac milan,milan:10|napoli:10|roma:30|lazio:30|fiorentina:60|torino:60|bologna:85|genoa:85|sampdoria:85|cagliari:85|hellas verona,verona:100|pro vercelli:100|casale:100|novese:100`},
{q:"Name a club that has won the Bundesliga",k:"club",a:`bayern munich,bayern:10|borussia dortmund,dortmund,bvb:10|bayer leverkusen,leverkusen:30|wolfsburg:60|vfb stuttgart,stuttgart:60|werder bremen,bremen:60|hamburg,hamburger sv,hsv:60|borussia monchengladbach,monchengladbach,gladbach:60|kaiserslautern:85|koln,cologne,fc koln:85|nurnberg,nuremberg:85|1860 munich,1860:100|eintracht braunschweig,braunschweig:100`},
{q:"Name a country that has won the Copa America",k:"country",a:`argentina:10|brazil:10|uruguay:10|chile:30|colombia:60|paraguay:60|peru:60|bolivia:85`},
{q:"Name a men's Ballon d'Or winner",k:"player",a:`lionel messi,messi:10|cristiano ronaldo,ronaldo:10|luka modric,modric:10|karim benzema,benzema:10|rodri:30|ousmane dembele,dembele:30|kaka:30|ronaldinho:30|zinedine zidane,zidane:30|ronaldo nazario,r9:30|fabio cannavaro,cannavaro:60|andriy shevchenko,shevchenko:60|pavel nedved,nedved:60|michael owen,owen:60|luis figo,figo:60|rivaldo:60|george weah,weah:60|roberto baggio,baggio:60|marco van basten,van basten:60|ruud gullit,gullit:60|michel platini,platini:60|johan cruyff,cruyff:60|franz beckenbauer,beckenbauer:60|matthias sammer,sammer:85|jean pierre papin,papin:85|lothar matthaus,matthaus:85|paolo rossi,rossi:85|gerd muller:85|karl heinz rummenigge,rummenigge:85|kevin keegan,keegan:85|eusebio:85|george best,best:85|bobby charlton,charlton:85|denis law,law:85|alfredo di stefano,di stefano:85|stanley matthews,matthews:85|lev yashin,yashin:85|hristo stoichkov,stoichkov:85|igor belanov,belanov:100|oleg blokhin,blokhin:100|allan simonsen,simonsen:100|josef masopust,masopust:100|omar sivori,sivori:100|raymond kopa,kopa:100|florian albert,albert:100|luis suarez miramontes,suarez miramontes:100`},
{q:"Name a football trophy or competition",k:"trophy",a:`champions league,ucl,european cup:10|world cup:10|premier league:10|fa cup:10|euros,european championship:10|ballon d or:10|copa america:30|europa league,uefa cup:30|league cup,carabao cup,efl cup:30|la liga:30|serie a:30|bundesliga:30|club world cup:30|copa del rey:30|community shield:60|conference league:60|nations league:60|super cup,uefa super cup:60|africa cup of nations,afcon:60|golden boot:60|copa libertadores,libertadores:60|coppa italia:60|dfb pokal:60|coupe de france:85|scottish cup:85|gold cup:85|asian cup:85|puskas award:85|cup winners cup:85|confederations cup:85|copa sudamericana:85|intertoto cup:100|fairs cup:100|gulf cup:100|arab cup:100|kirin cup:100|trofeo santiago bernabeu:100|joan gamper trophy,gamper:100|emirates cup:100|audi cup:100|recopa sudamericana:100|tournoi de france:100|umbro cup:100`},
{q:"Name a football referee, past or present",k:"ref",a:`pierluigi collina,collina:10|howard webb,webb:10|mike dean,dean:10|anthony taylor:30|michael oliver,oliver:30|mark clattenburg,clattenburg:30|graham poll,poll:30|martin atkinson:60|szymon marciniak,marciniak:60|stephanie frappart,frappart:60|felix brych,brych:60|bjorn kuipers,kuipers:60|daniele orsato,orsato:60|cuneyt cakir,cakir:60|mateu lahoz,lahoz:60|clement turpin,turpin:60|nestor pitana,pitana:60|uriah rennie,rennie:85|jeff winter:85|dermot gallagher,gallagher:85|mark halsey,halsey:85|rob styles,styles:85|chris foy:85|phil dowd,dowd:85|kevin friend:85|jon moss:85|paul tierney,tierney:85|simon hooper,hooper:85|craig pawson,pawson:85|stuart attwell,attwell:85|david elleray,elleray:100|byron moreno,moreno:100|kim milton nielsen,milton nielsen:100|ali bin nasser,bin nasser:100|ravshan irmatov,irmatov:100|jack taylor:100|massimo busacca,busacca:100|viktor kassai,kassai:100`},
{q:"Name a club that has played in the Premier League",k:"club",a:`arsenal:10|chelsea:10|liverpool:10|manchester united,man united,man utd:10|manchester city,man city:10|tottenham,spurs:10|everton:10|newcastle,newcastle united:10|west ham:10|aston villa,villa:10|leeds,leeds united:30|leicester,leicester city:30|southampton:30|crystal palace,palace:30|wolves,wolverhampton:30|brighton:30|fulham:30|brentford:30|bournemouth:30|nottingham forest,forest:30|sunderland:30|burnley:30|watford:30|norwich:30|stoke:30|west brom:30|middlesbrough:30|blackburn:30|bolton:30|wigan:30|portsmouth:30|hull:30|swansea:30|luton:30|sheffield united:30|ipswich:60|qpr:60|reading:60|birmingham:60|derby:60|charlton:60|coventry:60|sheffield wednesday:60|wimbledon:85|cardiff:60|huddersfield:60|blackpool:60|bradford:85|oldham:85|barnsley:85|swindon:100`},
{q:"Name a Liverpool manager, caretakers included",k:"manager",a:`jurgen klopp,klopp:10|arne slot,slot:10|bill shankly,shankly:10|kenny dalglish,dalglish:10|rafa benitez,rafael benitez,benitez:10|brendan rodgers,rodgers:10|bob paisley,paisley:30|gerard houllier,houllier:30|roy hodgson,hodgson:30|graeme souness,souness:30|joe fagan,fagan:60|roy evans,evans:60|ronnie moran,moran:85|phil taylor:100|don welsh,welsh:100|george kay,kay:100|tom watson:100|matt mcqueen,mcqueen:100|david ashworth,ashworth:100|george patterson:100`},
{q:"Name an Arsenal manager since 1980, caretakers included",k:"manager",a:`arsene wenger,wenger:10|mikel arteta,arteta:10|unai emery,emery:10|george graham,graham:30|terry neill,neill:60|don howe,howe:60|bruce rioch,rioch:60|freddie ljungberg,ljungberg:60|stewart houston,houston:85|pat rice,rice:85`},
{q:"Name a country that has played in a men's World Cup final",k:"country",a:`brazil:10|argentina:10|germany,west germany:10|france:10|italy:10|netherlands,holland:30|spain:30|england:30|croatia:30|uruguay:60|hungary:60|czechoslovakia:85|sweden:85`},
{q:"Name a men's World Cup top scorer (Golden Boot)",k:"player",a:`kylian mbappe,mbappe:10|harry kane,kane:10|james rodriguez,james:30|thomas muller:30|miroslav klose,klose:30|ronaldo nazario,ronaldo,r9:30|davor suker,suker:60|gary lineker,lineker:60|salvatore schillaci,schillaci,toto schillaci:60|paolo rossi,rossi:60|mario kempes,kempes:60|eusebio:60|gerd muller:60|hristo stoichkov,stoichkov:85|oleg salenko,salenko:100|grzegorz lato,lato:100|just fontaine,fontaine:85|sandor kocsis,kocsis:100|ademir:100|garrincha:85|vava:100|leonidas:100|oldrich nejedly,nejedly:100|guillermo stabile,stabile:100|florian albert:100|drazan jerkovic,jerkovic:100|valentin ivanov:100`},
{q:"Name a club that has won the Copa Libertadores",k:"club",a:`boca juniors,boca:10|river plate,river:10|flamengo:10|palmeiras:10|santos:10|sao paulo:30|independiente:30|corinthians:30|gremio:30|fluminense:30|botafogo:30|penarol:60|nacional:60|estudiantes:60|internacional:60|cruzeiro:60|atletico mineiro:60|vasco da gama,vasco:60|olimpia:60|colo colo:85|atletico nacional:85|velez sarsfield,velez:85|racing club,racing:85|san lorenzo:85|argentinos juniors:85|ldu quito,liga de quito:85|once caldas:100`},
{q:"Name an Italian goalkeeper, past or present",k:"player",a:`gianluigi buffon,buffon:10|gianluigi donnarumma,donnarumma:10|dino zoff,zoff:30|walter zenga,zenga:30|guglielmo vicario,vicario:30|alex meret,meret:60|angelo peruzzi,peruzzi:60|francesco toldo,toldo:60|gianluca pagliuca,pagliuca:60|salvatore sirigu,sirigu:60|mattia perin,perin:60|marco carnesecchi,carnesecchi:85|christian abbiati,abbiati:85|federico marchetti,marchetti:85|morgan de sanctis,de sanctis:85|emiliano viviano,viviano:85|marco amelia,amelia:85|ivan provedel,provedel:85|wladimiro falcone,falcone:100|luca marchegiani,marchegiani:100|stefano tacconi,tacconi:100|enrico albertosi,albertosi:100|giovanni galli:100|pierluigi pizzaballa:100`},
{q:"Name a Portuguese manager",k:"manager",a:`jose mourinho,mourinho:10|ruben amorim,amorim:10|nuno espirito santo,nuno:10|marco silva:30|andre villas boas,villas boas,avb:30|fernando santos:30|carlos queiroz,queiroz:30|sergio conceicao,conceicao:60|paulo fonseca,fonseca:60|leonardo jardim,jardim:60|abel ferreira:60|bruno lage,lage:60|vitor pereira:60|paulo bento,bento:85|jorge jesus:60|luis castro:85|pedro martins:100|artur jorge:100|manuel jose:100|jesualdo ferreira:100|toni:100`},
{q:"Name a Spanish manager",k:"manager",a:`pep guardiola,guardiola:10|xabi alonso,alonso:10|mikel arteta,arteta:10|luis enrique,enrique:10|unai emery,emery:10|rafa benitez,benitez:30|vicente del bosque,del bosque:30|julen lopetegui,lopetegui:30|andoni iraola,iraola:30|roberto martinez,martinez:30|luis de la fuente,de la fuente:60|quique setien,setien:60|imanol alguacil,alguacil:60|marcelino:60|xavi hernandez,xavi:30|ernesto valverde,valverde:60|juande ramos:60|michel:60|luis aragones,aragones:60|javier clemente,clemente:85|jose antonio camacho,camacho:85|quique sanchez flores,sanchez flores:60|pepe mel:85|francisco javier garcia pimienta,garcia pimienta:100|vicente moreno:100`},
{q:"Name a football boot model or range",k:"boot",a:`mercurial:10|predator:10|copa,copa mundial:10|phantom:30|tiempo:30|future:30|f50:30|superfly:30|vapor:30|x:60|total 90,t90:60|hypervenom:60|magista:60|nemeziz:60|ultra:60|king,puma king:60|ace:85|evopower:85|morelia:85|tekela:85|adipure:85|evospeed:85|ctr360:85|elastico:100|ghosted:100|crazyfast:85|furon:100|vizari:100|monarcal:100|alpha:100`},
{q:"Name a club with Athletic or Atletico in its name",k:"club",a:`atletico madrid,atleti:10|athletic bilbao,athletic club:10|charlton athletic,charlton:10|wigan athletic,wigan:30|oldham athletic,oldham:30|atletico mineiro:30|atletico nacional:60|dunfermline athletic,dunfermline:60|athletico paranaense,atletico paranaense:60|atletico tucuman:85|forfar athletic,forfar:85|alloa athletic,alloa:85|atletico san luis:85|atletico goianiense:85|atletico ottawa:100`},
{q:"Name a CONMEBOL nation",k:"country",a:`brazil:10|argentina:10|uruguay:10|colombia:10|chile:30|ecuador:30|paraguay:30|peru:30|venezuela:60|bolivia:60`},
{q:"Name a Lebanese football club",k:"club",a:`nejmeh:10|al ansar,ansar:10|al ahed,ahed:10|safa,safa sc:30|racing beirut,racing club beirut:30|homenetmen,homenetmen beirut:60|sagesse,hekmeh:60|tripoli sc,tripoli:60|shabab al sahel:60|bourj,bourj fc:85|akhaa ahli aley,ahli aley:85|salam zgharta:85|tadamon sour:85|homenmen:85|al mabarra,mabarra:100|shabab al ghazieh:100|al ahli saida:100|egtmaaey tripoli:100`},
{q:"Name a stadium that has hosted a men's World Cup final",k:"stadium",a:`wembley:10|maracana:10|lusail:10|luzhniki:30|soccer city,fnb stadium:30|stade de france:30|azteca,estadio azteca:30|rose bowl:30|metlife,metlife stadium:30|olympiastadion,olympic stadium berlin:60|yokohama,international stadium yokohama,nissan stadium:60|santiago bernabeu,bernabeu:60|stadio olimpico,olimpico:60|estadio monumental,monumental:60|olympiastadion munich:85|rasunda:100|wankdorf:100|stade olympique de colombes,colombes:100|centenario,estadio centenario:100|stadio nazionale pnf:100`},
{q:"Name a famous football derby or rivalry",k:"derby",a:`el clasico,clasico:10|north london derby:10|manchester derby:10|merseyside derby:10|old firm,old firm derby:10|superclasico:30|derby della madonnina,milan derby:30|der klassiker,klassiker:30|revierderby:60|le classique:60|derby della capitale,rome derby:60|madrid derby,derbi madrileno:30|intercontinental derby:60|eternal derby:60|tyne wear derby:60|black country derby:85|south coast derby:85|steel city derby:85|east anglian derby:85|m23 derby:85|north west derby:30|el gran derbi,seville derby:60|derby d italia:60|lisbon derby:85|o classico:85|the de klassieker,de klassieker:85|edinburgh derby:85|dundee derby:85|tees wear derby:100|severnside derby:100|derby della lanterna:100|derby della mole:100|beirut derby:100|cairo derby:85|soweto derby:85|kolkata derby:100|teheran derby,tehran derby:100`},
{q:"Name a club based in Istanbul",k:"club",a:`galatasaray:10|fenerbahce:10|besiktas:10|basaksehir,istanbul basaksehir:30|kasimpasa:60|fatih karagumruk,karagumruk:60|eyupspor:60|istanbulspor:85|umraniyespor:85|pendikspor:85|sariyer:100|bakirkoy:100|tuzlaspor:100|beykoz:100|vefa:100`},
{q:"Name a club based in Madrid",k:"club",a:`real madrid:10|atletico madrid,atletico:10|rayo vallecano,rayo:30|getafe:30|leganes:60|alcorcon:85|fuenlabrada:85|real madrid castilla,castilla:85|internacional de madrid:100|rsd alcala,alcala:100|cd colonia moscardo,moscardo:100|navalcarnero:100|rayo majadahonda,majadahonda:100`},
{q:"Name a club based in Paris or Lyon or Marseille",k:"club",a:`paris saint germain,psg:10|marseille,om:10|lyon,ol:10|paris fc:30|red star,red star fc:60|racing club de france,racing paris:85|lyon duchere,duchere:100|marseille consolat,consolat:100|stade francais:100|creteil:85|versailles:100`},
{q:"Name a goalkeeper who has won the Champions League",k:"player",a:`iker casillas,casillas:10|thibaut courtois,courtois:10|manuel neuer,neuer:10|alisson becker,alisson:10|ederson:30|petr cech,cech:30|edwin van der sar,van der sar:30|gianluigi donnarumma,donnarumma:30|victor valdes,valdes:30|jerzy dudek,dudek:30|oliver kahn,kahn:60|dida:60|julio cesar:60|keylor navas,navas:60|edouard mendy,mendy:60|marc andre ter stegen,ter stegen:60|peter schmeichel,schmeichel:60|bodo illgner,illgner:85|vitor baia,baia:85|jose molina:100|sebastiano rossi:100|ray clemence,clemence:85|bruce grobbelaar,grobbelaar:85|sepp maier,maier:85|heinz stuy:100|peter shilton,shilton:85|jimmy rimmer,rimmer:100|stefan klos,klos:100|matvey safonov,safonov:100`},
{q:"Name a French club, past or present, that has won Ligue 1",k:"club",a:`paris saint germain,psg:10|marseille:10|lyon:10|monaco:10|lille:30|saint etienne:30|bordeaux:30|nantes:30|reims:60|montpellier:60|nice:60|lens:60|auxerre:85|strasbourg:85|sochaux:85|sete:100|roubaix:100|racing paris:100`},
{q:"Name a nickname for a national team",k:"nick",a:`three lions:10|la roja:10|les bleus:10|selecao,seleção:10|azzurri:10|die mannschaft:10|oranje:30|albiceleste:30|red devils:30|super eagles:30|atlas lions:30|samurai blue:60|socceroos:60|el tri:60|black stars:60|indomitable lions:60|vatreni:60|la celeste:60|pharaohs:60|eagles of carthage:85|teranga lions:60|desert foxes:85|cedars:85|taeguk warriors:85|elephants:85|danish dynamite:85|tartan army:85|dragons:85|boys in green:85|green and white army:100|all whites:85|reggae boyz:85|soca warriors:100|chipolopolo:100|bafana bafana:85|lone star:100|the cranes:100|harambee stars:100|team melli:85|green falcons:85|sons of the desert:100`},
{q:"Name a club that has reached a Champions League final since 2000 but lost it",k:"club",a:`liverpool:10|manchester city,man city:10|tottenham,spurs:10|juventus:10|inter milan,inter:10|borussia dortmund,dortmund:10|atletico madrid,atletico:10|paris saint germain,psg:10|bayern munich,bayern:30|chelsea:30|manchester united,man united:30|arsenal:30|ac milan,milan:30|valencia:30|bayer leverkusen,leverkusen:60|monaco:60`},
{q:"Name a club Cristiano Ronaldo has played for",k:"club",a:`real madrid:10|manchester united,man united:10|juventus:10|al nassr:10|sporting,sporting cp,sporting lisbon:30`},
{q:"Name a club Zlatan Ibrahimovic has played for",k:"club",a:`psg,paris saint germain:10|ac milan,milan:10|manchester united,man united:10|barcelona:10|juventus:30|inter milan,inter:30|la galaxy,galaxy:30|ajax:60|malmo,malmo ff:85`},
{q:"Name a club Nicolas Anelka played for",k:"club",a:`arsenal:10|chelsea:10|real madrid:10|psg,paris saint germain:30|liverpool:30|manchester city,man city:30|bolton:60|fenerbahce:60|juventus:60|west brom:85|shanghai shenhua:85|mumbai city:100`},
{q:"Name a club Romelu Lukaku has played for",k:"club",a:`chelsea:10|manchester united,man united:10|inter milan,inter:10|everton:10|roma:30|napoli:30|west brom:60|anderlecht:85`},
{q:"Name a former ground that a Premier League club left for a new stadium",k:"stadium",a:`highbury:10|white hart lane:10|upton park,boleyn ground:10|maine road:30|goodison park,goodison:30|the dell,dell:60|filbert street:60|roker park:60|ayresome park:85|burnden park:85|baseball ground:85|plough lane:85|boothferry park:100|ninian park:85|vetch field:85|leeds road:100|highfield road:100`},
{q:"Name a player who has scored in a Champions League final",k:"player",a:`lionel messi,messi:10|cristiano ronaldo,ronaldo:10|sergio ramos,ramos:10|gareth bale,bale:10|mohamed salah,salah:10|karim benzema,benzema:30|vinicius junior,vini,vinicius:30|kai havertz,havertz:30|rodri:30|didier drogba,drogba:30|wayne rooney,rooney:30|zinedine zidane,zidane:30|steven gerrard,gerrard:30|paolo maldini,maldini:60|filippo inzaghi,inzaghi:60|xabi alonso,alonso:60|vladimir smicer,smicer:60|hernan crespo,crespo:60|samuel eto o,etoo:60|ole gunnar solskjaer,solskjaer:30|teddy sheringham,sheringham:60|divock origi,origi:60|mario mandzukic,mandzukic:60|thomas muller,muller:60|arjen robben,robben:60|marcelo:60|casemiro:60|luis suarez,suarez:60|neymar:60|ivan rakitic,rakitic:85|alvaro morata,morata:60|diego milito,milito:60|pedro:85|carvajal,dani carvajal:60|desire doue,doue:60|achraf hakimi,hakimi:60|khvicha kvaratskhelia,kvaratskhelia:60|senny mayulu,mayulu:100|yannick carrasco,carrasco:85|sol campbell,campbell:85|juliano belletti,belletti:85|frank lampard,lampard:85|predrag mijatovic,mijatovic:85|karl heinz riedle,riedle:85|lars ricken,ricken:85|fabrizio ravanelli,ravanelli:85|jari litmanen,litmanen:100|mario basler,basler:85|steve mcmanaman,mcmanaman:85|raul:60|dejan savicevic,savicevic:85|daniele massaro,massaro:85|marcel desailly,desailly:85|basile boli,boli:85`},
{q:"Name a Manchester City manager since 1990",k:"manager",a:`pep guardiola,guardiola:10|roberto mancini,mancini:10|manuel pellegrini,pellegrini:10|kevin keegan,keegan:30|stuart pearce,pearce:30|sven goran eriksson,eriksson:30|mark hughes,hughes:30|joe royle,royle:60|peter reid,reid:60|alan ball,ball:60|frank clark,clark:85|brian horton,horton:85|steve coppell,coppell:85|howard kendall,kendall:85|phil neal:100|asa hartford:100|tony book:100`},
{q:"Name a Tottenham manager since 1990",k:"manager",a:`mauricio pochettino,pochettino:10|jose mourinho,mourinho:10|antonio conte,conte:10|ange postecoglou,postecoglou:10|thomas frank,frank:10|harry redknapp,redknapp:10|andre villas boas,villas boas,avb:30|tim sherwood,sherwood:30|nuno espirito santo,nuno:30|martin jol,jol:30|juande ramos,ramos:30|glenn hoddle,hoddle:30|george graham,graham:60|christian gross,gross:60|gerry francis,francis:60|ossie ardiles,ardiles:60|terry venables,venables:60|ryan mason,mason:60|cristian stellini,stellini:85|david pleat,pleat:60|jacques santini,santini:85|peter shreeves,shreeves:85|doug livermore,livermore:100|ray clemence:100|clive allen:100`},
{q:"Name a Barcelona manager since 1988",k:"manager",a:`pep guardiola,guardiola:10|johan cruyff,cruyff:10|luis enrique,enrique:10|xavi hernandez,xavi:10|hansi flick,flick:10|frank rijkaard,rijkaard:10|ronald koeman,koeman:30|ernesto valverde,valverde:30|louis van gaal,van gaal:30|tito vilanova,vilanova:30|gerardo martino,tata martino,martino:30|bobby robson,robson:60|quique setien,setien:60|carles rexach,rexach:85|lorenzo serra ferrer,serra ferrer:100|radomir antic,antic:100|jordi roura:100`},
{q:"Name a Juventus player who's won the Ballon d'Or",k:"player",a:`cristiano ronaldo,ronaldo:10|zinedine zidane,zidane:10|michel platini,platini:30|pavel nedved,nedved:30|fabio cannavaro,cannavaro:30|roberto baggio,baggio:30|paolo rossi,rossi:60|omar sivori,sivori:100`},
{q:"Name an English club with Rovers in its name",k:"club",a:`blackburn rovers,blackburn:10|bristol rovers:10|tranmere rovers,tranmere:30|doncaster rovers,doncaster:30|forest green rovers,forest green:60|raith rovers,raith:60|albion rovers:85|shamrock rovers:60`},
{q:"Name a club with Wanderers in its name",k:"club",a:`bolton wanderers,bolton:10|wolverhampton wanderers,wolves,wolverhampton:10|wycombe wanderers,wycombe:30|western sydney wanderers:60|wanderers fc:85|montevideo wanderers:85|santiago wanderers:85|bray wanderers:100|cray wanderers:100`},
{q:"Name a club with Albion in its name",k:"club",a:`west brom,west bromwich albion:10|brighton,brighton and hove albion:10|burton albion,burton:30|stirling albion,stirling:60|albion rovers:60|montevideo albion:100`},
{q:"Name a club with Town in its name",k:"club",a:`ipswich town,ipswich:10|huddersfield town,huddersfield:10|luton town,luton:10|swindon town,swindon:30|northampton town,northampton:30|mansfield town,mansfield:30|shrewsbury town,shrewsbury:30|grimsby town,grimsby:30|cheltenham town,cheltenham:60|crawley town,crawley:60|harrogate town,harrogate:60|macclesfield town,macclesfield:60|yeovil town,yeovil:60|halifax town,fc halifax town,halifax:85|aldershot town,aldershot:85`},
{q:"Name a club that has won the Scottish Premiership or old First Division",k:"club",a:`celtic:10|rangers:10|aberdeen:30|hearts,heart of midlothian:30|hibernian,hibs:60|dundee united:60|dundee:60|kilmarnock:85|motherwell:85|third lanark:100|dumbarton:100`},
{q:"Name a Dutch manager",k:"manager",a:`louis van gaal,van gaal:10|ronald koeman,koeman:10|erik ten hag,ten hag:10|arne slot,slot:10|frank de boer,de boer:30|guus hiddink,hiddink:30|frank rijkaard,rijkaard:30|johan cruyff,cruyff:30|dick advocaat,advocaat:30|ruud gullit,gullit:60|bert van marwijk,van marwijk:60|marco van basten,van basten:60|rinus michels,michels:60|giovanni van bronckhorst,van bronckhorst:60|peter bosz,bosz:60|ruud van nistelrooy,van nistelrooy:60|leo beenhakker,beenhakker:85|martin jol,jol:60|mark van bommel,van bommel:85|phillip cocu,cocu:85|john van t schip,van t schip:100|fred rutten,rutten:100`},
{q:"Name an Argentine manager",k:"manager",a:`diego simeone,simeone:10|mauricio pochettino,pochettino:10|lionel scaloni,scaloni:10|marcelo bielsa,bielsa:10|diego maradona,maradona:30|gerardo martino,tata martino,martino:30|jorge sampaoli,sampaoli:30|marcelo gallardo,gallardo:30|carlos bilardo,bilardo:60|cesar luis menotti,menotti:60|hector cuper,cuper:60|jose pekerman,pekerman:60|alejandro sabella,sabella:60|ricardo gareca,gareca:85|eduardo coudet,coudet:85|matias almeyda,almeyda:85|ramon diaz:85|gabriel heinze,heinze:60|martin demichelis,demichelis:85|carlos bianchi,bianchi:60|helenio herrera:85`},
{q:"Name a German manager",k:"manager",a:`jurgen klopp,klopp:10|thomas tuchel,tuchel:10|hansi flick,flick:10|julian nagelsmann,nagelsmann:10|joachim low,low:10|jupp heynckes,heynckes:30|ralf rangnick,rangnick:30|ottmar hitzfeld,hitzfeld:30|franz beckenbauer,beckenbauer:30|felix magath,magath:60|jurgen klinsmann,klinsmann:30|roger schmidt,schmidt:60|domenico tedesco,tedesco:60|daniel farke,farke:60|edin terzic,terzic:60|marco rose,rose:60|sebastian hoeness,hoeness:60|berti vogts,vogts:60|sepp herberger,herberger:85|udo lattek,lattek:85|helmut schon,schon:85|matthias sammer:85|thomas schaaf,schaaf:85|uli stielike:100|winfried schafer,schafer:100`},
{q:"Name an Italian manager",k:"manager",a:`carlo ancelotti,ancelotti:10|antonio conte,conte:10|claudio ranieri,ranieri:10|roberto mancini,mancini:10|fabio capello,capello:10|marcello lippi,lippi:30|maurizio sarri,sarri:30|enzo maresca,maresca:30|simone inzaghi,inzaghi:30|luciano spalletti,spalletti:30|massimiliano allegri,allegri:30|gian piero gasperini,gasperini:30|arrigo sacchi,sacchi:60|giovanni trapattoni,trapattoni:60|roberto di matteo,di matteo:60|gianluca vialli,vialli:60|roberto de zerbi,de zerbi:30|stefano pioli,pioli:60|francesco farioli,farioli:60|cesare prandelli,prandelli:60|gennaro gattuso,gattuso:60|walter mazzarri,mazzarri:85|vincenzo montella,montella:60|nereo rocco,rocco:85|enzo bearzot,bearzot:85|dino zoff:85|gianfranco zola,zola:60|paolo di canio:85`},
{q:"Name a player who has captained England",k:"player",a:`harry kane,kane:10|david beckham,beckham:10|steven gerrard,gerrard:10|wayne rooney,rooney:10|john terry,terry:10|bobby moore,moore:30|alan shearer,shearer:30|bryan robson,robson:30|tony adams,adams:30|rio ferdinand,ferdinand:30|frank lampard,lampard:30|jordan henderson,henderson:30|gary lineker,lineker:60|stuart pearce,pearce:60|billy wright,wright:60|kevin keegan,keegan:60|david platt,platt:60|paul ince,ince:60|gary cahill,cahill:85|michael owen,owen:60|sol campbell,campbell:85|declan rice,rice:60|harry maguire,maguire:85|ashley cole:85|kyle walker,walker:60|joe hart:85|emlyn hughes,hughes:85|ray wilkins,wilkins:85|terry butcher,butcher:85|peter shilton,shilton:85|martin keown,keown:100|mick mills,mills:100|johnny haynes,haynes:100|jimmy armfield,armfield:100|phil neville:100|james milner,milner:85`},
{q:"Name a Brazilian who has won the Ballon d'Or or FIFA World Player",k:"player",a:`ronaldinho:10|kaka:10|ronaldo nazario,ronaldo,r9:10|rivaldo:30|romario:60`},
{q:"Name a club Javier Mascherano or Carlos Tevez played for",k:"club",a:`west ham:10|manchester united,man united:10|manchester city,man city:10|liverpool:10|barcelona:10|juventus:10|boca juniors,boca:10|corinthians:30|river plate,river:30|hebei china fortune,hebei:85|shanghai shenhua:85|estudiantes:85`},
{q:"Name a goalkeeper who has scored a goal in a professional match",k:"player",a:`rogerio ceni,ceni:10|jose luis chilavert,chilavert:10|alisson becker,alisson:10|peter schmeichel,schmeichel:30|paul robinson,robinson:30|tim howard,howard:30|asmir begovic,begovic:30|rene higuita,higuita:30|hans jorg butt,butt:60|jorge campos,campos:60|jimmy glass,glass:60|vincent enyeama,enyeama:85|steve ogrizovic,ogrizovic:85|pat jennings,jennings:85|dimitar ivankov,ivankov:100|mart poom,poom:85`},
{q:"Name a player with a statue outside a stadium",k:"player",a:`thierry henry,henry:10|bobby moore,moore:10|cristiano ronaldo,ronaldo:10|lionel messi,messi:10|diego maradona,maradona:10|pele:10|alan shearer,shearer:30|dennis bergkamp,bergkamp:30|tony adams,adams:30|george best,best:30|bobby charlton,charlton:30|denis law,law:30|johan cruyff,cruyff:30|eusebio:30|stanley matthews,matthews:60|billy wright,wright:60|kenny dalglish,dalglish:60|jackie milburn,milburn:60|dixie dean,dean:60|billy bremner,bremner:60|john charles:85|peter osgood,osgood:85|johnny haynes,haynes:85|tom finney,finney:85|zlatan ibrahimovic,zlatan:60|vincent kompany,kompany:60|david silva,silva:60|sergio aguero,aguero:60|ferenc puskas,puskas:85|jimmy armfield:85|nat lofthouse,lofthouse:85|john atyeo:100|stan mortensen,mortensen:100|ivor allchurch:100|wilf mannion,mannion:100|steve bloomer,bloomer:100`},
{q:"Name a club Jose Mourinho has managed",k:"club",a:`chelsea:10|real madrid:10|inter milan,inter:10|manchester united,man united:10|tottenham,spurs:10|porto:10|roma:10|benfica:30|fenerbahce:30|uniao de leiria,leiria:85`},
{q:"Name a club Carlo Ancelotti has managed",k:"club",a:`real madrid:10|ac milan,milan:10|chelsea:10|bayern munich,bayern:10|psg,paris saint germain:10|juventus:30|napoli:30|everton:30|reggiana:85`},
{q:"Name a club Pep Guardiola played for",k:"club",a:`barcelona:10|brescia:60|roma:60|al ahli,ahli:85|dorados,dorados de sinaloa:100`},
{q:"Name a player who has won the Champions League with two different clubs",k:"player",a:`cristiano ronaldo,ronaldo:10|clarence seedorf,seedorf:30|samuel eto o,etoo:30|toni kroos,kroos:30|gerard pique,pique:30|paulo sousa,sousa:60|marcel desailly,desailly:60|didier deschamps,deschamps:60|mateo kovacic,kovacic:60|deco:60|jimmy rimmer,rimmer:85|miodrag belodedici,belodedici:100|xabi alonso,alonso:30|thiago alcantara,thiago:60`},
{q:"Name a player who has scored in a men's World Cup final",k:"player",a:`lionel messi,messi:10|kylian mbappe,mbappe:10|angel di maria,di maria:10|zinedine zidane,zidane:10|ronaldo nazario,ronaldo,r9:10|andres iniesta,iniesta:10|mario gotze,gotze:10|geoff hurst,hurst:30|pele:30|marco materazzi,materazzi:30|emmanuel petit,petit:30|mario mandzukic,mandzukic:30|paul pogba,pogba:30|antoine griezmann,griezmann:60|ivan perisic,perisic:60|paolo rossi,rossi:60|jorge burruchaga,burruchaga:60|jorge valdano,valdano:85|jose luis brown,brown:85|karl heinz rummenigge,rummenigge:85|rudi voller,voller:85|andreas brehme,brehme:60|marco tardelli,tardelli:60|alessandro altobelli,altobelli:85|paul breitner,breitner:85|gerd muller,muller:60|johan neeskens,neeskens:60|mario kempes,kempes:60|dick nanninga,nanninga:100|daniel bertoni,bertoni:85|carlos alberto:60|jairzinho:60|gerson:85|roberto boninsegna,boninsegna:100|martin peters,peters:60|wolfgang weber,weber:85|helmut haller,haller:85|vava:85|zagallo:85|amarildo:85|zito:100|josef masopust:85|helmut rahn,rahn:85|max morlock,morlock:100|ferenc puskas,puskas:85|zoltan czibor,czibor:100|friaca:100|juan alberto schiaffino,schiaffino:100|alcides ghiggia,ghiggia:100|gino colaussi,colaussi:100|silvio piola,piola:100|raimundo orsi,orsi:100|angelo schiavio,schiavio:100|pablo dorado,dorado:100|pedro cea,cea:100|hector castro:100|santos iriarte,iriarte:100|carlos peucelle,peucelle:100|guillermo stabile:100`},
{q:"Name a men's World Cup winning captain",k:"player",a:`lionel messi,messi:10|hugo lloris,lloris:10|philipp lahm,lahm:10|iker casillas,casillas:10|fabio cannavaro,cannavaro:10|cafu:10|didier deschamps,deschamps:10|diego maradona,maradona:10|bobby moore,moore:10|franz beckenbauer,beckenbauer:30|lothar matthaus,matthaus:30|dunga:30|carlos alberto:30|dino zoff,zoff:30|daniel passarella,passarella:60|mauro ramos:85|hilderaldo bellini,bellini:85|fritz walter:85|obdulio varela,varela:85|giuseppe meazza,meazza:85|gianpiero combi,combi:100|jose nasazzi,nasazzi:100`},
{q:"Name a country that has hosted the Africa Cup of Nations",k:"country",a:`egypt:10|ivory coast,cote d ivoire:10|morocco:10|cameroon:10|south africa:30|ghana:30|nigeria:30|gabon:30|equatorial guinea:30|tunisia:30|angola:60|senegal:30|algeria:60|ethiopia:60|sudan:60|mali:60|burkina faso:85|libya:85`},
{q:"Name a club that has played in a Europa League or UEFA Cup final since 2000",k:"club",a:`sevilla:10|chelsea:10|manchester united,man united:10|liverpool:10|tottenham,spurs:10|atletico madrid,atletico:10|arsenal:10|roma:30|inter milan,inter:30|eintracht frankfurt,frankfurt:30|villarreal:30|rangers:30|leverkusen:30|atalanta:30|porto:30|benfica:30|ajax:30|valencia:30|fulham:30|marseille:30|middlesbrough:60|celtic:60|braga:60|athletic bilbao,athletic club:60|dnipro:85|feyenoord:60|zenit:60|shakhtar donetsk,shakhtar:60|werder bremen:60|cska moscow:60|alaves:60|galatasaray:60|parma:60|sporting cp,sporting:60|espanyol:60|dortmund:60`},
{q:"Name a club Antonio Conte has managed",k:"club",a:`chelsea:10|juventus:10|inter milan,inter:10|tottenham,spurs:10|napoli:10|bari:60|siena:60|atalanta:60|arezzo:85`},
{q:"Name a mascot or nickname of a Premier League club",k:"nick",a:`gunners:10|red devils:10|blues:10|reds:10|citizens,cityzens,sky blues:10|spurs,lilywhites:30|toffees:10|magpies:10|hammers,irons:10|villans,villa:30|foxes:30|saints:30|eagles:30|wolves:30|seagulls:30|cottagers:60|bees:60|cherries:60|tricky trees,forest:60|black cats:60|clarets:60|hornets:60|canaries:60|potters:60|baggies,throstles:60|blades:85|hatters:85|tractor boys:85|terriers:85|owls:85|trotters:85|latics:85|pompey:60|tigers:60|swans:60|bluebirds:85|rams:85|royals:85|addicks:85|hoops:85|tangerines,seasiders:100|dons,crazy gang:100|robins:100|tykes:100|bantams:100|boro,smoggies:85`}
];