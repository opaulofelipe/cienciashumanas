"use strict";

const WORD_BANK = [
 {
  "answer": "Revolução Francesa",
  "clue": "Insurreição iniciada em 1789 que derrubou o Antigo Regime na França.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Bastilha",
  "clue": "Fortaleza parisiense tomada em 14 de julho de 1789.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Iluminismo",
  "clue": "Movimento intelectual do século XVIII que valorizou razão e crítica à autoridade tradicional.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Renascimento",
  "clue": "Movimento cultural europeu marcado pela retomada de referências clássicas.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Reforma Protestante",
  "clue": "Ruptura religiosa ocidental associada às teses de Lutero em 1517.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Contrarreforma",
  "clue": "Resposta católica às rupturas confessionais do século XVI.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Mercantilismo",
  "clue": "Política econômica moderna voltada à acumulação de metais e ao controle comercial.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Feudalismo",
  "clue": "Ordem medieval baseada em vínculos de dependência e poder fundiário.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Servidão",
  "clue": "Condição de trabalhadores medievais vinculados à terra e sujeitos a obrigações senhoriais.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Vassalagem",
  "clue": "Vínculo de fidelidade e obrigações entre nobres medievais.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Cruzadas",
  "clue": "Expedições militares cristãs medievais voltadas, entre outros objetivos, à Terra Santa.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Peste Negra",
  "clue": "Pandemia do século XIV que dizimou grande parte da população europeia.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Magna Carta",
  "clue": "Documento inglês de 1215 que limitou prerrogativas do monarca.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Absolutismo",
  "clue": "Modelo de monarquia moderna com forte concentração de autoridade no soberano.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Guilhotina",
  "clue": "Instrumento de execução associado ao período revolucionário francês.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Jacobinos",
  "clue": "Clube político francês associado a Robespierre e à fase radical da revolução.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Girondinos",
  "clue": "Grupo revolucionário francês rival dos montanheses na Convenção.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Termidor",
  "clue": "Mês do calendário revolucionário associado à queda de Robespierre.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Bonapartismo",
  "clue": "Tradição política associada ao poder pessoal e plebiscitário dos Napoleões.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Congresso de Viena",
  "clue": "Conferência de 1814–1815 que reorganizou a Europa após as guerras napoleônicas.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Revolução Industrial",
  "clue": "Transformação produtiva iniciada na Grã-Bretanha com mecanização e fábricas.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Ludismo",
  "clue": "Movimento operário britânico que destruiu máquinas no início do século XIX.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Cartismo",
  "clue": "Movimento britânico que reivindicou reformas políticas por meio da Carta do Povo.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Comuna de Paris",
  "clue": "Governo revolucionário estabelecido na capital francesa em 1871.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Imperialismo",
  "clue": "Expansão de dominação econômica, territorial ou política de potências sobre outros povos.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Conferência de Berlim",
  "clue": "Encontro de 1884–1885 que regulamentou aspectos da colonização europeia da África.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Revolução Haitiana",
  "clue": "Insurreição de escravizados que culminou na independência de São Domingos em 1804.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Quilombo",
  "clue": "Comunidade de resistência formada historicamente por pessoas negras fugitivas ou livres.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Palmares",
  "clue": "Grande comunidade de resistência situada na região da Serra da Barriga.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Inconfidência Mineira",
  "clue": "Conspiração anticolonial de 1789 vinculada às elites de Minas Gerais.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Conjuração Baiana",
  "clue": "Movimento de 1798 com participação popular e propostas republicanas e igualitárias.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Cabanagem",
  "clue": "Revolta popular ocorrida no Grão-Pará durante o período regencial.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Balaiada",
  "clue": "Revolta regencial no Maranhão associada a sertanejos, escravizados e vaqueiros.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Sabinada",
  "clue": "Revolta de 1837 na Bahia que propôs uma república temporária.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Farroupilha",
  "clue": "Revolta provincial sulista que proclamou a República Rio-Grandense.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Lei Áurea",
  "clue": "Diploma de 1888 que aboliu juridicamente a escravidão no Brasil.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Canudos",
  "clue": "Comunidade sertaneja liderada por Antônio Conselheiro e destruída em 1897.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Contestado",
  "clue": "Conflito de 1912–1916 envolvendo terras disputadas entre Paraná e Santa Catarina.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Revolta da Vacina",
  "clue": "Insurreição popular de 1904 durante reformas urbanas e vacinação obrigatória no Rio.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Revolta da Chibata",
  "clue": "Motim de marinheiros em 1910 contra castigos corporais na Marinha brasileira.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Tenentismo",
  "clue": "Movimento político-militar de jovens oficiais brasileiros na década de 1920.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Estado Novo",
  "clue": "Ditadura instaurada por Getúlio Vargas em 1937.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Queremismo",
  "clue": "Mobilização de 1945 favorável à permanência de Vargas na vida política.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Diretas Já",
  "clue": "Campanha brasileira de 1983–1984 pelo voto direto para presidente.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Tropicália",
  "clue": "Movimento cultural brasileiro de fins dos anos 1960 associado a Caetano e Gil.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Guerra do Paraguai",
  "clue": "Conflito sul-americano de 1864–1870 entre o Paraguai e a Tríplice Aliança.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "República da Espada",
  "clue": "Fase inicial republicana brasileira governada por Deodoro e Floriano.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Coronelismo",
  "clue": "Sistema de mando local e controle eleitoral característico da Primeira República.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Encilhamento",
  "clue": "Crise especulativa associada à expansão monetária no início da República brasileira.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Cangaço",
  "clue": "Fenômeno de banditismo social armado no sertão nordestino.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Revolução Russa",
  "clue": "Processo de 1917 que derrubou o czarismo e levou os bolcheviques ao poder.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Bolcheviques",
  "clue": "Facção revolucionária marxista liderada por Lenin.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Mencheviques",
  "clue": "Facção social-democrata russa adversária dos seguidores de Lenin.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Soviete",
  "clue": "Conselho de trabalhadores, soldados ou camponeses na Rússia revolucionária.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "NEP",
  "clue": "Política econômica de Lenin que reintroduziu mecanismos de mercado em 1921.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Stakhanovismo",
  "clue": "Campanha soviética de produtividade inspirada em um mineiro recordista.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Fascismo",
  "clue": "Movimento autoritário ultranacionalista que chegou ao poder na Itália em 1922.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Nazismo",
  "clue": "Ideologia do regime de Hitler centrada em racismo, antissemitismo e expansionismo.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Holocausto",
  "clue": "Genocídio sistemático dos judeus europeus promovido pelo regime nazista.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "New Deal",
  "clue": "Programa de reformas e recuperação econômica lançado por Franklin Roosevelt.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Guerra Fria",
  "clue": "Rivalidade sistêmica entre Estados Unidos e União Soviética após 1945.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Macartismo",
  "clue": "Perseguição anticomunista nos Estados Unidos associada a um senador de Wisconsin.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Perestroika",
  "clue": "Programa soviético de reestruturação econômica associado a Gorbachev.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Glasnost",
  "clue": "Política de abertura e transparência promovida por Gorbachev.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Apartheid",
  "clue": "Regime institucionalizado de segregação racial na África do Sul.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Revolução Cubana",
  "clue": "Processo que derrubou Fulgencio Batista em 1959.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Revolução dos Cravos",
  "clue": "Movimento de 1974 que derrubou a ditadura portuguesa.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Descolonização",
  "clue": "Processo de conquista de independência por territórios submetidos a impérios coloniais.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Restauração Meiji",
  "clue": "Transformação japonesa iniciada em 1868 com retorno do poder imperial.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Guerra do Ópio",
  "clue": "Conflito oitocentista ligado à imposição britânica de interesses comerciais na China.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Dinastia Qing",
  "clue": "Última dinastia imperial chinesa, deposta no início do século XX.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Samurai",
  "clue": "Integrante da classe guerreira do Japão pré-moderno.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Xogunato",
  "clue": "Sistema de governo militar japonês chefiado por um comandante supremo.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Atenas",
  "clue": "Pólis grega associada à democracia direta clássica.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Esparta",
  "clue": "Pólis grega conhecida por sua organização militar e pelos hilotas.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Helenismo",
  "clue": "Período de difusão da cultura grega após as conquistas de Alexandre.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Pax Romana",
  "clue": "Longo período de relativa estabilidade imperial iniciado sob Augusto.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Patrícios",
  "clue": "Grupo aristocrático tradicional da Roma antiga.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Plebeus",
  "clue": "Cidadãos romanos que não pertenciam originalmente à aristocracia patrícia.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Edito de Milão",
  "clue": "Acordo de 313 que assegurou tolerância religiosa no Império Romano.",
  "aliases": [],
  "category": "História"
 },
 {
  "answer": "Heartland",
  "clue": "Núcleo continental eurasiático central na teoria de Halford Mackinder.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Rimland",
  "clue": "Faixa periférica da Eurásia considerada estratégica por Nicholas Spykman.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Talassocracia",
  "clue": "Poder político apoiado predominantemente no domínio dos mares.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Telurocracia",
  "clue": "Poder político apoiado predominantemente no domínio territorial terrestre.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Estreito de Ormuz",
  "clue": "Passagem marítima entre o golfo Pérsico e o golfo de Omã.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Canal de Suez",
  "clue": "Via artificial egípcia que conecta o Mediterrâneo ao mar Vermelho.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Canal do Panamá",
  "clue": "Via interoceânica que conecta Atlântico e Pacífico na América Central.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Estreito de Malaca",
  "clue": "Passagem entre a península Malaia e Sumatra.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Bósforo",
  "clue": "Estreito turco que liga o mar Negro ao mar de Mármara.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Dardanelos",
  "clue": "Estreito turco entre o mar Egeu e o mar de Mármara.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Gibraltar",
  "clue": "Passagem marítima entre o Atlântico e o Mediterrâneo junto ao sul ibérico.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Bab el-Mandeb",
  "clue": "Estreito entre a península Arábica e o Chifre da África.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Cabo da Boa Esperança",
  "clue": "Promontório sul-africano associado à rota alternativa ao canal egípcio.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Passagem do Noroeste",
  "clue": "Rota marítima ártica através do arquipélago canadense.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Estreito de Bering",
  "clue": "Passagem que separa o Alasca da Rússia.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Mar do Sul da China",
  "clue": "Área marítima asiática de disputas envolvendo ilhas Spratly e Paracel.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Taiwan",
  "clue": "Ilha governada separadamente da China continental desde 1949.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Crimeia",
  "clue": "Península ucraniana anexada pela Rússia em 2014, sem reconhecimento internacional amplo.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Donbass",
  "clue": "Região industrial do leste ucraniano abrangendo áreas de Donetsk e Luhansk.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Caxemira",
  "clue": "Região himalaia disputada sobretudo por Índia e Paquistão.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Sahel",
  "clue": "Faixa semiárida africana situada ao sul do Saara.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Magrebe",
  "clue": "Região noroeste africana que inclui Marrocos, Argélia e Tunísia.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Chifre da África",
  "clue": "Projeção oriental africana que inclui Somália, Etiópia, Eritreia e Djibuti.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Levante",
  "clue": "Designação regional do Mediterrâneo oriental associada à Síria, Líbano e vizinhanças.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Crescente Fértil",
  "clue": "Arco histórico de terras produtivas do Oriente Próximo.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Cáucaso",
  "clue": "Região montanhosa entre os mares Negro e Cáspio.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Transnístria",
  "clue": "Território separatista internacionalmente reconhecido como parte da Moldávia.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Abecásia",
  "clue": "Território separatista internacionalmente reconhecido pela maioria dos países como parte da Geórgia.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Ossétia do Sul",
  "clue": "Território separatista situado ao sul da cordilheira caucasiana, na Geórgia.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Kosovo",
  "clue": "Território balcânico que declarou independência da Sérvia em 2008.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Chipre",
  "clue": "Ilha mediterrânea dividida de facto desde 1974.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Saara Ocidental",
  "clue": "Território não autônomo disputado entre Marrocos e a Frente Polisário.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Curdistão",
  "clue": "Região histórica habitada por um povo distribuído entre Turquia, Irã, Iraque e Síria.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Tibete",
  "clue": "Região do planalto himalaio administrada pela China e associada ao Dalai Lama.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Xinjiang",
  "clue": "Região autônoma chinesa onde vive grande parte da população uigur.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Hong Kong",
  "clue": "Região administrativa especial chinesa devolvida pelo Reino Unido em 1997.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Macau",
  "clue": "Região administrativa especial chinesa devolvida por Portugal em 1999.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Groenlândia",
  "clue": "Grande ilha ártica autônoma integrante do Reino da Dinamarca.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Svalbard",
  "clue": "Arquipélago ártico sob soberania norueguesa regulado por tratado internacional.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Ilhas Malvinas",
  "clue": "Arquipélago sul-atlântico administrado pelo Reino Unido e reivindicado pela Argentina.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Enclave",
  "clue": "Território inteiramente cercado pelo território de outro Estado.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Exclave",
  "clue": "Porção territorial separada do corpo principal de um Estado.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Estado tampão",
  "clue": "País situado entre potências rivais que pode reduzir seu contato direto.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Profundidade estratégica",
  "clue": "Distância territorial que permite absorver avanços adversários e reorganizar a defesa.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Zona econômica exclusiva",
  "clue": "Faixa marítima de até 200 milhas náuticas com direitos específicos sobre recursos.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Plataforma continental",
  "clue": "Prolongamento submarino da massa terrestre sujeito a direitos sobre o leito e subsolo.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Mar territorial",
  "clue": "Faixa marítima de até 12 milhas náuticas sob soberania costeira.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Chokepoint",
  "clue": "Passagem estreita cuja interrupção pode afetar grandes fluxos estratégicos.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Esfera de influência",
  "clue": "Área em que uma potência exerce influência política predominante.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Geoeconomia",
  "clue": "Emprego de instrumentos econômicos para atingir objetivos de poder e estratégia.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Petrodólar",
  "clue": "Dólares obtidos com exportações de petróleo e seus circuitos financeiros.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "OPEP",
  "clue": "Organização intergovernamental de países exportadores de petróleo.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Oleoduto",
  "clue": "Infraestrutura tubular usada para transportar petróleo.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Gasoduto",
  "clue": "Infraestrutura tubular usada para transportar gás natural.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Terras raras",
  "clue": "Grupo de 17 elementos relevantes para ímãs, eletrônica e tecnologias estratégicas.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Lítio",
  "clue": "Metal alcalino empregado em baterias recarregáveis e disputas por cadeias minerais.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Triângulo do Lítio",
  "clue": "Região de salares que abrange Argentina, Bolívia e Chile.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Segurança energética",
  "clue": "Capacidade de garantir fornecimento confiável e acessível de energia.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Segurança alimentar",
  "clue": "Condição de acesso regular a alimentos suficientes e adequados.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Hidropolítica",
  "clue": "Disputas, cooperação e estratégias de poder relacionadas aos recursos hídricos.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Cinturão e Rota",
  "clue": "Iniciativa chinesa de infraestrutura e conectividade lançada em 2013.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Colar de Pérolas",
  "clue": "Expressão para uma suposta rede de posições estratégicas chinesas no oceano Índico.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Indo-Pacífico",
  "clue": "Conceito geoestratégico que articula os oceanos Índico e Pacífico.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Ártico",
  "clue": "Região polar setentrional de crescente interesse por rotas e recursos.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Antártida",
  "clue": "Continente austral submetido a um regime internacional de cooperação científica.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Amazônia Azul",
  "clue": "Denominação brasileira para espaços marítimos estratégicos sob jurisdição nacional.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Calha Norte",
  "clue": "Programa brasileiro voltado à presença estatal e ao desenvolvimento da fronteira setentrional.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Itaipu",
  "clue": "Usina hidrelétrica binacional localizada na fronteira entre Brasil e Paraguai.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Aquífero Guarani",
  "clue": "Sistema de águas subterrâneas compartilhado por quatro países sul-americanos.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Tríplice Fronteira",
  "clue": "Área de encontro entre Brasil, Argentina e Paraguai junto ao rio Iguaçu.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Doutrina Monroe",
  "clue": "Princípio norte-americano de 1823 contrário a novas intervenções coloniais europeias nas Américas.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Destino Manifesto",
  "clue": "Ideia oitocentista de missão expansionista dos Estados Unidos pela América do Norte.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Pan-americanismo",
  "clue": "Projeto de aproximação e cooperação entre países das Américas.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Pan-africanismo",
  "clue": "Projeto político de unidade e solidariedade entre povos africanos e da diáspora.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Pan-arabismo",
  "clue": "Projeto de união política ou cultural dos povos de língua árabe.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Eurasianismo",
  "clue": "Corrente que atribui identidade e vocação geopolítica próprias ao espaço eurasiático russo.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Grande Jogo",
  "clue": "Rivalidade histórica britânico-russa pela influência na Ásia Central.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Finlandização",
  "clue": "Termo para acomodação externa de um Estado menor aos interesses de um vizinho poderoso.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Multipolaridade",
  "clue": "Distribuição do poder internacional entre vários centros relevantes.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Bipolaridade",
  "clue": "Configuração do poder mundial organizada em torno de dois polos principais.",
  "aliases": [],
  "category": "Geopolítica"
 },
 {
  "answer": "Metafísica",
  "clue": "Investigação filosófica dos princípios fundamentais da realidade.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Ontologia",
  "clue": "Estudo filosófico do ser e das categorias do que existe.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Epistemologia",
  "clue": "Investigação da natureza, justificação e limites do conhecimento.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Ética",
  "clue": "Ramo filosófico que investiga a ação moral e o bem.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Estética",
  "clue": "Investigação filosófica da arte, beleza e experiência sensível.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Lógica",
  "clue": "Disciplina que estuda as condições de validade dos argumentos.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Axiologia",
  "clue": "Estudo filosófico dos valores.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Teleologia",
  "clue": "Explicação de fenômenos por seus fins ou propósitos.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Determinismo",
  "clue": "Tese de que acontecimentos são condicionados por causas ou leis antecedentes.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Livre-arbítrio",
  "clue": "Capacidade de escolher ou agir livremente, tema de debate com o determinismo.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Sócrates",
  "clue": "Filósofo ateniense conhecido pelo diálogo e por sua condenação à morte.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Platão",
  "clue": "Autor da República e fundador da Academia ateniense.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Aristóteles",
  "clue": "Filósofo do Liceu, autor da Ética a Nicômaco.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Maiêutica",
  "clue": "Método socrático figurado como auxílio ao nascimento de ideias.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Aporia",
  "clue": "Impasse intelectual em que uma questão parece não ter solução.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Silogismo",
  "clue": "Forma de raciocínio dedutivo com duas premissas e uma conclusão.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Sofistas",
  "clue": "Mestres itinerantes gregos associados ao ensino da retórica e argumentação.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Estoicismo",
  "clue": "Escola helenística que valoriza a virtude e a aceitação racional do que não controlamos.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Epicurismo",
  "clue": "Escola que busca prazer moderado, ausência de perturbação e amizade.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Ataraxia",
  "clue": "Estado de tranquilidade e ausência de perturbação da alma.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Ceticismo",
  "clue": "Postura filosófica que questiona a possibilidade ou a certeza do conhecimento.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Cinismo",
  "clue": "Escola antiga associada a Diógenes e à rejeição das convenções sociais.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Neoplatonismo",
  "clue": "Tradição filosófica associada a Plotino e à emanação a partir do Uno.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Escolástica",
  "clue": "Método filosófico-teológico medieval praticado em escolas e universidades.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Patrística",
  "clue": "Produção intelectual dos primeiros padres e pensadores cristãos.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Tomismo",
  "clue": "Tradição filosófica baseada no pensamento de Tomás de Aquino.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Nominalismo",
  "clue": "Doutrina segundo a qual universais não possuem existência independente como entidades reais.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Realismo",
  "clue": "Posição que, em diferentes debates, afirma uma realidade independente de nossas representações.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Racionalismo",
  "clue": "Corrente que atribui à razão papel privilegiado na aquisição do conhecimento.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Empirismo",
  "clue": "Corrente que destaca a experiência como fonte do conhecimento.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Descartes",
  "clue": "Autor do Discurso do Método, associado ao cogito.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Cogito",
  "clue": "Formulação cartesiana que encontra certeza na própria atividade de pensar.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Dualismo",
  "clue": "Tese que distingue dois princípios fundamentais, como mente e matéria.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Monismo",
  "clue": "Tese que reduz a realidade a um princípio fundamental.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Spinoza",
  "clue": "Filósofo da Ética que identificou Deus com a natureza.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Leibniz",
  "clue": "Filósofo alemão que formulou a teoria das mônadas.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Mônada",
  "clue": "Substância simples e indivisível na metafísica leibniziana.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Locke",
  "clue": "Empirista inglês associado à tábula rasa e aos direitos naturais.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Berkeley",
  "clue": "Filósofo irlandês que vinculou a existência dos objetos sensíveis à percepção.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Hume",
  "clue": "Filósofo escocês que criticou a fundamentação racional da causalidade.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Kant",
  "clue": "Autor da Crítica da Razão Pura e da filosofia transcendental.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Imperativo categórico",
  "clue": "Princípio moral kantiano válido independentemente de fins particulares.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Fenômeno",
  "clue": "Aquilo que aparece à experiência, em contraste com a coisa em si no pensamento kantiano.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Númeno",
  "clue": "Conceito kantiano de algo pensado independentemente da intuição sensível.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Idealismo",
  "clue": "Conjunto de posições que atribuem papel fundamental às ideias ou ao espírito na realidade.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Hegel",
  "clue": "Filósofo alemão associado à Fenomenologia do Espírito.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Dialética",
  "clue": "Método de pensamento que examina tensões, contradições e transformações conceituais.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Materialismo",
  "clue": "Doutrina que atribui primazia à realidade material.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Feuerbach",
  "clue": "Filósofo que interpretou a religião como projeção de atributos humanos.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Schopenhauer",
  "clue": "Autor de O Mundo como Vontade e Representação.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Nietzsche",
  "clue": "Autor de Assim Falou Zaratustra e Genealogia da Moral.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Niilismo",
  "clue": "Condição ou posição marcada pela perda ou negação de valores e sentidos fundamentais.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Eterno retorno",
  "clue": "Ideia nietzschiana de repetição infinita da existência.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Além-do-homem",
  "clue": "Figura nietzschiana associada à superação de valores herdados.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Kierkegaard",
  "clue": "Pensador dinamarquês associado à angústia, à fé e à existência singular.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Existencialismo",
  "clue": "Corrente que enfatiza liberdade, responsabilidade e existência concreta.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Sartre",
  "clue": "Autor de O Ser e o Nada e da tese de que a existência precede a essência.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Simone de Beauvoir",
  "clue": "Filósofa existencialista autora de O Segundo Sexo.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Camus",
  "clue": "Autor de O Mito de Sísifo, associado à filosofia do absurdo.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Absurdo",
  "clue": "No pensamento camusiano, tensão entre busca humana de sentido e silêncio do mundo.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Fenomenologia",
  "clue": "Método filosófico que descreve a experiência tal como se apresenta à consciência.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Husserl",
  "clue": "Fundador da fenomenologia transcendental.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Heidegger",
  "clue": "Autor de Ser e Tempo.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Dasein",
  "clue": "Termo heideggeriano para o modo de ser do ente que questiona o próprio ser.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Hermenêutica",
  "clue": "Teoria e prática filosófica da interpretação.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Gadamer",
  "clue": "Autor de Verdade e Método, ligado à filosofia da interpretação.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Pragmatismo",
  "clue": "Tradição que avalia ideias por suas consequências práticas e investigativas.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Peirce",
  "clue": "Filósofo norte-americano fundador de uma tradição pragmatista e semiótica.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Utilitarismo",
  "clue": "Teoria moral que avalia ações por suas consequências para o bem-estar agregado.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Deontologia",
  "clue": "Abordagem moral centrada em deveres e normas, não apenas em consequências.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Bentham",
  "clue": "Pensador inglês associado ao princípio da maior felicidade e ao panóptico.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "John Stuart Mill",
  "clue": "Autor de Sobre a Liberdade e importante defensor do utilitarismo.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Rawls",
  "clue": "Autor de Uma Teoria da Justiça e da ideia de posição original.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Véu da ignorância",
  "clue": "Recurso hipotético que impede participantes de conhecer sua posição social ao escolher princípios de justiça.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Nozick",
  "clue": "Autor de Anarquia, Estado e Utopia, associado ao libertarianismo.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Wittgenstein",
  "clue": "Autor do Tractatus e das Investigações Filosóficas.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Falsificacionismo",
  "clue": "Concepção popperiana segundo a qual teorias científicas devem admitir testes capazes de refutá-las.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Paradigma",
  "clue": "Na filosofia da ciência de Kuhn, conjunto de modelos e práticas compartilhados por uma comunidade.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Genealogia",
  "clue": "Método de investigação da formação contingente de valores e práticas, empregado por Nietzsche e Foucault.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Biopolítica",
  "clue": "Conceito foucaultiano referente ao governo e à regulação da vida das populações.",
  "aliases": [],
  "category": "Filosofia"
 },
 {
  "answer": "Cultura",
  "clue": "Conjunto aprendido e compartilhado de práticas, significados e conhecimentos sociais.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Etnografia",
  "clue": "Método de investigação baseado na descrição contextualizada de modos de vida.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Etnologia",
  "clue": "Estudo comparativo de grupos e sistemas culturais.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Observação participante",
  "clue": "Técnica de pesquisa que combina participação cotidiana e observação sistemática.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Trabalho de campo",
  "clue": "Investigação realizada diretamente no contexto social estudado.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Alteridade",
  "clue": "Reconhecimento da existência e diferença do outro.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Etnocentrismo",
  "clue": "Avaliação de outras culturas segundo os padrões da própria cultura.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Relativismo cultural",
  "clue": "Princípio de compreender práticas culturais em seus próprios contextos.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Enculturação",
  "clue": "Processo pelo qual pessoas aprendem práticas e valores de sua cultura.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Aculturação",
  "clue": "Transformações culturais decorrentes do contato prolongado entre grupos.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Transculturação",
  "clue": "Conceito de Fernando Ortiz para perdas, aquisições e criações culturais em contatos entre povos.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Sincretismo",
  "clue": "Combinação de elementos provenientes de tradições culturais ou religiosas distintas.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Hibridismo cultural",
  "clue": "Formação de práticas e identidades por cruzamentos entre repertórios culturais.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Difusionismo",
  "clue": "Abordagem que explica semelhanças culturais pela transmissão de traços entre sociedades.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Evolucionismo unilinear",
  "clue": "Teoria histórica que supunha uma sequência universal de estágios culturais.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Particularismo histórico",
  "clue": "Perspectiva boasiana que privilegia a trajetória singular de cada cultura.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Funcionalismo",
  "clue": "Abordagem que interpreta instituições e práticas em relação às necessidades ou funções sociais.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Estruturalismo",
  "clue": "Abordagem que investiga relações e estruturas subjacentes aos sistemas culturais.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Antropologia interpretativa",
  "clue": "Corrente associada a Geertz que entende a cultura como rede de significados.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Descrição densa",
  "clue": "Interpretação detalhada dos sentidos contextuais de uma ação, associada a Geertz.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Franz Boas",
  "clue": "Antropólogo ligado à crítica do racismo científico e ao particularismo histórico.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Malinowski",
  "clue": "Antropólogo conhecido por pesquisa nas ilhas Trobriand e observação participante.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Radcliffe-Brown",
  "clue": "Antropólogo britânico associado ao estrutural-funcionalismo.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Lévi-Strauss",
  "clue": "Autor de As Estruturas Elementares do Parentesco.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Clifford Geertz",
  "clue": "Autor de A Interpretação das Culturas.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Margaret Mead",
  "clue": "Antropóloga conhecida por pesquisas sobre adolescência e cultura em Samoa.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Ruth Benedict",
  "clue": "Autora de Padrões de Cultura.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Marcel Mauss",
  "clue": "Autor do Ensaio sobre a Dádiva.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Victor Turner",
  "clue": "Antropólogo associado aos conceitos de liminaridade e communitas.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Evans-Pritchard",
  "clue": "Antropólogo conhecido por estudos sobre os Nuer e os Azande.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Parentesco",
  "clue": "Sistema cultural de relações familiares, descendência e alianças.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Consanguinidade",
  "clue": "Relação de parentesco baseada em vínculos de descendência biológica reconhecida.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Afinidade",
  "clue": "Relação de parentesco estabelecida por casamento ou aliança conjugal.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Patrilinearidade",
  "clue": "Princípio de descendência transmitida pela linha paterna.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Matrilinearidade",
  "clue": "Princípio de descendência transmitida pela linha materna.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Patrilocalidade",
  "clue": "Padrão de residência conjugal próximo à família do marido.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Matrilocalidade",
  "clue": "Padrão de residência conjugal próximo à família da esposa.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Exogamia",
  "clue": "Regra que exige casamento fora de determinado grupo social.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Endogamia",
  "clue": "Regra ou preferência por casamento dentro de determinado grupo.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Poliginia",
  "clue": "Sistema matrimonial em que um homem possui simultaneamente várias esposas.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Poliandria",
  "clue": "Sistema matrimonial em que uma mulher possui simultaneamente vários maridos.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Monogamia",
  "clue": "Sistema de união conjugal com um parceiro por vez.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Clã",
  "clue": "Grupo de descendência que reivindica um ancestral comum, nem sempre demonstrável.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Linhagem",
  "clue": "Grupo de descendência cujos vínculos genealógicos podem ser traçados.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Totemismo",
  "clue": "Sistema simbólico de relações entre grupos humanos e espécies ou entidades naturais.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Tabu",
  "clue": "Proibição culturalmente estabelecida sobre práticas, objetos ou relações.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Rito de passagem",
  "clue": "Cerimônia que marca a transição entre posições ou etapas sociais.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Liminaridade",
  "clue": "Fase intermediária em que o participante de um rito está entre dois estados sociais.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Communitas",
  "clue": "Experiência de vínculo igualitário intenso associada por Victor Turner a fases rituais.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Mito",
  "clue": "Narrativa cultural significativa que pode organizar origens, valores e relações cosmológicas.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Cosmologia",
  "clue": "Sistema de concepções sobre a ordem e constituição do universo.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Animismo",
  "clue": "Concepção que reconhece agência ou interioridade em seres não humanos.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Xamanismo",
  "clue": "Conjunto diverso de práticas mediadas por especialistas em relações com mundos espirituais.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Ancestralidade",
  "clue": "Vínculo simbólico, social ou genealógico com gerações anteriores.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Dádiva",
  "clue": "Forma de troca associada às obrigações de dar, receber e retribuir.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Reciprocidade",
  "clue": "Princípio de circulação de bens ou serviços sustentado por relações mútuas.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Kula",
  "clue": "Sistema cerimonial de circulação de colares e braceletes nas ilhas Massim.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Potlatch",
  "clue": "Cerimônia de distribuição e disputa de prestígio entre povos da costa noroeste americana.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Redistribuição",
  "clue": "Forma de circulação econômica em que recursos passam por um centro e são repartidos.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Economia de subsistência",
  "clue": "Produção voltada principalmente à satisfação de necessidades do próprio grupo.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Etnicidade",
  "clue": "Processo de construção de pertencimento e fronteiras de identidade entre grupos.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Diáspora",
  "clue": "Dispersão de populações que mantêm vínculos com uma origem compartilhada.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Indigenismo",
  "clue": "Conjunto de políticas e discursos sobre povos indígenas.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Etnogênese",
  "clue": "Processo histórico de formação ou rearticulação de uma identidade étnica.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Identidade cultural",
  "clue": "Sentido de pertencimento associado a referências e práticas coletivas.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Patrimônio imaterial",
  "clue": "Práticas, conhecimentos e expressões reconhecidos como herança cultural.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Tradição oral",
  "clue": "Transmissão de conhecimentos e narrativas principalmente pela fala.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Cultura material",
  "clue": "Objetos, técnicas e artefatos que integram modos de vida.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Arqueologia",
  "clue": "Disciplina que investiga sociedades por meio de vestígios materiais.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Paleoantropologia",
  "clue": "Estudo da evolução humana a partir de fósseis e outros vestígios.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Hominíneos",
  "clue": "Grupo evolutivo que inclui humanos e espécies extintas mais próximas de nós que dos chimpanzés.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Bipedalismo",
  "clue": "Locomoção habitual apoiada sobre dois membros inferiores.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Australopithecus",
  "clue": "Gênero extinto de hominíneos africanos que inclui a espécie de Lucy.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Homo habilis",
  "clue": "Espécie inicial do gênero humano associada tradicionalmente a ferramentas líticas antigas.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Homo erectus",
  "clue": "Espécie humana extinta que se dispersou amplamente para fora da África.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Neandertais",
  "clue": "Populações humanas extintas que habitaram partes da Eurásia e cruzaram com sapiens.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Homo sapiens",
  "clue": "Espécie à qual pertencem os seres humanos atuais.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Perspectivismo ameríndio",
  "clue": "Concepção associada a Viveiros de Castro sobre pontos de vista e corporalidade entre seres.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Multinaturalismo",
  "clue": "Conceito que contrapõe pluralidade de naturezas a uma unidade de condição subjetiva.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Antropologia urbana",
  "clue": "Campo que investiga práticas, relações e significados da vida nas cidades.",
  "aliases": [],
  "category": "Antropologia"
 },
 {
  "answer": "Fato social",
  "clue": "Para Durkheim, modo de agir ou pensar exterior ao indivíduo e dotado de coerção.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Ação social",
  "clue": "Para Weber, conduta orientada pelo sentido atribuído à ação de outros.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Solidariedade mecânica",
  "clue": "Coesão baseada na semelhança entre membros de uma sociedade, segundo Durkheim.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Solidariedade orgânica",
  "clue": "Coesão baseada na interdependência gerada pela divisão do trabalho.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Anomia",
  "clue": "Enfraquecimento ou insuficiência de normas que orientam a vida coletiva.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Divisão social do trabalho",
  "clue": "Distribuição de tarefas e funções diferenciadas entre membros da sociedade.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Classe social",
  "clue": "Posição coletiva associada à distribuição de recursos e oportunidades econômicas.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Estratificação social",
  "clue": "Organização hierárquica da sociedade em camadas desiguais.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Mobilidade social",
  "clue": "Deslocamento entre posições da hierarquia social.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Estamento",
  "clue": "Grupo de status definido por honra social e estilos de vida na sociologia weberiana.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Burguesia",
  "clue": "Classe proprietária dos meios de produção capitalistas na teoria marxista.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Proletariado",
  "clue": "Classe que depende predominantemente da venda de sua força de trabalho.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Mais-valia",
  "clue": "Valor produzido pelo trabalhador além do equivalente ao valor de sua força de trabalho, em Marx.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Alienação",
  "clue": "Processo pelo qual a atividade ou seus produtos se tornam estranhos ao próprio agente.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Fetichismo da mercadoria",
  "clue": "Aparência de relações entre coisas que oculta relações sociais de produção, em Marx.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Luta de classes",
  "clue": "Conflito entre grupos com interesses sociais e econômicos antagônicos.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Ideologia",
  "clue": "Conjunto de representações que pode legitimar ou contestar determinada ordem social.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Hegemonia",
  "clue": "Direção cultural e política sustentada por consentimento, na teoria gramsciana.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Consciência de classe",
  "clue": "Reconhecimento coletivo de interesses e posição comuns de um grupo social.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Capital cultural",
  "clue": "Recursos culturais incorporados, objetivados ou institucionalizados, segundo Bourdieu.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Capital social",
  "clue": "Recursos acessíveis por meio de redes e relações sociais.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Capital simbólico",
  "clue": "Reconhecimento e prestígio socialmente legitimados, segundo Bourdieu.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Habitus",
  "clue": "Sistema de disposições duráveis adquirido pela experiência social.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Campo",
  "clue": "Espaço relativamente autônomo de disputas por recursos e posições, em Bourdieu.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Violência simbólica",
  "clue": "Dominação exercida por classificações e significados percebidos como legítimos.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Distinção",
  "clue": "Processo de diferenciação social por gostos e práticas, tema central de uma obra de Bourdieu.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Reprodução social",
  "clue": "Processo de manutenção intergeracional de estruturas e desigualdades.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Socialização",
  "clue": "Aprendizado de normas, papéis e expectativas da vida coletiva.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Controle social",
  "clue": "Mecanismos formais e informais que regulam comportamentos.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Desvio social",
  "clue": "Conduta definida como transgressora em relação a normas de um grupo.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Estigma",
  "clue": "Marca social depreciativa que altera a identidade percebida de uma pessoa.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Rotulação",
  "clue": "Processo pelo qual classificações sociais podem produzir ou consolidar identidades desviantes.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Interacionismo simbólico",
  "clue": "Corrente que analisa a construção de significados na interação cotidiana.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Dramaturgia social",
  "clue": "Abordagem de Goffman que compara a interação à apresentação teatral.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Instituição total",
  "clue": "Organização que concentra diferentes dimensões da vida sob uma autoridade comum.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Papel social",
  "clue": "Conjunto de expectativas associado a uma posição em determinado grupo.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Status social",
  "clue": "Posição reconhecida de uma pessoa na estrutura social.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Grupo primário",
  "clue": "Coletividade caracterizada por vínculos próximos e relativamente duradouros.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Grupo secundário",
  "clue": "Coletividade baseada principalmente em objetivos e relações formais.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Rede social",
  "clue": "Conjunto de relações que conecta indivíduos ou organizações.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Burocracia",
  "clue": "Modelo de organização baseado em regras, hierarquia e competências formalizadas.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Dominação carismática",
  "clue": "Tipo weberiano de autoridade legitimada pela devoção às qualidades excepcionais de um líder.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Dominação tradicional",
  "clue": "Tipo de autoridade legitimada pela crença na validade dos costumes estabelecidos.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Dominação legal-racional",
  "clue": "Tipo de autoridade legitimada por normas impessoais e competências legalmente definidas.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Desencantamento",
  "clue": "Processo weberiano de racionalização que reduz explicações mágicas do mundo.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Racionalização",
  "clue": "Expansão de procedimentos calculáveis, sistemáticos e orientados por regras.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Ética protestante",
  "clue": "Conjunto de disposições religiosas que Weber relacionou ao espírito do capitalismo.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Tipo ideal",
  "clue": "Construção analítica que acentua características de um fenômeno para comparação.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Compreensão",
  "clue": "Método weberiano de interpretação do sentido subjetivo da ação.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Positivismo",
  "clue": "Corrente associada a Comte que privilegia o conhecimento fundado em observação e leis.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Auguste Comte",
  "clue": "Pensador francês que cunhou o termo sociologia.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Émile Durkheim",
  "clue": "Autor de As Regras do Método Sociológico.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Max Weber",
  "clue": "Autor de Economia e Sociedade.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Karl Marx",
  "clue": "Autor de O Capital.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Pierre Bourdieu",
  "clue": "Sociólogo francês autor de A Distinção.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Erving Goffman",
  "clue": "Autor de A Representação do Eu na Vida Cotidiana.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Georg Simmel",
  "clue": "Sociólogo alemão que escreveu A Metrópole e a Vida Mental.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Norbert Elias",
  "clue": "Autor de O Processo Civilizador.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Anthony Giddens",
  "clue": "Sociólogo britânico associado à teoria da estruturação.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Florestan Fernandes",
  "clue": "Sociólogo brasileiro autor de A Integração do Negro na Sociedade de Classes.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Patriarcado",
  "clue": "Sistema social marcado pela predominância estrutural da autoridade masculina.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Interseccionalidade",
  "clue": "Abordagem das interações entre eixos de desigualdade, formulada por Kimberlé Crenshaw.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Racismo estrutural",
  "clue": "Reprodução de desigualdades raciais pelas instituições e relações sociais.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Discriminação",
  "clue": "Tratamento desigual de pessoas com base em determinadas características ou pertencimentos.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Segregação",
  "clue": "Separação social ou espacial de grupos, frequentemente associada a desigualdades.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Gentrificação",
  "clue": "Transformação urbana com valorização imobiliária e possível deslocamento de moradores de menor renda.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Precarização",
  "clue": "Deterioração da estabilidade e das condições de trabalho.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Informalidade",
  "clue": "Atividades econômicas ou laborais fora de determinados registros e proteções formais.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Fordismo",
  "clue": "Modelo produtivo associado à linha de montagem e produção padronizada em massa.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Taylorismo",
  "clue": "Organização do trabalho baseada na separação entre planejamento e execução e no estudo de tempos.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Toyotismo",
  "clue": "Modelo de produção associado à flexibilidade e ao fornecimento just in time.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Uberização",
  "clue": "Organização do trabalho mediada por plataformas e frequentemente baseada em autonomia formal.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Indústria cultural",
  "clue": "Conceito de Adorno e Horkheimer sobre produção cultural industrializada.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Cultura de massa",
  "clue": "Produção e circulação de bens culturais para públicos amplos.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Esfera pública",
  "clue": "Espaço de debate coletivo sobre questões comuns, central na teoria de Habermas.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Movimento social",
  "clue": "Ação coletiva organizada em torno de reivindicações e transformações sociais.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Ação coletiva",
  "clue": "Coordenação de esforços de várias pessoas em busca de objetivos comuns.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Secularização",
  "clue": "Processo de diferenciação ou transformação da influência religiosa na vida social.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Sociedade de risco",
  "clue": "Conceito de Ulrich Beck sobre ameaças produzidas pela modernização.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Modernidade líquida",
  "clue": "Expressão de Bauman para a instabilidade de vínculos e instituições contemporâneas.",
  "aliases": [],
  "category": "Sociologia"
 },
 {
  "answer": "Soberania",
  "clue": "Autoridade suprema de um Estado em seu território e independência jurídica externa.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "Anarquia internacional",
  "clue": "Ausência de governo central superior aos Estados no sistema mundial.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "Equilíbrio de poder",
  "clue": "Distribuição ou estratégia destinada a impedir predominância incontestável de uma potência.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "Realismo político",
  "clue": "Corrente de RI que enfatiza poder, segurança e interesses estatais.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "Neorrealismo",
  "clue": "Teoria de Kenneth Waltz que destaca a estrutura anárquica do sistema internacional.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "Liberalismo institucional",
  "clue": "Abordagem que explica a cooperação entre Estados por instituições, regras e incentivos.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "Construtivismo",
  "clue": "Corrente de RI que enfatiza normas, identidades e significados compartilhados.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "Escola Inglesa",
  "clue": "Tradição de RI centrada na sociedade internacional e suas instituições.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "Teoria da dependência",
  "clue": "Abordagem que analisa relações assimétricas entre economias centrais e periféricas.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "Sistema-mundo",
  "clue": "Modelo de Wallerstein que analisa a economia mundial por centro, periferia e semiperiferia.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "Interdependência complexa",
  "clue": "Conceito de Keohane e Nye que destaca múltiplos canais de relação e temas entre sociedades.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "Dilema de segurança",
  "clue": "Situação em que medidas defensivas de um Estado aumentam a insegurança de outros.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "Dissuasão",
  "clue": "Estratégia de impedir ações adversárias mediante ameaça crível de custos.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "Contenção",
  "clue": "Estratégia de limitar a expansão de um rival, associada à política norte-americana da Guerra Fria.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "Brinkmanship",
  "clue": "Estratégia de levar uma crise ao limiar de confronto para obter concessões.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "Hard power",
  "clue": "Capacidade de influenciar por coerção militar ou econômica.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "Soft power",
  "clue": "Capacidade de influenciar por atração, legitimidade e persuasão.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "Smart power",
  "clue": "Combinação estratégica de recursos coercitivos e de atração.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "Unilateralismo",
  "clue": "Ação internacional conduzida por um Estado sem coordenação multilateral.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "Multilateralismo",
  "clue": "Coordenação de políticas entre três ou mais Estados com base em regras ou princípios comuns.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "Bilateralismo",
  "clue": "Condução de relações e acordos entre dois Estados ou partes.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "Diplomacia",
  "clue": "Gestão de relações internacionais por negociação e representação.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "Embaixada",
  "clue": "Missão diplomática permanente que representa um Estado perante outro.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "Consulado",
  "clue": "Repartição que presta serviços a nacionais e desempenha funções consulares.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "Persona non grata",
  "clue": "Designação de diplomata considerado inaceitável pelo Estado receptor.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "Imunidade diplomática",
  "clue": "Proteção jurídica destinada ao exercício independente das funções diplomáticas.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "Credenciais",
  "clue": "Documentos que atestam a autoridade de um representante diplomático.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "Mediação",
  "clue": "Método de solução de conflitos em que terceiro auxilia as partes a alcançar acordo.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "Arbitragem internacional",
  "clue": "Resolução de controvérsia por tribunal escolhido ou aceito pelas partes.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "Sanção econômica",
  "clue": "Medida restritiva financeira ou comercial destinada a exercer pressão política.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "Embargo",
  "clue": "Proibição ou restrição oficial ao comércio de determinados bens ou com determinado destino.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "Bloqueio naval",
  "clue": "Operação destinada a impedir acesso marítimo a portos ou áreas costeiras.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "Reconhecimento diplomático",
  "clue": "Ato pelo qual um Estado admite formalmente determinada entidade ou governo nas relações externas.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "Asilo diplomático",
  "clue": "Proteção concedida em instalações diplomáticas, reconhecida especialmente em convenções latino-americanas.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "Refugiado",
  "clue": "Pessoa fora de seu país que se enquadra em critérios jurídicos de proteção internacional.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "Apatridia",
  "clue": "Condição de quem não é considerado nacional por nenhum Estado segundo sua legislação.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "Não devolução",
  "clue": "Princípio que impede transferir pessoas para lugares onde enfrentem riscos graves previstos pelo direito aplicável.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "Direito internacional",
  "clue": "Conjunto de normas que regula relações entre Estados e outros sujeitos internacionais.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "Tratado",
  "clue": "Acordo internacional regido pelo direito internacional, independentemente de sua denominação.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "Jus cogens",
  "clue": "Norma imperativa internacional da qual não se admite derrogação.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "Pacta sunt servanda",
  "clue": "Máxima jurídica segundo a qual tratados em vigor devem ser cumpridos de boa-fé.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "Autodeterminação",
  "clue": "Princípio do direito dos povos de determinar livremente seu estatuto político.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "Integridade territorial",
  "clue": "Princípio que protege a unidade territorial dos Estados contra violações externas.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "Não intervenção",
  "clue": "Princípio que veda ingerência coercitiva nos assuntos reservados à competência estatal.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "Responsabilidade de proteger",
  "clue": "Compromisso internacional de proteção de populações contra quatro categorias de atrocidades.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "Direito humanitário",
  "clue": "Normas que limitam os efeitos dos conflitos armados e protegem pessoas afetadas.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "Crime de guerra",
  "clue": "Violação grave das normas aplicáveis aos conflitos armados que gera responsabilidade penal individual.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "Genocídio",
  "clue": "Atos definidos em tratado praticados com intenção de destruir grupo protegido, total ou parcialmente.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "Corte Internacional de Justiça",
  "clue": "Principal órgão judicial da ONU, que julga controvérsias entre Estados.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "Tribunal Penal Internacional",
  "clue": "Corte permanente que julga indivíduos por determinados crimes internacionais.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "ONU",
  "clue": "Organização fundada em 1945 para promover paz, segurança e cooperação internacionais.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "Conselho de Segurança",
  "clue": "Órgão das Nações Unidas com responsabilidade primária pela paz e segurança internacionais.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "Assembleia Geral",
  "clue": "Órgão deliberativo das Nações Unidas com representação de todos os Estados membros.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "Direito de veto",
  "clue": "Prerrogativa dos cinco membros permanentes de bloquear decisões substantivas do Conselho de Segurança.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "Operações de paz",
  "clue": "Missões internacionais que apoiam a manutenção da paz e processos políticos.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "OTAN",
  "clue": "Aliança de defesa coletiva criada pelo Tratado do Atlântico Norte em 1949.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "União Europeia",
  "clue": "Organização de integração regional derivada das comunidades europeias.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "Mercosul",
  "clue": "Bloco sul-americano criado pelo Tratado de Assunção em 1991.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "ASEAN",
  "clue": "Associação de Nações do Sudeste Asiático fundada em 1967.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "União Africana",
  "clue": "Organização continental africana lançada em 2002.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "OEA",
  "clue": "Organização regional das Américas fundada em 1948.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "BRICS",
  "clue": "Agrupamento cujo nome original deriva de Brasil, Rússia, Índia, China e África do Sul.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "G7",
  "clue": "Fórum informal de sete economias industrializadas que também inclui representação europeia.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "G20",
  "clue": "Fórum de cooperação econômica internacional que reúne grandes economias e organizações regionais.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "FMI",
  "clue": "Instituição de Bretton Woods voltada à estabilidade monetária e ao financiamento de dificuldades externas.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "Banco Mundial",
  "clue": "Instituição multilateral de financiamento e assistência ao desenvolvimento.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "OMC",
  "clue": "Organização que administra regras multilaterais do comércio internacional.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "UNESCO",
  "clue": "Agência da ONU dedicada à educação, ciência e cultura.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "ACNUR",
  "clue": "Agência das Nações Unidas voltada à proteção de refugiados.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "Organização Mundial da Saúde",
  "clue": "Agência especializada das Nações Unidas dedicada à saúde internacional.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "Bretton Woods",
  "clue": "Conferência de 1944 que estabeleceu bases da ordem monetária internacional do pós-guerra.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "Paz de Vestfália",
  "clue": "Tratados de 1648 que encerraram a Guerra dos Trinta Anos e são referência histórica para RI.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "Tratado de Versalhes",
  "clue": "Acordo de 1919 que estabeleceu condições de paz entre Alemanha e potências aliadas.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "Conferência de Bandung",
  "clue": "Encontro afro-asiático de 1955 associado à cooperação anticolonial.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "Movimento dos Não Alinhados",
  "clue": "Agrupamento formalizado em 1961 que buscava autonomia diante dos blocos da Guerra Fria.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "Tratado de Maastricht",
  "clue": "Acordo que instituiu a União Europeia, em vigor desde 1993.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "Acordo de Paris",
  "clue": "Tratado climático adotado em 2015 no âmbito da convenção da ONU.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "Protocolo de Kyoto",
  "clue": "Acordo climático de 1997 que estabeleceu metas para países industrializados.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "Não proliferação nuclear",
  "clue": "Regime e objetivo de impedir a disseminação de armas atômicas.",
  "aliases": [],
  "category": "Relações Internacionais"
 },
 {
  "answer": "Regime internacional",
  "clue": "Conjunto de princípios, normas, regras e procedimentos em determinada área das relações internacionais.",
  "aliases": [],
  "category": "Relações Internacionais"
 }
];
const MAX_LETTER_HINTS = 4;

