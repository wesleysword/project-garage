const produtos = [
  {
    "id": 1,
    "nome": "Bicicleta Vintage Aro 26",
    "vendedor": "Mariana S. ★★★★☆",
    "localizacao": "Tijuca, Rio de Janeiro - RJ",
    "descricao": "Bicicleta de passeio clássica, estilo retrô. Ideal para a cidade. Possui algumas marcas de uso mas está em perfeito estado de funcionamento. Acompanha cestinha.",
    "imagem": "https://static.netshoes.com.br/produtos/bicicleta-milla-vintage-retro-modelo-antigo-aro-26/24/2VR-0000-424/2VR-0000-424_zoom1.jpg?ts=1621582744&ims=1088x",
    "dataEncerramento": "2025-09-25T19:25:47"
  },
  {
    "id": 2,
    "nome": "Câmera Analógica Canon AE-1",
    "vendedor": "Pedro L.",
    "localizacao": "Centro, São Paulo - SP",
    "descricao": "Câmera SLR 35mm clássica, um ícone da fotografia. Lente 50mm f/1.8 incluída. Totalmente funcional, testada com filme.",
    "imagem": "https://cdn.assets.lomography.com/b9/55831b33b98147145ab38396b545aa27acdba0/468x352x2.jpg?auth=ac5990682093edb6ea64cd8f87a1b35419da8cb8",
    "dataEncerramento": "2025-09-27T10:15:30"
  },
  {
    "id": 3,
    "nome": "Coleção de Gibis Turma da Mônica - Anos 90",
    "vendedor": "Carlos F.",
    "localizacao": "Savassi, Belo Horizonte - MG",
    "descricao": "Lote com mais de 30 gibis da Turma da Mônica, edições raras dos anos 90. Ótimo estado de conservação para colecionadores.",
    "imagem": "https://photos.enjoei.com.br/gibi-turma-da-monica-anos-90-10-unidades-85595376/1200xN/czM6Ly9waG90b3MuZW5qb2VpLmNvbS5ici9wcm9kdWN0cy8yNzgyMDA0OC9kYjE2OTMyMjhjMTAwNzNkNjk5YWQ4NTBlMjE5MTZiMy5qcGc",
    "dataEncerramento": "2025-10-02T22:00:00"
  },
  {
    "id": 4,
    "nome": "Máquina de Escrever Olivetti Lettera 32",
    "vendedor": "Ana P.",
    "localizacao": "Asa Norte, Brasília - DF",
    "descricao": "Máquina de escrever portátil, funcionando perfeitamente. Acompanha estojo original. Ideal para escritores e decoração.",
    "imagem": "https://http2.mlstatic.com/D_NQ_NP_2X_771261-MLB85733233194_062025-F.webp",
    "dataEncerramento": "2025-09-26T14:30:15"
  },
  {
    "id": 5,
    "nome": "Violão Acústico Giannini",
    "vendedor": "Lucas M.",
    "localizacao": "Copacabana, Rio de Janeiro - RJ",
    "descricao": "Violão de nylon, ótimo para iniciantes. Possui algumas marcas de uso na lateral, mas a sonoridade está perfeita. Cordas trocadas recentemente.",
    "imagem": "https://http2.mlstatic.com/D_NQ_NP_2X_992418-MLU72646672221_112023-F.webp",
    "dataEncerramento": "2025-10-10T12:00:00"
  },
  {
    "id": 6,
    "nome": "Super Nintendo com 2 Controles",
    "vendedor": "Renata C.",
    "localizacao": "Pinheiros, São Paulo - SP",
    "descricao": "Console Super Nintendo original, um pouco amarelado pelo tempo. Funciona perfeitamente. Acompanha 2 controles e o cartucho Super Mario World.",
    "imagem": "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcR8eE70Y6L1sWAjkdkLzZ_rhwjpKtY4qfGn2rOICgDHUbA1T-lbKu29GMJfJouzi8C8DPafoURrcAcdl-qf67d--rFKc1Rqqx4Mo7GPw8o",
    "dataEncerramento": "2025-09-25T08:55:00"
  },
  {
    "id": 7,
    "nome": "Lote de Discos de Vinil (MPB)",
    "vendedor": "Fernando G.",
    "localizacao": "Lourdes, Belo Horizonte - MG",
    "descricao": "Coleção com 20 LPs de clássicos da MPB, incluindo Caetano, Gil, Gal e Chico Buarque. Capas em bom estado.",
    "imagem": "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcSlp9R6GuBXesoD9_VneJdgX64ut2u0NA4Bki4L8UgZRoZwQBspQGIdpHaQqEur1wkI05UkqKWsGxIcidoyKkzO-6vJIw_xMhTG6hfS4Ac",
    "dataEncerramento": "2025-09-29T23:59:59"
  },
  {
    "id": 8,
    "nome": "Caçamba com entulho",
    "vendedor": "Beatriz V.",
    "localizacao": "Moinhos de Vento, Porto Alegre - RS",
    "descricao": "Caçamba de entulho de 5 m³ (cheia de entulho). Ideal para quem precisa se livrar de resíduos de pequenas e médias reformas ou construções. Em bom estado de conservação, atende a todos os requisitos legais para o descarte de resíduos.",
    "imagem": "https://construconnect.com.br/wp-content/uploads/2025/01/Cacamba-de-Entulho.png",
    "dataEncerramento": "2025-10-08T18:20:00"
  },
  {
    "id": 9,
    "nome": "Apple iPod Classic 80GB",
    "vendedor": "Tiago A.",
    "localizacao": "Jardins, São Paulo - SP",
    "descricao": "iPod Classic 5ª geração. Bateria ainda segura carga, mas não como nova. Roda click wheel funcionando perfeitamente. Alguns riscos na parte de trás.",
    "imagem": "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQ4eaFOfwnmbdaqXW_c9lu-mHpsETykLFzHwnNyqkbMFXQd6b0Y6u82C5NEqmjHBNyNj45czfZYZqkLddQn_bBsdWhecWZJgSUG2IEl3xpmqqtkrGU2Sz8S",
    "dataEncerramento": "2025-09-26T09:00:00"
  },
  {
    "id": 10,
    "nome": "Jogo de Jantar Antigo (20 peças)",
    "vendedor": "Sonia R.",
    "localizacao": "Boa Viagem, Recife - PE",
    "descricao": "Aparelho de jantar de porcelana para 4 pessoas. Design floral delicado. Sem trincas ou lascas. Ótimo para decoração ou uso.",
    "imagem": "https://http2.mlstatic.com/D_NQ_NP_2X_825310-MLU75659038083_042024-F.webp",
    "dataEncerramento": "2025-10-15T20:00:00"
  },
  {
    "id": 11,
    "nome": "Luminária de Lava Laranja",
    "vendedor": "Julia O.",
    "localizacao": "Vila Madalena, São Paulo - SP",
    "descricao": "Luminária de lava dos anos 90, funcionando. Demora um pouco para aquecer, como todas. Efeito hipnotizante.",
    "imagem": "https://ae-pic-a1.aliexpress-media.com/kf/Sa6270ef3e9204fcdb90e2369e23acefbr.jpg_720x720q75.jpg_.avif",
    "dataEncerramento": "2025-09-25T11:45:00"
  },
  {
    "id": 12,
    "nome": "Fliperama Portátil (Bartop)",
    "vendedor": "Marcos P.",
    "localizacao": "Tatuapé, São Paulo - SP",
    "descricao": "Mini fliperama de bancada com centenas de jogos clássicos. Tela de 10 polegadas, controle e botões novos.",
    "imagem": "https://http2.mlstatic.com/D_NQ_NP_2X_839646-MLB91254496978_092025-F.webp",
    "dataEncerramento": "2025-10-01T16:00:00"
  },
  {
    "id": 13,
    "nome": "Walkman Sony Sports Amarelo",
    "vendedor": "Vitor B.",
    "localizacao": "Ipanema, Rio de Janeiro - RJ",
    "descricao": "Walkman a fita cassete, modelo esportivo à prova de respingos. Ícone dos anos 80/90. Funciona com pilhas.",
    "imagem": "https://cdn-cosmos.bluesoft.com.br/products/27242426368",
    "dataEncerramento": "2025-09-28T19:10:00"
  },
  {
    "id": 14,
    "nome": "Mesa de Centro de Madeira Maciça",
    "vendedor": "Clara M.",
    "localizacao": "Águas Claras, Brasília - DF",
    "descricao": "Mesa de centro rústica, pesada e robusta. Apresenta alguns arranhões na superfície, que podem ser lixados.",
    "imagem": "https://http2.mlstatic.com/D_NQ_NP_2X_660347-MLB85080094023_052025-F-mesa-de-centro-canto-70-cm-x-36-cm-madeira.webp",
    "dataEncerramento": "2025-10-05T13:45:00"
  },
  {
    "id": 15,
    "nome": "Teclado Mecânico IBM Modelo M",
    "vendedor": "Rodrigo K.",
    "localizacao": "Centro, Curitiba - PR",
    "descricao": "Lendário teclado IBM de 1987. Todas as teclas funcionando com o clique característico. Precisa de adaptador para USB.",
    "imagem": "https://http2.mlstatic.com/D_NQ_NP_2X_939386-MLA81638197516_012025-F.webp",
    "dataEncerramento": "2025-09-27T21:30:00"
  },
  {
    "id": 16,
    "nome": "Coleção Livros Agatha Christie",
    "vendedor": "Fernanda L.",
    "localizacao": "Graça, Salvador - BA",
    "descricao": "Box com 15 livros da Rainha do Crime. Edições da década de 80. Páginas amareladas, mas em bom estado.",
    "imagem": "https://m.media-amazon.com/images/I/71Q3szH3U4L._SY385_.jpg",
    "dataEncerramento": "2025-10-12T09:00:00"
  },
  {
    "id": 17,
    "nome": "Mega Drive com Jogo Sonic",
    "vendedor": "Eduardo S.",
    "localizacao": "Barra da Tijuca, Rio de Janeiro - RJ",
    "descricao": "Console Mega Drive 3 da Tectoy. Acompanha 1 controle e o cartucho Sonic the Hedgehog. Totalmente funcional.",
    "imagem": "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQUUSOoHiUzPaYBZGOaqFcac5VQwFT_FjOD_d5pY_uEpKpPU0M6b1kAxvQ1xmxLuX4vYXEZGhjRZ3o-vOCN7aj9-6YZBzIEx2sG5E2CkjKL",
    "dataEncerramento": "2025-09-26T17:00:00"
  },
  {
    "id": 18,
    "nome": "Máquina Fotográfica Polaroid",
    "vendedor": "Carla N.",
    "localizacao": "Perdizes, São Paulo - SP",
    "descricao": "Câmera Polaroid OneStep dos anos 80. Não foi testada recentemente pois não tenho filme. Item de colecionador.",
    "imagem": "https://http2.mlstatic.com/D_NQ_NP_2X_952554-MLA74781975827_022024-F.webp",
    "dataEncerramento": "2025-10-03T11:20:00"
  },
  {
    "id": 19,
    "nome": "Monitor de Tubo (CRT) 17 polegadas",
    "vendedor": "Felipe D.",
    "localizacao": "Santo Amaro, São Paulo - SP",
    "descricao": "Monitor CRT ótimo para jogos retrô. Cores vibrantes. Modelo da LG. Pesado, apenas para retirada.",
    "imagem": "https://http2.mlstatic.com/D_NQ_NP_2X_793339-MLB91966211141_092025-F.webp",
    "dataEncerramento": "2025-09-30T15:00:00"
  },
  {
    "id": 20,
    "nome": "Jaqueta de Couro Perfecto",
    "vendedor": "Bruno A.",
    "localizacao": "Bixiga, São Paulo - SP",
    "descricao": "Jaqueta de couro sintético estilo 'Perfecto'. Tamanho M. Usada poucas vezes, em ótimo estado.",
    "imagem": "https://http2.mlstatic.com/D_NQ_NP_2X_757219-MLB83478630230_042025-F-jaqueta-de-couro-masculina-slim-forrada-sem-capuz.webp",
    "dataEncerramento": "2025-10-07T14:00:00"
  },
  {
    "id": 21,
    "nome": "Aparelho de DVD Philips",
    "vendedor": "Márcia G.",
    "localizacao": "Méier, Rio de Janeiro - RJ",
    "descricao": "Leitor de DVD com controle remoto. Funcionando perfeitamente. Ótimo para quem ainda tem coleção de filmes.",
    "imagem": "https://http2.mlstatic.com/D_NQ_NP_2X_831906-MLU75983789835_042024-F.webp",
    "dataEncerramento": "2025-09-25T23:00:00"
  },
  {
    "id": 22,
    "nome": "Jogo de Tabuleiro 'War' Grow",
    "vendedor": "Gustavo H.",
    "localizacao": "Ahú, Curitiba - PR",
    "descricao": "Jogo de estratégia War, edição clássica. Completo, com todas as peças e tabuleiro em bom estado.",
    "imagem": "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcRAZAIPOuTXCWhZAaSL0ChQ9n96AtGx71jgT7TEeKhZ-67gR_gVnIdbjI-wYnePP80qaKV5X-0xnNR7Ef-yZji28i5o1ue4ZWFUE1OG3lDvnbMZFcXzsCSP9R6PLtAL2ZdHO0eBY6b8Kis&usqp=CAc",
    "dataEncerramento": "2025-10-06T10:30:00"
  },
  {
    "id": 23,
    "nome": "Balança de Cozinha Antiga",
    "vendedor": "Helena P.",
    "localizacao": "Lapa, São Paulo - SP",
    "descricao": "Balança mecânica de cozinha, marca Filizola. Pesa até 10kg. Peça decorativa e funcional.",
    "imagem": "https://m.media-amazon.com/images/I/4149c3HTGRL._SY445_SX342_QL70_ML2_.jpg",
    "dataEncerramento": "2025-09-29T12:10:00"
  },
  {
    "id": 24,
    "nome": "Lote de Fitas VHS (Filmes Clássicos)",
    "vendedor": "Sérgio W.",
    "localizacao": "Botafogo, Rio de Janeiro - RJ",
    "descricao": "Caixa com 30 fitas VHS, incluindo De Volta para o Futuro, Indiana Jones e Star Wars. Não sei o estado de conservação das fitas.",
    "imagem": "https://http2.mlstatic.com/D_NQ_NP_2X_751631-MLB88102975250_072025-F.webp",
    "dataEncerramento": "2025-10-11T17:45:00"
  },
  {
    "id": 25,
    "nome": "Cadeira de Escritório Giratória",
    "vendedor": "Vanessa M.",
    "localizacao": "Centro Cívico, Curitiba - PR",
    "descricao": "Cadeira de escritório simples, com ajuste de altura. O estofado tem um pequeno rasgo, mas é confortável.",
    "imagem": "https://http2.mlstatic.com/D_NQ_NP_2X_699510-MLA87193170624_072025-F.webp",
    "dataEncerramento": "2025-09-28T08:00:00"
  },
  {
    "id": 26,
    "nome": "Toca-Discos Gradiente",
    "vendedor": "Ricardo T.",
    "localizacao": "Pampulha, Belo Horizonte - MG",
    "descricao": "Toca-discos necessitando de reparo. A rotação está irregular. Agulha nova. Para quem entende e quer consertar.",
    "imagem": "https://http2.mlstatic.com/D_NQ_NP_2X_854453-MLU75592382231_042024-F.webp",
    "dataEncerramento": "2025-10-18T19:00:00"
  },
  {
    "id": 27,
    "nome": "Estante de Aço Industrial",
    "vendedor": "Laura B.",
    "localizacao": "Santa Cecília, São Paulo - SP",
    "descricao": "Estante com 5 prateleiras de aço e estrutura preta. Estilo industrial. Ótima para livros ou plantas.",
    "imagem": "https://http2.mlstatic.com/D_NQ_NP_2X_619929-MLB88218300210_072025-F-estante-de-aco-prateleira-armario-60cm-6-divisoria-spintura.webp",
    "dataEncerramento": "2025-09-27T13:15:00"
  },
  {
    "id": 28,
    "nome": "Miniatura Carros Hot Wheels (Lote)",
    "vendedor": "Alex F.",
    "localizacao": "Mooca, São Paulo - SP",
    "descricao": "Coleção com cerca de 50 carrinhos Hot Wheels de diversas épocas. Alguns raros. Vendo apenas o lote completo.",
    "imagem": "https://m.media-amazon.com/images/I/71wl9qw9U6L._AC_SX679_.jpg",
    "dataEncerramento": "2025-10-04T20:50:00"
  },
  {
    "id": 29,
    "nome": "Telefone de Disco Antigo",
    "vendedor": "Maria E.",
    "localizacao": "Flamengo, Rio de Janeiro - RJ",
    "descricao": "Telefone de disco vermelho. Não funciona em linhas digitais, apenas como peça de decoração.",
    "imagem": "https://http2.mlstatic.com/D_NQ_NP_2X_930917-CBT89933642868_082025-F-telefone-de-discagem-rotativa-vintage-com-toque-de-telefone.webp",
    "dataEncerramento": "2025-10-01T23:59:00"
  },
  {
    "id": 30,
    "nome": "Bicicleta Ergométrica Caloi",
    "vendedor": "José P.",
    "localizacao": "Gutierrez, Belo Horizonte - MG",
    "descricao": "Bicicleta ergométrica vertical, modelo antigo, mas funcionando. Marcador de distância e velocidade não funciona.",
    "imagem": "https://m.media-amazon.com/images/I/51Qmjq0yHsL.__AC_SX300_SY300_QL70_ML2_.jpg",
    "dataEncerramento": "2025-10-09T08:30:00"
  },
  {
    "id": 31,
    "nome": "Espelho Veneziano Pequeno",
    "vendedor": "Luiza S.",
    "localizacao": "Higienópolis, São Paulo - SP",
    "descricao": "Espelho com moldura estilo veneziano. Pequeno, ideal para lavabo ou hall de entrada. 40x60cm.",
    "imagem": "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQeEdldBl1uW87r2O7SRfpI_vew5khtsUfgJqbgaXIEMT_nZYOOMrskCINJUQgwkQhCXY0Vxw5hk_A2fWFtk3kqyXdqMjBeYZczL9EsPX_JkxfFKXa0RRyrJsK6AQly52f8eJ2P9ozpuYc&usqp=CAc",
    "dataEncerramento": "2025-09-26T00:00:00"
  },
  {
    "id": 32,
    "nome": "Game Boy Color Roxo",
    "vendedor": "Daniel C.",
    "localizacao": "Vila Mariana, São Paulo - SP",
    "descricao": "Game Boy Color roxo translúcido. Tampa da pilha está frouxa. Tela sem riscos. Acompanha cartucho Pokémon Blue.",
    "imagem": "https://m.media-amazon.com/images/I/51GBZigqDeL.__AC_SX300_SY300_QL70_ML2_.jpg",
    "dataEncerramento": "2025-10-13T21:00:00"
  },
  {
    "id": 33,
    "nome": "Máquina de Costura Singer Antiga",
    "vendedor": "Teresa M.",
    "localizacao": "Petrópolis, Porto Alegre - RS",
    "descricao": "Máquina de costura de pedal, em gabinete de madeira. Não sei se funciona, usada como decoração. Peça linda.",
    "imagem": "https://http2.mlstatic.com/D_NQ_NP_2X_720498-MLU54959430637_042023-F.webp",
    "dataEncerramento": "2025-09-28T11:00:00"
  },
  {
    "id": 34,
    "nome": "Tapete Persa (Réplica)",
    "vendedor": "Patrícia A.",
    "localizacao": "Jardim Botânico, Rio de Janeiro - RJ",
    "descricao": "Tapete 2x3m, estilo persa. Não é original. Precisa de uma lavagem, mas não tem rasgos.",
    "imagem": "https://http2.mlstatic.com/D_NQ_NP_2X_803605-MLB75835422280_042024-F.webp",
    "dataEncerramento": "2025-10-14T15:30:00"
  },
  {
    "id": 35,
    "nome": "Patinete Bandeirante Anos 80",
    "vendedor": "André F.",
    "localizacao": "Tatuapé, São Paulo - SP",
    "descricao": "Patinete de ferro, um clássico da infância. Com marcas de ferrugem que dão estilo. Rodas ok.",
    "imagem": "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcSASiGwPdliFP7gW9ZZwrcBabD17pmuVRX8t7gMTjPSWPk3JDAOmc_RqY0v7IAaCmyBiWX4JUPhfYMwh0W3teGTxoHznwuX-fY74qBEeg7Tkf_hsFO0UkZjynm2ahfuXJPO4s5E340gjA&usqp=CAc",
    "dataEncerramento": "2025-09-30T18:00:00"
  },
  {
    "id": 36,
    "nome": "Luminária de Chão com Cúpula",
    "vendedor": "Sofia L.",
    "localizacao": "Batel, Curitiba - PR",
    "descricao": "Luminária de piso com haste de metal e cúpula de tecido. Funcionando. Cúpula um pouco amarelada.",
    "imagem": "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcQ7TSiGH9N4RPaA9BrRrbMdCihx1ZusHazJshWn_bB7KafBujJkA5fNKn7XeBXbxEPOr92H2ETHIQHNjQsqkHtFVODyFHBlYfMV6dRSN_50ZohosWNmBcMLQxlGM49zd3-_tueicQ&usqp=CAc",
    "dataEncerramento": "2025-10-16T10:00:00"
  },
  {
    "id": 37,
    "nome": "Furadeira Bosch Hobby",
    "vendedor": "Roberto G.",
    "localizacao": "Casa Verde, São Paulo - SP",
    "descricao": "Furadeira de impacto, modelo antigo. Potente e funcionando. Acompanha maleta e algumas brocas.",
    "imagem": "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcSAUMk6TsYYIOpISQjX03lkQ4lhKJk7b0MebdrpWOhxlpFTQjiOedoH95H7_ieqCsMNC69Mh8rjp0Wg5NeXF5_jwTLYCasFaw3NnWF6mARMJGWeazmUvJ419u-slwfoyZIpsYVUydbw5Ww&usqp=CAc",
    "dataEncerramento": "2025-09-27T07:45:00"
  },
  {
    "id": 38,
    "nome": "Caixa de Som Amplificada",
    "vendedor": "Isabela R.",
    "localizacao": "Santana, São Paulo - SP",
    "descricao": "Caixa de som pequena, marca Frahm. Entrada P10. Um pouco de chiado no botão de volume.",
    "imagem": "https://http2.mlstatic.com/D_NQ_NP_2X_644222-MLB90872334243_082025-F-caixa-amplificada-ll-lx-60-cubo-guitarra-violo-mic-som-tv.webp",
    "dataEncerramento": "2025-10-02T12:30:00"
  },
  {
    "id": 39,
    "nome": "Mochila de Lona para Viagem",
    "vendedor": "Rafael P.",
    "localizacao": "Laranjeiras, Rio de Janeiro - RJ",
    "descricao": "Mochilão de lona, 60 litros. Resistente, com várias viagens nas costas. Zíperes todos funcionando.",
    "imagem": "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcSTjtcyLUR3Kj939cmJymMmZk06F7KKWfYBvl3BWLxpYdtCPcWFb95_2zggP4Me3RitMOUObEhVFEWrQBEQAnnbvh_qaPgg_FKjUqxVpWerypXzqhH3_F1mSKTQoU5bUSXkCzHg_g&usqp=CAc",
    "dataEncerramento": "2025-10-20T22:00:00"
  },
  {
    "id": 40,
    "nome": "Relógio de Parede de Estação",
    "vendedor": "Cristina B.",
    "localizacao": "Funcionários, Belo Horizonte - MG",
    "descricao": "Relógio de parede dupla face, estilo estação de trem. Estrutura de metal. Funcionando a pilha.",
    "imagem": "https://m.media-amazon.com/images/I/61uIiVxW4NL.__AC_SX300_SY300_QL70_ML2_.jpg",
    "dataEncerramento": "2025-10-05T19:00:00"
  },
  {
    "id": 41,
    "nome": "Saga Crepúsculo (4 Livros)",
    "vendedor": "Gabriela M.",
    "localizacao": "Recreio, Rio de Janeiro - RJ",
    "descricao": "Coleção completa com os 4 livros da saga. Edição brochura. Em bom estado.",
    "imagem": "https://http2.mlstatic.com/D_NQ_NP_2X_962624-MLB31029938717_062019-F.webp",
    "dataEncerramento": "2025-09-29T09:45:00"
  },
  {
    "id": 42,
    "nome": "Lousa Mágica Elka",
    "vendedor": "Sandra H.",
    "localizacao": "Saúde, São Paulo - SP",
    "descricao": "Brinquedo clássico dos anos 80. A tela está um pouco escura, mas ainda funciona para desenhar e apagar.",
    "imagem": "https://http2.mlstatic.com/D_NQ_NP_2X_824403-MLU71128084654_082023-F.webp",
    "dataEncerramento": "2025-10-17T11:10:00"
  },
  {
    "id": 43,
    "nome": "Faqueiro Inox Tramontina (Incompleto)",
    "vendedor": "Otávio N.",
    "localizacao": "Bela Vista, São Paulo - SP",
    "descricao": "Faqueiro com cerca de 40 peças. Faltam alguns garfos e facas de sobremesa. Ótimo para o dia a dia.",
    "imagem": "https://m.media-amazon.com/images/I/91IJmyNPebL.__AC_SY300_SX300_QL70_ML2_.jpg",
    "dataEncerramento": "2025-10-03T14:25:00"
  },
  {
    "id": 44,
    "nome": "Prancha de Surf antiga",
    "vendedor": "Miguel A.",
    "localizacao": "Itapuã, Salvador - BA",
    "descricao": "Pranchão longboard antigo, com várias marcas de uso e reparos. Ideal para decoração ou para quem quer restaurar.",
    "imagem": "https://http2.mlstatic.com/D_NQ_NP_796511-MLB76617061744_062024-O.webp",
    "dataEncerramento": "2025-10-21T16:00:00"
  },
  {
    "id": 45,
    "nome": "Tênis All Star Vermelho (Tam. 39)",
    "vendedor": "Larissa F.",
    "localizacao": "Glória, Rio de Janeiro - RJ",
    "descricao": "All Star de cano alto, vermelho. Usado, a lona está um pouco desbotada, mas a sola está boa.",
    "imagem": "https://http2.mlstatic.com/D_NQ_NP_2X_849454-MLB84208183095_042025-F-tnis-converse-chuck-taylor-all-star-cano-alto-feminino.webp",
    "dataEncerramento": "2025-09-28T16:50:00"
  },
  {
    "id": 46,
    "nome": "Cesto de Piquenique de Vime",
    "vendedor": "Camila R.",
    "localizacao": "Jardim Paulista, São Paulo - SP",
    "descricao": "Cesto de vime com alça e tampa. Não acompanha utensílios. Perfeito para um piquenique charmoso.",
    "imagem": "https://http2.mlstatic.com/D_NQ_NP_2X_768309-MLB85390877986_062025-F-cesta-piquenique-vime-extra-grande-60cm-com-forro-gg.webp",
    "dataEncerramento": "2025-10-19T13:00:00"
  },
  {
    "id": 47,
    "nome": "Playstation 1 com 1 Controle",
    "vendedor": "Igor L.",
    "localizacao": "Aclimação, São Paulo - SP",
    "descricao": "Primeiro Playstation, modelo 'tijolão'. Chipado (não sei se funciona). Acompanha 1 controle e cabos.",
    "imagem": "https://http2.mlstatic.com/D_NQ_NP_2X_787528-MLB90206474616_082025-F-sony-playstation-1-fat-ps-one-ps1.webp",
    "dataEncerramento": "2025-10-01T10:00:00"
  },
  {
    "id": 48,
    "nome": "Óculos de Sol Ray-Ban Aviador",
    "vendedor": "Flávia P.",
    "localizacao": "Leblon, Rio de Janeiro - RJ",
    "descricao": "Modelo aviador clássico, armação dourada. A lente tem um pequeno risco que não atrapalha a visão.",
    "imagem": "https://m.media-amazon.com/images/I/51tcjGr0dYL._AC_SX679_.jpg",
    "dataEncerramento": "2025-10-22T23:59:59"
  },
  {
    "id": 49,
    "nome": "Liquidificador Walita Vermelho",
    "vendedor": "Elza S.",
    "localizacao": "Santa Teresa, Rio de Janeiro - RJ",
    "descricao": "Liquidificador vintage dos anos 70/80. Copo de vidro. Motor forte e funcionando.",
    "imagem": "https://m.media-amazon.com/images/I/61MvkaL1qFL.__AC_SX300_SY300_QL70_ML2_.jpg",
    "dataEncerramento": "2025-09-30T20:20:00"
  },
  {
    "id": 50,
    "nome": "Mapa Mundi Escolar Antigo",
    "vendedor": "Jorge B.",
    "localizacao": "Consolação, São Paulo - SP",
    "descricao": "Mapa político do mundo em formato de pôster para sala de aula. Um pouco amarelado nas bordas. Mostra a URSS.",
    "imagem": "https://m.media-amazon.com/images/I/61mxYyhhouL.__AC_SX300_SY300_QL70_ML2_.jpg",
    "dataEncerramento": "2025-10-23T18:00:00"
  },
  {
    "id": 51,
    "nome": "Abajur de Toque com 3 intensidades",
    "vendedor": "Alice D.",
    "localizacao": "Cruzeiro, Belo Horizonte - MG",
    "descricao": "Abajur de metal que liga, muda a intensidade e desliga com o toque. Cúpula de vidro fosco.",
    "imagem": "https://m.media-amazon.com/images/I/515IzomySAL.__AC_SY445_SX342_QL70_ML2_.jpg",
    "dataEncerramento": "2025-10-06T22:15:00"
  },
  {
    "id": 52,
    "nome": "Kit de Jardinagem (Pá, Garfo, Rastelo)",
    "vendedor": "Roberto M.",
    "localizacao": "Urca, Rio de Janeiro - RJ",
    "descricao": "Pequeno kit de ferramentas manuais para jardinagem. Cabos de madeira. Com um pouco de ferrugem de uso.",
    "imagem": "https://m.media-amazon.com/images/I/A1na0ewvASL._AC_SX679_.jpg",
    "dataEncerramento": "2025-10-24T12:00:00"
  },
  {
    "id": 53,
    "nome": "Máquina de Waffle",
    "vendedor": "Tatiana N.",
    "localizacao": "Perdizes, São Paulo - SP",
    "descricao": "Máquina de waffle antiaderente. Usada poucas vezes. Faz waffles redondos.",
    "imagem": "https://m.media-amazon.com/images/I/61xAHOkgtDL.__AC_SX300_SY300_QL70_ML2_.jpg",
    "dataEncerramento": "2025-10-08T15:00:00"
  },
  {
    "id": 54,
    "nome": "Caixa com Peças de Lego Sortidas",
    "vendedor": "Paulo H.",
    "localizacao": "Brooklin, São Paulo - SP",
    "descricao": "Caixa de sapatos cheia de peças de Lego de vários kits. Não garanto que monte algo específico. Ideal para criação livre.",
    "imagem": "https://m.media-amazon.com/images/I/81sXyDjMOPL._AC_SX679_.jpg",
    "dataEncerramento": "2025-10-25T09:30:00"
  }
];

