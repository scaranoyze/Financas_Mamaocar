/*
 * MAMÃO CAR — EDITE AS INFORMAÇÕES NESTE ARQUIVO
 *
 * Valores: use números em REAIS, com ponto para centavos.
 *   R$ 55.000,00 = 55000     R$ 1.791,32 = 1791.32
 * Não escreva "R$", pontos de milhar ou vírgulas dentro de um valor.
 * Datas: "AAAA-MM-DD". Exemplo: "2026-09-10". Sem data: "".
 * Textos: mantenha entre aspas. Separe os itens com vírgulas.
 * Totais e lucros são calculados automaticamente; não precisam ser digitados.
 * Após salvar no GitHub, aguarde a publicação e recarregue o site nos celulares.
 */

window.DADOS_MAMAOCAR = {
  // 1. IDENTIFICAÇÃO DA LOJA
  loja: "Mamão Car",

  // 2. VEÍCULOS
  // Cada veículo é um bloco { ... }. Para cadastrar outro, copie o modelo
  // comentado no fim deste arquivo e coloque-o dentro desta lista.
  veiculos: [
    // JEEP RENEGADE 2019
    {
      id: "r19", // Identificador único: não repita em outro veículo.
      nome: "VENDIDO Jeep Renegade 2019",
      socios: "Marcelo / Nel",
      dataEntrada: "2026-07-24",
      valorCompra: 58000,
      vendaPrevista: 72000, // Edite aqui o valor pretendido de venda.

      // Serviços e despesas deste veículo. Para adicionar, copie uma linha.
      custos: [
        { descricao: "4 pneus novos", valor: 1791.32, data: "2026-07-24" },
        { descricao: "Suspensão Beneta", valor: 66, data: "2026-07-24" },
        { descricao: "Galego Suspensão", valor: 394, data: "2026-07-24" },
        { descricao: "Alinhamento e balanceamento", valor: 180, data: "2026-07-24" },
        { descricao: "Retrovisor (lente do pisca)", valor: 80, data: "2026-07-27" },
        { descricao: "Jorge som Mamão", valor: 388, data: "2026-07-27" },
        { descricao: "Limpa do para-brisa", valor: 50, data: "2026-07-27" },
        { descricao: "Emissão documento do Onix de Nel (DUT)", valor: 80, data: "2026-07-27" },
        { descricao: "Pintura Adson", valor: 800, data: "2026-07-27" },
        { descricao: "Rene", valor: 800, data: "2026-08-05" },
        { descricao: "Lavagem", valor: 230, data: "2026-08-11" },
        { descricao: "Polimento", valor: 250, data: "2026-08-11" },
        { descricao: "Gasolina", valor: 50, data: "2026-08-11" },
        { descricao: "Fita dupla face", valor: 40, data: "2026-08-11" },
        { descricao: "Jorge som Marcelo", valor: 50, data: "2026-08-12" },
        { descricao: "Roquinho (vazamento de oleo)", valor: 370, data: "2026-09-25" },
        { descricao: "Gasolina (Gil)", valor: 50, data: "2026-09-25" },
        { descricao: "Gasolina (fotos)", valor: 50, data: "2026-10-13" },
        { descricao: "Gasolina (buscar nel)", valor: 40, data: "2026-10-16" },
      ],
    },

    // JEEP RENEGADE 2018
    {
      id: "r18", // Identificador único: não repita em outro veículo.
      nome: "VENDIDO Renegade Branco 2018 LUCRO: R$ 8.276,00 Data: 15/09/2026",
      socios: "Marcelo / Marcelo / Gil",
      dataEntrada: "2026-07-28",
      valorCompra: 56000,
      vendaPrevista: 0, // Edite aqui o valor pretendido de venda.

      // Serviços e despesas deste veículo. Para adicionar, copie uma linha.
      custos: [
        { descricao: "Propaganda", valor: 500, data: "2026-07-31" },
        { descricao: "Remoção reboque", valor: 100, data: "2026-07-31" },
        { descricao: "Rene", valor: 900, data: "2026-08-05" },
        { descricao: "Polimento", valor: 220, data: "2026-08-05" },
        { descricao: "Gasolina", valor: 50, data: "2026-08-05" },
        { descricao: "Despachante (transferência para o nome da loja)", valor: 1180, data: "2026-09-03" },
        { descricao: "Vistoria + cartório (Mamão)", valor: 382, data: "2026-09-03" },
        { descricao: "Higienização", valor: 150, data: "2026-09-08" },
        { descricao: "gasolina", valor: 50, data: "2026-09-11" },
        { descricao: "Cartorio e Atpv Cartorio", valor: 102, data: "2026-09-15" },
        { descricao: "Comissão Leo", valor: 90, data: "2026-09-15" },
      ],
    },

    // FOX CONNECT 2018 1.6 BRANCO
    {
      id: "fox-connect-2018-branco-marcelo", // Identificador único: não repita em outro veículo.
      nome: "VENDIDO Fox Connect 2018 1.6 branco (21/09/2026) LUCRO: R$2.747",
      socios: "Marcelo",
      dataEntrada: "2026-08-31",
      valorCompra: 48700,
      vendaPrevista: 55000, // Edite aqui o valor pretendido de venda.

      // Serviços e despesas deste veículo. Para adicionar, copie uma linha.
      custos: [
        { descricao: "Baixa gravame", valor: 90, data: "" },
        { descricao: "Gasolina", valor: 50, data: "" },
        { descricao: "Propaganda setembro", valor: 500, data: "" },
        { descricao: "Martelinho", valor: 300, data: "2026-09-03" },
        { descricao: "Higienização", valor: 150, data: "2026-09-08" },
        { descricao: "Bateria Luciano", valor: 350, data: "2026-09-10" },
        { descricao: "gasolina (fechar negociação)", valor: 50, data: "2026-09-17" },
        { descricao: "gasolina (amarok)", valor: 150, data: "2026-09-23" },
        { descricao: "gasolina (mostrar carro)", valor: 80, data: "2026-09-23" },
        { descricao: "Taxa desalienação", valor: 91, data: "2026-09-23" },
        { descricao: "almoço", valor: 277, data: "2026-09-23" },
        { descricao: "entregar carro", valor: 100, data: "2026-09-23" },
        { descricao: "Vistoria", valor: 360, data: "2026-09-23" },
        { descricao: "ATPV", valor: 80, data: "2026-09-23" },
        { descricao: "Selo", valor: 22, data: "2026-09-23" },
        { descricao: "selo", valor: 22, data: "2026-09-23" },
        { descricao: "transferencia ", valor: 771, data: "2026-09-23" },
        { descricao: "documento hb20x azul 2015 (2 crlvs)", valor: 50, data: "2026-09-23" },
      ],
    },

    {
      id: "Upi-2016-cinza",
      nome: "Upi 2016 cinza",
      socios: "Marcelo",
      dataEntrada: "2026-09-11",
      valorCompra: 39000,
      vendaPrevista: 48900,
      custos: [
        { descricao: "Parabrisa", valor: 950, data: "2026-09-11" },
        { descricao: "2 Pneus", valor: 586, data: "2026-09-11" },
        { descricao: "som (retirada)", valor: 50, data: "2026-09-11" },
        { descricao: "Marco Peças (suspensão)", valor: 200, data: "2026-09-15" },
        { descricao: "Mao de obra (suspensão mamao)", valor: 200, data: "2026-09-15" },
        { descricao: "Bomba de alta baixa (Material)", valor: 1200, data: "2026-09-18" },
        { descricao: "JP manuntenção", valor: 1000, data: "2026-09-22" },
        { descricao: "gasolina", valor: 70, data: "2026-09-23" },
        { descricao: "bico injetores", valor: 1300, data: "2026-09-30" },
        { descricao: "gasolina", valor: 50, data: "2026-10-09" },
        { descricao: "gasolina", valor: 60, data: "2026-10-23" },
        { descricao: "pintura parachoque", valor: 1000, data: "2026-10-29" },
        { descricao: "limpeza farol", valor: 150, data: "2026-11-04" },
        { descricao: "gasolina ", valor: 50, data: "2026-11-05" },
        { descricao: "carranca polimento ", valor: 300, data: "2026-11-10" },
      ],
    },
    {
      id: "HBVinteX",
      nome: "VENDIDO HB20X 1.6 2016",
      socios: "MARCELO/MARCELO/GIL",
      dataEntrada: "2026-09-15",
      valorCompra: 55200,
      vendaPrevista: 63000,
      custos: [
        { descricao: "adson pintura", valor: 350, data: "2026-09-17" },
        { descricao: "gasolina", valor: 50, data: "2026-09-18" },
        { descricao: "risadinha (paralama)", valor: 50, data: "2026-09-23" },
        { descricao: "gasolina (mamao fotos)", valor: 50, data: "2026-09-23" },
        { descricao: "Carranca Polimento", valor: 100, data: "2026-09-23" },
        { descricao: "MAO DE OBRA ROQUINHO", valor: 200, data: "2026-09-24" },
        { descricao: "caixa parado", valor: 500, data: "2026-10-01" },
        { descricao: "lampada", valor: 15, data: "2026-10-05" },
        { descricao: "manunteção da roda (tom)", valor: 850, data: "2026-10-06" },
        { descricao: "Limpeza de roda  ", valor: 40, data: "2026-10-06" },
        { descricao: "Pintura parachoque  ", valor: 300, data: "2026-10-07" },
        { descricao: "Gasolina  ", valor: 50, data: "2026-10-07" },
        { descricao: "Paleta  ", valor: 20, data: "2026-10-20" },
        { descricao: "furo do pneu  ", valor: 20, data: "2026-10-21" },

      ],
    },
    
    {
      id: "RenegadeLGTD",
      nome: "VENDIDO Renegade Longitude 2017 DATA: 09/10/2026",
      socios: "Marcelo",
      dataEntrada: "2026-09-15",
      valorCompra: 60000,
      vendaPrevista: 65000,
      custos: [
        { descricao: "IPVA + Licenciamento", valor: 1945.25, data: "2026-09-15" },
        { descricao: "Gasolina (fotos)", valor: 50, data: "2026-09-15" },
        { descricao: "Gasolina GIL", valor: 50, data: "2026-09-17" },
        { descricao: "Peça do HB20x azul 290 a peça(retorno). Mais 380 Mao de obra Jeep (sensor ABS)", valor: 670, data: "2026-09-18" },
        { descricao: "Peça Suspensão", valor: 338, data: "2026-09-22" },
        { descricao: "Mao de obra (suspensão)", valor: 120, data: "2026-09-22" },
        { descricao: "Gasolina (fotos)", valor: 50, data: "2026-09-24" },
      ],
    },
    {
      id: "Uno",
      nome: "Uno Way 2013",
      socios: "Marcelo",
      dataEntrada: "2026-11-16",
      valorCompra: 22000,
      vendaPrevista: 27000,
      custos: [
        { descricao: "Spray ", valor: 30, data: "2026-11-24" },
        { descricao: "limpeza (cabeleleira", valor: 170, data: "2026-11-24" },
        { descricao: "polimento (risadinha) ", valor: 200, data: "2026-11-24" },
        { descricao: "bateria ", valor: 330, data: "2026-11-24" },
        { descricao: "gasolina ", valor: 50, data: "2026-11-24" },

      ],
    },{
      id: "CitroenC3",
      nome: "VENDIDO Citroen C3 2018 1.6 Action DATA: 26/10/2026",
      socios: "Marcelo",
      dataEntrada: "2026-09-24",
      valorCompra: 42400,
      vendaPrevista: 52000,
      custos: [
        { descricao: "Gasolina (levar para cegonha)", valor: 50, data: "2026-09-25" },
        { descricao: "Adson (pintura)", valor: 2500, data: "2026-09-29" },
        { descricao: "REMOÇÃO DAS CAMERAS", valor: 150, data: "2026-10-02" },
        { descricao: "aditivo (marcos)", valor: 30, data: "2026-10-08" },
        { descricao: "Polimento", valor: 250, data: "2026-10-08" },
        { descricao: "gasolina", valor: 50, data: "2026-10-08" },
        { descricao: "carranca", valor: 200, data: "2026-10-09" },
        { descricao: "tampa do reservatorio da agua do esguicho", valor: 20, data: "2026-10-14" },
        { descricao: "gasolina (fotos)", valor: 50, data: "2026-10-15" },
        { descricao: "gasolina (mostrar carro mamão))", valor: 50, data: "2026-10-20" },
        { descricao: "buscar dinheiro em nel (mamão)", valor: 30, data: "2026-10-20" },
        { descricao: "gasolina pra cliente", valor: 100, data: "2026-10-26" },
      ],
    },
    {
      id: "Ecosport",
      nome: "Ecosport Freestyle 1.6 ",
      socios: "Marcelo",
      dataEntrada: "2026-11-23",
      valorCompra: 25000,
      vendaPrevista: 35000,
      custos: [
        { descricao: "Gasolina", valor: 50, data: "2026-11-23" },
        { descricao: "Pneus", valor: 1210, data: "2026-11-23" },
        { descricao: "Pneus", valor: 540, data: "2026-11-23" },
        { descricao: "retorno toro branca luziana", valor: 770, data: "2026-11-23" },
        { descricao: "pintura (tom)", valor: 1000, data: "2026-11-23" },
        { descricao: "manutenção roquinho", valor: 1040, data: "2026-12-03" },
        { descricao: "chapista ", valor: 800, data: "2026-12-10" },
        { descricao: "tom pintura do piso + polimento ", valor: 700, data: "2026-12-16" },
        { descricao: "gasolina (gil) ", valor: 50, data: "2026-12-21" },
        { descricao: "lavagem  ", valor: 200, data: "2026-12-23" },
        { descricao: "limpador traseiro ecosport  ", valor: 50, data: "2026-12-23" },
      ],
    },
    {
      id: "FordKaSE",
      nome: "VENDIDO Ford Ka Se DATA: 17/10/2026",
      socios: "Marcelo",
      dataEntrada: "2026-09-25",
      valorCompra: 26245,
      vendaPrevista: 42000,
      custos: [
        { descricao: "ATPV + Selo", valor: 102, data: "2026-09-25" },
        { descricao: "transferencia (mamão)", valor: 871, data: "2026-09-30" },
        { descricao: "propaganda (outubro)", valor: 500, data: "2026-09-30" },
        { descricao: "adesão sistema renave", valor: 300, data: "2026-10-01" },
        { descricao: "certificado digital 1 ano para credenciar no sistema renave", valor: 199, data: "2026-10-01" },
        { descricao: "caixa parado ", valor: 1000, data: "2026-10-01" },
        { descricao: "cabeçote ", valor: 2400, data: "2026-10-02" },
        { descricao: "gasolina  ", valor: 70, data: "2026-10-02" },
        { descricao: "Pintura tom (porta mala)  ", valor: 200, data: "2026-10-05" },
        { descricao: "Rene  ", valor: 190, data: "2026-10-06" },
        { descricao: "Tom  ", valor: 150, data: "2026-10-06" },
        { descricao: "Carlota  ", valor: 100, data: "2026-10-06" },
        { descricao: "Polimento (carranca)  ", valor: 300, data: "2026-10-07" },
        { descricao: "Caixa parado  ", valor: 1000, data: "2026-10-07" },
        { descricao: "referente a olhar o carro s10 em uma troca", valor: 50, data: "2026-10-13" },
        { descricao: "almoço", valor: 120, data: "2026-10-16" },
        { descricao: "GASOLINA AMOSTRAR AO CLIENTE E VOLTAR PARA ITABUNA", valor: 150, data: "2026-10-17" },
        
        
      ],
    },
    {
      id: "argoprata",
      nome: "Argo 1.0  Prata",
      socios: "Marcelo",
      dataEntrada: "2026-10-22",
      valorCompra: 51000,
      vendaPrevista: 59900,
      custos: [
        { descricao: "PARACHOQUE", valor: 200, data: "2026-10-22" },
        { descricao: "RENE", valor: 130, data: "2026-10-22" },
        { descricao: "ADSON", valor: 1200, data: "2026-10-22" },
        { descricao: "propaganda", valor: 700, data: "2026-10-26" },
        { descricao: "lampada jorge som ", valor: 30, data: "2026-10-29" },
        { descricao: "para choque", valor: 50, data: "2026-10-29" },
        { descricao: "lanterna e lampada do grand siena de comandatuba", valor: 200, data: "2026-11-03" },
        { descricao: "para-barro", valor: 60, data: "2026-11-04" },
        { descricao: "mão de obra para-barro", valor: 150, data: "2026-11-04" },
        { descricao: "GASOLINA 11/11/2026", valor: 50, data: "2026-11-11" },
        { descricao: "lampada jeep limit 2018 (jorge som)", valor: 15, data: "2026-12-09" },
        { descricao: "propaganda dezembro", valor: 500, data: "2026-12-09" },
        
      ],
    },
    {
      id: "foxpkm",
      nome: "Fox 2017 Prata",
      socios: "Marcelo",
      dataEntrada: "2026-10-26",
      valorCompra: 40650,
      vendaPrevista: 48900,
      custos: [
        { descricao: "gasolina", valor: 50, data: "2026-10-29" },
        { descricao: "almoço + dute + cartorio do ford ka coaraci", valor: 126, data: "2026-10-29" },
        { descricao: "lampada ", valor: 30, data: "2026-10-29" },
        { descricao: "lampada ", valor: 50, data: "2026-10-29" },
        { descricao: ". ", valor: 250, data: "2026-11-11" },
      ],
    },
    {
      id: "sienagrand",
      nome: "VENDIDO Grand Siena 2017 DATA: 03/11/2026",
      socios: "Marcelo",
      dataEntrada: "2026-10-27",
      valorCompra: 38000,
      vendaPrevista: 44900,
      custos: [
        { descricao: "grade do grand siena", valor: 256, data: "2026-10-28" },
        { descricao: "lampada", valor: 10, data: "2026-10-27" },
        { descricao: "farol", valor: 30, data: "2026-10-28" },
        { descricao: "cobrança em canavieiras", valor: 234, data: "2026-10-28" },
        { descricao: "Polimento ", valor: 180, data: "2026-10-28" },
       
        
        
      ],
    },
    {
      id: "Voyage 1.6",
      nome: "Voyage 1.6 20 ",
      socios: "Marcelo",
      dataEntrada: "2026-12-03",
      valorCompra: 44000,
      vendaPrevista: 50000,
      custos: [
        { descricao: "0", valor: 0, data: "2026-12-03" },
       
        
        
      ],
    },
    {
      id: "renegade2020std",
      nome: "Renegade 2020 std ",
      socios: "Marcelo",
      dataEntrada: "2026-12-03",
      valorCompra: 60000,
      vendaPrevista: 69900,
      custos: [
        { descricao: "rene", valor: 850, data: "2026-12-21" },
        { descricao: "polimento", valor: 200, data: "2026-12-21" },
        { descricao: "gasolina", valor: 100, data: "2026-12-21" },
        { descricao: "radiador", valor: 1600, data: "2026-12-23" },
        { descricao: "troca de oleo ", valor: 357, data: "2026-12-23" },
        { descricao: "concerto parachoque", valor: 100, data: "2026-12-23" },
        { descricao: "jorge som", valor: 140, data: "2026-12-23" },
        { descricao: "higienização (valor dado a emanuel para ele fazer)", valor: 170, data: "2026-12-24" },
        { descricao: "multa renegade", valor: 131,46, data: "2026-12-24" },
        { descricao: "comissao leo", valor: 90, data: "2026-12-24" },
        { descricao: "higienização (valor dado a emanuel para ele fazer)", valor: 170, data: "2026-12-24" },
      
        
        
      ],
    },
        {
      id: "renggde",
      nome: "Renegade Limited 2018",
      socios: "Marcelo",
      dataEntrada: "2026-11-04",
      valorCompra: 57500,
      vendaPrevista: 71500,
      custos: [
        { descricao: "caixa parado ", valor: 1000, data: "2026-11-04" },
        { descricao: "juros do nubank ", valor: 400, data: "2026-11-05" },
        { descricao: "Fox Manutenção itacare Isaura (caixa de direção, abs, farol, arranque, ar condicionado) ", valor: 2238, data: "2026-11-06" },
        { descricao: "gasolina para levar para cegonha", valor: 50, data: "2026-11-10" },
        { descricao: "diferença da cegonha", valor: 50, data: "2026-11-10" },
        { descricao: "gasolina gil", valor: 50, data: "2026-11-13" },
        { descricao: "lampada", valor: 15, data: "2026-11-13" },
        { descricao: " arrefecimento", valor: 2500, data: "2026-11-16" },
        { descricao: " gas(ar)", valor: 100, data: "2026-11-16" },
        { descricao: " galego suspensao", valor: 450, data: "2026-11-17" },
        { descricao: " gasolina (mamao)", valor: 50, data: "2026-11-17" },
        { descricao: " troca de oleo (cedep)", valor: 351, data: "2026-11-17" },
        { descricao: " Teto", valor: 1500, data: "2026-11-18" },
        { descricao: " Pintura Adson roda", valor: 300, data: "2026-11-24" },
        { descricao: " Pintura Adson", valor: 1000, data: "2026-11-24" },
        { descricao: " Tela da frente do parachoque", valor: 63, data: "2026-11-26" },
        { descricao: " polimento", valor: 200, data: "2026-12-03" },
        { descricao: "lavagem (cabeleira)", valor: 150, data: "2026-12-04" }, 
        { descricao: "pelicula", valor: 220, data: "2026-12-04" },
        { descricao: "bateria Luciano", valor: 1000, data: "2026-12-04" },
        { descricao: "GASOLINA ", valor: 150, data: "2026-12-04" },
        { descricao: "ATPV ", valor: 102, data: "2026-12-08" },
       
        
        
      ],
    },
    {
      id: "Palio",
      nome: "Palio 1.6 Dualogic Sporting 2014",
      socios: "Marcelo",
      dataEntrada: "2026-10-09",
      valorCompra: 35000,
      vendaPrevista: 45700,
      custos: [
        { descricao: "gasolina (jp eletrica) ", valor: 50, data: "" },
        { descricao: "gasolina ", valor: 100, data: "2026-10-15" },
        { descricao: "goiano (vidro) ", valor: 100, data: "2026-10-15" },
        { descricao: "JP Eletrica ", valor: 535, data: "2026-10-15" },
        { descricao: "Dois spray Gil ", valor: 34, data: "2026-10-15" },
        { descricao: "Higienização (carranca) ", valor: 300, data: "2026-10-16" },
        { descricao: "Bateria ", valor: 340, data: "2026-10-22" },
        { descricao: "Difusor de ar ", valor: 140, data: "2026-10-27" },
        { descricao: "martelinho de ouro ", valor: 1000, data: "2026-10-29" },
        { descricao: "chave do palio (reforma) ", valor: 100, data: "2026-11-13" },
        { descricao: "paleta do vidro ", valor: 50, data: "2026-11-16" },
        
      ],
    },
  ], 

  // 3. CAIXA PARADO
  caixa: {
    // Saldo de partida do print; pode ser negativo.
    // Adicione abaixo SOMENTE movimentações que não estão nesse saldo.
    saldoInicial: -2926.96,

    // Tipos permitidos: "entrada" ou "saida" (sem acento).
    // O valor é sempre positivo; o tipo define se soma ou subtrai.
    // Tire o // das linhas de exemplo apenas quando registrar valores reais.
    movimentacoes: [
      // { tipo: "entrada", descricao: "Retorno de financiamento", valor: 300, data: "2026-09-10" },
      // { tipo: "saida", descricao: "Material de limpeza", valor: 50, data: "2026-09-10" },
    ],
  },
};

/*
 * MODELO DE NOVO VEÍCULO
 * Copie somente o bloco abaixo e cole dentro de veiculos: [ ... ],
 * após o último veículo e antes do fechamento da lista.
 * Substitua os exemplos pelos dados reais.
 *
    {
      id: "modelo-ano-cor",
      nome: "Modelo do veículo e ano",
      socios: "Nome do responsável",
      dataEntrada: "",
      valorCompra: 0,
      vendaPrevista: 0,
      custos: [
        { descricao: "Descrição do serviço", valor: 0, data: "" },
      ],
    },
 *
 * Custos de veículos e caixa parado são controles separados.
 * Um custo no veículo não cria automaticamente uma saída no caixa.
 */