const state = {
  items: [],
  advanceTimer: null,
  order: [],
  currentPosition: 0,
  currentItem: null,
  revealedIndexes: new Set(),
  correct: 0,
  wrong: 0,
  streak: 0,
  answeredCurrent: false,
  hintShown: false,
  letterHintsUsed: 0,
};

const el = {};

document.addEventListener("DOMContentLoaded", () => {
  cacheElements();
  bindEvents();
  loadDatabase();
});

function cacheElements() {
  [
    "gameLayout", "progressText", "progressBar", "gameTitle", "wordLengthText",
    "secondaryHint", "secondaryHintText", "maskedWord", "guessForm", "guessInput",
    "submitButton", "feedbackText", "letterHintButton", "hintButton", "revealButton", "skipButton", "correctStat",
    "streakStat", "wrongStat", "remainingStat", "accuracyStat", "accuracyBar",
    "databaseStatus", "restartButton", "reloadDatabaseButton", "helpButton",
    "helpDialog", "closeHelpButton", "understoodButton", "endDialog", "endSummary",
    "endScore", "playAgainButton", "loadingLayer", "loadingTitle", "loadingMessage"
  ].forEach((id) => {
    el[id] = document.getElementById(id);
  });
}

function bindEvents() {
  el.guessForm.addEventListener("submit", handleGuess);
  el.skipButton.addEventListener("click", skipCurrent);
  el.revealButton.addEventListener("click", revealCurrent);
  el.letterHintButton.addEventListener("click", revealRandomLetterHint);
  el.hintButton.addEventListener("click", showSecondaryHint);
  el.restartButton.addEventListener("click", () => startNewGame(true));
  el.reloadDatabaseButton.addEventListener("click", () => loadDatabase(true));

  el.helpButton.addEventListener("click", () => el.helpDialog.showModal());
  el.closeHelpButton.addEventListener("click", () => el.helpDialog.close());
  el.understoodButton.addEventListener("click", () => el.helpDialog.close());

  el.playAgainButton.addEventListener("click", () => {
    el.endDialog.close();
    startNewGame(true);
  });

  [el.helpDialog, el.endDialog].forEach((dialog) => {
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
  });
}