let currentPage = 1;
const itemsPerPage = 40;
let currentProductList = produtos;
let activeInterval = null;


function renderizarProdutos() {
  const listaDeProdutos = document.getElementById('product-list');
  if (!listaDeProdutos) return;

  listaDeProdutos.innerHTML = '';

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const produtosDaPagina = currentProductList.slice(startIndex, endIndex);

  if (produtosDaPagina.length === 0) {
    listaDeProdutos.innerHTML = '<p class="col-12 text-center text-muted">Nenhum item encontrado com os filtros selecionados.</p>';
    renderizarPaginacao();
    return;
  }

  produtosDaPagina.forEach(produto => {
    const cardHtml = `
      <div class="col">
        <div class="card h-100 shadow-sm">
          <img src="${produto.imagem}" class="card-img-top" alt="${produto.nome}">
          <div class="card-body d-flex flex-column">
            <h5 class="card-title">${produto.nome}</h5>
            <p class="card-text text-muted flex-grow-1"><i class="bi bi-geo-alt-fill me-1"></i>${produto.localizacao}</p>
            
            <div class="countdown-container text-center my-2">
                <small class="text-muted">Encerra em:</small>
                <p id="countdown-${produto.id}" class="countdown-timer fw-bold" data-end-time="${produto.dataEncerramento}"></p>
            </div>

            <a href="produto.html?id=${produto.id}" class="btn btn-primary w-100 mt-auto">Ver Detalhes</a>
          </div>
        </div>
      </div>
    `;
    listaDeProdutos.innerHTML += cardHtml;
  });

  iniciarContadores();
  renderizarPaginacao();
}