function loadDatabase() {
  state.items = WORD_BANK;
  el.databaseStatus.textContent = state.items.length + " palavras";
  el.databaseStatus.title = "Base incorporada, disponível localmente";
  el.gameLayout.setAttribute("aria-busy", "false");
  el.gameLayout.hidden = false;
  hideLoading();
  startNewGame(false);
}

function cancelAdvance() {
  window.clearTimeout(state.advanceTimer);
  state.advanceTimer = null;
}

function startNewGame(announce = false) {
  if (!state.items.length) return;
  cancelAdvance();

  state.order = shuffle([...Array(state.items.length).keys()]);
  state.currentPosition = 0;
  state.correct = 0;
  state.wrong = 0;
  state.streak = 0;
  state.answeredCurrent = false;
  state.hintShown = false;
  state.letterHintsUsed = 0;

  if (el.endDialog.open) el.endDialog.close();
  loadCurrentItem();
  updateStats();

  if (announce) setFeedback("Nova partida iniciada.", "success");
}

function loadCurrentItem() {
  if (state.currentPosition >= state.order.length) {
    finishGame();
    return;
  }

  const itemIndex = state.order[state.currentPosition];
  state.currentItem = state.items[itemIndex];
  state.answeredCurrent = false;
  state.hintShown = false;
  state.letterHintsUsed = 0;

  const answerLength = countLetters(state.currentItem.answer);
  state.revealedIndexes = chooseRevealedIndexes(state.currentItem.answer, getRevealCount(answerLength));

  el.gameTitle.textContent = state.currentItem.clue;
  el.wordLengthText.textContent = `${answerLength} ${answerLength === 1 ? "letra" : "letras"}`;
  el.secondaryHint.hidden = true;
  el.secondaryHintText.textContent = state.currentItem.extraHint || "";
  el.hintButton.hidden = !state.currentItem.extraHint;
  el.hintButton.disabled = false;
  el.hintButton.textContent = "Mostrar dica";
  el.letterHintButton.disabled = false;
  updateLetterHintButton();
  el.guessInput.value = "";
  el.guessInput.disabled = false;
  el.submitButton.disabled = false;
  el.skipButton.disabled = false;
  el.skipButton.textContent = "Pular";
  el.revealButton.disabled = false;
  clearFeedback();

  renderMaskedWord(false);
  updateStats();
  updateProgress();

  requestAnimationFrame(() => el.guessInput.focus({ preventScroll: true }));
}