function renderizarPaginacao() {
    const paginationContainer = document.getElementById('pagination-container');
    if (!paginationContainer) return;

    paginationContainer.innerHTML = '';
    const totalPages = Math.ceil(currentProductList.length / itemsPerPage);

    if (totalPages <= 1) return;

    const ul = document.createElement('ul');
    ul.className = 'pagination justify-content-center';

    const createPageItem = (text, pageNumber, isDisabled = false, isActive = false) => {
        const li = document.createElement('li');
        li.className = 'page-item';
        if (isDisabled) li.classList.add('disabled');
        if (isActive) li.classList.add('active');
        
        const a = document.createElement('a');
        a.className = 'page-link';
        a.href = '#';
        a.innerHTML = text;
        a.addEventListener('click', (e) => {
            e.preventDefault();
            if (!isDisabled && !isActive) {
                currentPage = pageNumber;
                renderizarProdutos();
                window.scrollTo(0, 0);
            }
        });
        li.appendChild(a);
        return li;
    };

    ul.appendChild(createPageItem('&laquo;', currentPage - 1, currentPage === 1));

    for (let i = 1; i <= totalPages; i++) {
        ul.appendChild(createPageItem(i, i, false, i === currentPage));
    }

    ul.appendChild(createPageItem('&raquo;', currentPage + 1, currentPage === totalPages));
    
    paginationContainer.appendChild(ul);
}