function getRevealCount(letterCount) {
  if (letterCount <= 4) return Math.min(1, Math.max(0, letterCount - 1));
  if (letterCount <= 7) return 2;
  if (letterCount <= 10) return 3;
  return 4;
}

function chooseRevealedIndexes(answer, revealCount) {
  const characters = Array.from(answer);
  const letterIndexes = [];

  characters.forEach((char, index) => {
    if (isLetterOrNumber(char)) letterIndexes.push(index);
  });

  if (revealCount >= letterIndexes.length) return new Set(letterIndexes);

  // Distribui as revelações pela palavra em vez de concentrá-las no início.
  const chosen = new Set();
  const available = [...letterIndexes];

  while (chosen.size < revealCount && available.length) {
    const randomPosition = Math.floor(Math.random() * available.length);
    chosen.add(available.splice(randomPosition, 1)[0]);
  }

  return chosen;
}

function renderMaskedWord(revealAll = false) {
  el.maskedWord.innerHTML = "";
  const fragment = document.createDocumentFragment();

  Array.from(state.currentItem.answer).forEach((char, index) => {
    if (/\s/u.test(char)) {
      const space = document.createElement("span");
      space.className = "character-space";
      space.setAttribute("aria-hidden", "true");
      fragment.appendChild(space);
      return;
    }

    if (!isLetterOrNumber(char)) {
      const visible = document.createElement("span");
      visible.className = "character-visible";
      visible.textContent = char;
      visible.setAttribute("aria-hidden", "true");
      fragment.appendChild(visible);
      return;
    }

    const slot = document.createElement("span");
    const shouldReveal = revealAll || state.revealedIndexes.has(index);
    slot.className = `letter-slot${shouldReveal ? " revealed" : ""}`;
    slot.textContent = shouldReveal ? char : "";
    slot.setAttribute("aria-hidden", "true");
    fragment.appendChild(slot);
  });

  el.maskedWord.appendChild(fragment);

  const accessibleText = revealAll
    ? `Resposta: ${state.currentItem.answer}`
    : "Palavra parcialmente revelada. Use o contexto para descobrir a resposta.";
  el.maskedWord.setAttribute("aria-label", accessibleText);
}

function handleGuess(event) {
  event.preventDefault();
  if (!state.currentItem || state.answeredCurrent) return;

  const guess = el.guessInput.value.trim();
  if (!guess) {
    setFeedback("Digite uma resposta antes de confirmar.", "error");
    el.guessInput.focus();
    return;
  }

  const accepted = [state.currentItem.answer, ...state.currentItem.aliases];
  const isCorrect = accepted.some((answer) => normalizeForComparison(guess) === normalizeForComparison(answer));

  if (isCorrect) {
    state.correct += 1;
    state.streak += 1;
    state.answeredCurrent = true;
    renderMaskedWord(true);
    setFeedback("Correto. Avançando para a próxima palavra…", "success");
    lockCurrentRound();
    updateStats();
    state.advanceTimer = window.setTimeout(goToNextItem, 850);
  } else {
    state.wrong += 1;
    state.streak = 0;
    setFeedback("Ainda não. Tente outra vez.", "error");
    updateStats();
    selectInputText();
  }
}

function skipCurrent() {
  if (!state.currentItem) return;
  if (state.answeredCurrent) {
    // Only a manually revealed round allows a manual advance.
    if (!el.skipButton.disabled) goToNextItem();
    return;
  }
  state.wrong += 1;
  state.streak = 0;
  state.answeredCurrent = true;
  lockCurrentRound();
  goToNextItem();
}