function iniciarContadores() {
  if (activeInterval) {
    clearInterval(activeInterval);
  }

  const contadores = document.querySelectorAll('.countdown-timer');
  if (contadores.length === 0) return;

  activeInterval = setInterval(() => {
    contadores.forEach(contador => {
      const dataFim = new Date(contador.dataset.endTime).getTime();
      const agora = new Date().getTime();
      const diferenca = dataFim - agora;

      if (diferenca > 0) {
        const dias = Math.floor(diferenca / (1000 * 60 * 60 * 24));
        const horas = Math.floor((diferenca % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutos = Math.floor((diferenca % (1000 * 60 * 60)) / (1000 * 60));
        const segundos = Math.floor((diferenca % (1000 * 60)) / 1000);
        contador.innerHTML = `${dias}d ${horas}h ${minutos}m ${segundos}s`;
      } else {
        contador.innerHTML = "Encerrado!";
        contador.classList.add('text-danger');
      }
    });
  }, 1000);
}

function aplicarTodosFiltros() {
  const searchInput = document.getElementById('search-input');
  const searchTerm = searchInput ? searchInput.value.trim().toLowerCase() : "";

  let produtosFiltrados = produtos;

  if (searchTerm) {
    produtosFiltrados = produtosFiltrados.filter(p => p.nome.toLowerCase().includes(searchTerm));
  }

  currentProductList = produtosFiltrados; 
  currentPage = 1; 
  renderizarProdutos();
}

document.addEventListener('DOMContentLoaded', () => {
  const searchForm = document.getElementById('search-form');

  if (searchForm) {
    searchForm.addEventListener('submit', (event) => {
      event.preventDefault();
      aplicarTodosFiltros();
    });
  }

  renderizarProdutos();
});