function revealCurrent() {
  if (!state.currentItem || state.answeredCurrent) return;
  state.wrong += 1;
  state.streak = 0;
  state.answeredCurrent = true;
  renderMaskedWord(true);
  setFeedback(`Resposta: ${state.currentItem.answer}`, "error");
  lockCurrentRound();
  el.skipButton.disabled = false;
  el.skipButton.textContent = "Próxima palavra";
  updateStats();
  el.skipButton.focus({ preventScroll: true });
}

function remainingLetterHints() {
  if (!state.currentItem) return 0;
  const hidden = Array.from(state.currentItem.answer).filter(
    (char, index) => isLetterOrNumber(char) && !state.revealedIndexes.has(index)
  ).length;
  // Reserve the last hidden letter, even in very short answers.
  return Math.max(0, Math.min(MAX_LETTER_HINTS - state.letterHintsUsed, hidden - 1));
}

function revealRandomLetterHint() {
  if (!state.currentItem || state.answeredCurrent || !remainingLetterHints()) return;
  const hiddenLetterIndexes = [];
  Array.from(state.currentItem.answer).forEach((char, index) => {
    if (isLetterOrNumber(char) && !state.revealedIndexes.has(index)) hiddenLetterIndexes.push(index);
  });
  const randomIndex = hiddenLetterIndexes[Math.floor(Math.random() * hiddenLetterIndexes.length)];
  state.revealedIndexes.add(randomIndex);
  state.letterHintsUsed += 1;
  renderMaskedWord(false);
  updateLetterHintButton();

  const remaining = remainingLetterHints();
  setFeedback(remaining
    ? `Uma letra foi revelada. Você ainda pode usar ${remaining} ${remaining === 1 ? "dica" : "dicas"}.`
    : "Dicas de letras esgotadas. Continue tentando ou escolha revelar a resposta ou pular."
  );
}

function updateLetterHintButton() {
  const remaining = remainingLetterHints();
  el.letterHintButton.disabled = remaining === 0 || state.answeredCurrent;
  el.letterHintButton.textContent = remaining
    ? `Dica · ${remaining} ${remaining === 1 ? "restante" : "restantes"}`
    : "Dicas esgotadas";
  el.letterHintButton.setAttribute("aria-label", remaining
    ? `Revelar uma letra aleatória. ${remaining} ${remaining === 1 ? "dica restante" : "dicas restantes"}.`
    : "Dicas de letras esgotadas. Você ainda pode responder."
  );
}

function showSecondaryHint() {
  if (!state.currentItem?.extraHint) return;
  state.hintShown = true;
  el.secondaryHint.hidden = false;
  el.hintButton.disabled = true;
  el.hintButton.textContent = "Dica exibida";
}

function lockCurrentRound() {
  el.guessInput.disabled = true;
  el.submitButton.disabled = true;
  el.skipButton.disabled = true;
  el.revealButton.disabled = true;
  el.letterHintButton.disabled = true;
  el.hintButton.disabled = true;
}

function goToNextItem() {
  state.advanceTimer = null;
  if (!state.items.length) return;
  state.currentPosition += 1;
  loadCurrentItem();
}

function finishGame() {
  state.currentItem = null;
  updateStats();
  updateProgress();
  const attempts = state.correct + state.wrong;
  const accuracy = attempts ? Math.round((state.correct / attempts) * 100) : 0;

  el.endSummary.textContent =
    `Você acertou ${state.correct} ${state.correct === 1 ? "resposta" : "respostas"} ` +
    `e registrou ${state.wrong} ${state.wrong === 1 ? "erro" : "erros"}.`;
  el.endScore.textContent = `${accuracy}%`;

  if (!el.endDialog.open) el.endDialog.showModal();
}

function updateProgress() {
  const total = state.order.length;
  const current = Math.min(state.currentPosition + 1, total);
  const percent = total ? (state.currentPosition / total) * 100 : 0;

  el.progressText.textContent = `${current} de ${total}`;
  el.progressBar.style.width = `${percent}%`;
}

function updateStats() {
  const total = state.order.length || state.items.length;
  const completed = Math.min(state.currentPosition, total);
  const remaining = Math.max(total - completed, 0);
  const attempts = state.correct + state.wrong;
  const accuracy = attempts ? Math.round((state.correct / attempts) * 100) : 0;

  el.correctStat.textContent = String(state.correct);
  el.streakStat.textContent = String(state.streak);
  el.wrongStat.textContent = String(state.wrong);
  el.remainingStat.textContent = String(remaining);
  el.accuracyStat.textContent = `${accuracy}%`;
  el.accuracyBar.style.width = `${accuracy}%`;
}

function normalizeForComparison(value) {
  return String(value)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("pt-BR")
    .replace(/[’‘´`]/g, "'")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim()
    .replace(/\s+/g, " ");
}

function countLetters(value) {
  return Array.from(String(value)).filter(isLetterOrNumber).length;
}

function isLetterOrNumber(char) {
  return /[\p{L}\p{N}]/u.test(char);
}

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function setFeedback(message, type = "") {
  el.feedbackText.textContent = message;
  el.feedbackText.className = `feedback${type ? ` ${type}` : ""}`;
}

function clearFeedback() {
  setFeedback("");
}

function selectInputText() {
  requestAnimationFrame(() => {
    el.guessInput.focus();
    el.guessInput.select();
  });
}

function showLoading(title, message) {
  el.loadingTitle.textContent = title;
  el.loadingMessage.textContent = message;
  el.loadingLayer.hidden = false;
  el.gameLayout.setAttribute("aria-busy", "true");
}

function hideLoading() {
  el.loadingLayer.hidden = true;
}
