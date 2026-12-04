// NATAL CRIANÇA FELIZ 2026
// VERSÃO 1.1 - OFICIAL

const API_URL = "https://script.google.com/macros/s/AKfycbwpCvKbgIt0tGd1ehkdlKSBUaQqYBNMaB8-Z16YBW3dIM53sO3TsL7VXebrFLXkj2w/exec";

let carregando = false;
let painelCarregado = false;


// FORMATAÇÃO MONETÁRIA

function formatarMoeda(valor) {

  const numero = Number(valor);

  if (!Number.isFinite(numero)) {
    return "—";
  }

  return numero.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });

}


// FORMATAÇÃO DE NÚMEROS

function formatarNumero(valor) {

  const numero = Number(valor);

  if (!Number.isFinite(numero)) {
    return "—";
  }

  return numero.toLocaleString("pt-BR");

}


// FORMATAÇÃO DE DATA E HORA

function formatarData(valor) {

  if (!valor) {
    return "—";
  }

  const data = new Date(valor);

  if (isNaN(data.getTime())) {
    return "—";
  }

  return data.toLocaleString("pt-BR", {
    timeZone: "America/Sao_Paulo",
    dateStyle: "short",
    timeStyle: "short"
  });

}


// ATUALIZAR ELEMENTOS

function atualizarTexto(id, valor) {

  const elemento = document.getElementById(id);

  if (elemento) {
    elemento.textContent = valor;
  }

}


// STATUS DA ATUALIZAÇÃO

function atualizarStatus(mensagem, erro = false) {

  const elemento = document.getElementById(
    "statusAtualizacao"
  );

  if (!elemento) return;

  elemento.textContent = mensagem;

  elemento.classList.toggle("erro", erro);

}


// ATUALIZAR VALORES FINANCEIROS

function atualizarFinanceiro(dados) {

  atualizarTexto(
    "totalArrecadado",
    formatarMoeda(dados.receitas)
  );

  atualizarTexto(
    "dinheiro",
    formatarMoeda(dados.dinheiro)
  );

  atualizarTexto(
    "pix",
    formatarMoeda(dados.pix)
  );

  atualizarTexto(
    "receitas",
    formatarMoeda(dados.receitas)
  );

  atualizarTexto(
    "despesas",
    formatarMoeda(dados.despesas)
  );

  atualizarTexto(
    "rendimentos",
    formatarMoeda(dados.rendimentos)
  );

  atualizarTexto(
    "saldo",
    formatarMoeda(dados.saldo)
  );

}


// ATUALIZAR KITS

function atualizarKits(dados) {

  atualizarTexto(
    "kitsMontados",
    formatarNumero(dados.kitsMontados)
  );

  atualizarTexto(
    "kitsEntregues",
    formatarNumero(dados.kitsEntregues)
  );

}


// MURAL DE COLABORADORES

function atualizarColaboradores(colaboradores) {

  const mural = document.getElementById(
    "listaColaboradores"
  );

  if (!mural) return;

  mural.replaceChildren();

  if (!colaboradores.length) {

    mural.textContent =
      "Seja um dos nossos colaboradores!";

    return;

  }

  colaboradores.forEach(nome => {

    const item = document.createElement("p");

    item.className = "colaborador";

    item.textContent = "❤️ " + nome;

    mural.appendChild(item);

  });

}


// DETALHAMENTO DAS DESPESAS

function atualizarDespesas(despesas) {

  const lista = document.getElementById(
    "listaDespesas"
  );

  if (!lista) return;

  lista.replaceChildren();

  if (!despesas.length) {

    lista.textContent =
      "Nenhuma despesa registrada até o momento.";

    return;

  }

  despesas.forEach(despesa => {

    const item = document.createElement("div");

    item.className = "item-despesa";

    const descricao = document.createElement("span");

    descricao.textContent = despesa.descricao;

    const valor = document.createElement("strong");

    valor.textContent = formatarMoeda(
      despesa.valor
    );

    item.append(descricao, valor);

    lista.appendChild(item);

  });

}


// ESTOQUE CONSOLIDADO DE DOCES

function atualizarEstoque(estoque) {

  const tabela = document.getElementById(
    "listaEstoque"
  );

  if (!tabela) return;

  tabela.replaceChildren();

  if (!estoque.length) {

    const linha = document.createElement("tr");

    const celula = document.createElement("td");

    celula.colSpan = 5;

    celula.textContent =
      "Nenhum doce registrado até o momento.";

    linha.appendChild(celula);

    tabela.appendChild(linha);

    return;

  }

  estoque.forEach(item => {

    const linha = document.createElement("tr");

    const valores = [

      item.produto,

      item.embalagem,

      formatarNumero(item.doacoes),

      formatarNumero(item.compras),

      formatarNumero(item.total)

    ];

    valores.forEach(valor => {

      const celula = document.createElement("td");

      celula.textContent = valor;

      linha.appendChild(celula);

    });

    tabela.appendChild(linha);

  });

}


// VALIDAR ENDEREÇO DA FOTO

function obterIdFoto(url) {

  try {

    const endereco = new URL(url);

    if (
      endereco.protocol !== "https:" ||
      endereco.hostname !== "drive.google.com"
    ) {
      return null;
    }

    const resultado = endereco.pathname.match(
      /^\/file\/d\/([a-zA-Z0-9_-]+)\/view\/?$/
    );

    return resultado ? resultado[1] : null;

  } catch (erro) {

    return null;

  }

}


// MURAL DE FOTOS

function atualizarGaleria(fotos) {

  const galeria = document.getElementById(
    "galeria"
  );

  if (!galeria) return;

  galeria.replaceChildren();

  if (!fotos.length) {

    galeria.textContent =
      "Em breve, os registros da nossa campanha.";

    return;

  }

  fotos.forEach(foto => {

    const idArquivo = obterIdFoto(foto.url);

    if (!idArquivo) return;


    // CARTÃO DA PUBLICAÇÃO

    const cartao = document.createElement("article");

    cartao.className = "foto-publicacao";


    // IMAGEM

    const imagem = document.createElement("img");

    imagem.alt =
      foto.legenda || "Registro da campanha";

    imagem.loading = "lazy";

    imagem.decoding = "async";

    imagem.referrerPolicy = "no-referrer";


    // AVISO CASO A MINIATURA NÃO CARREGUE

    const aviso = document.createElement("div");

    aviso.className = "foto-indisponivel";

    aviso.textContent =
      "📷 Prévia indisponível. Utilize o botão abaixo para visualizar a foto.";

    aviso.hidden = true;

    imagem.addEventListener("error", () => {

      imagem.hidden = true;

      aviso.hidden = false;

    });

    imagem.src =
      "https://drive.google.com/thumbnail?id=" +
      encodeURIComponent(idArquivo) +
      "&sz=w1000";


    // INFORMAÇÕES DA PUBLICAÇÃO

    const informacoes = document.createElement("div");

    informacoes.className = "foto-informacoes";


    // LEGENDA

    if (foto.legenda) {

      const legenda = document.createElement("p");

      legenda.className = "foto-legenda";

      legenda.textContent = foto.legenda;

      informacoes.appendChild(legenda);

    }


    // NOME DO DOADOR AUTORIZADO

    if (foto.doador) {

      const doador = document.createElement("p");

      doador.className = "foto-doador";

      doador.textContent = "❤️ " + foto.doador;

      informacoes.appendChild(doador);

    }


    // DATA DA PUBLICAÇÃO

    const data = document.createElement("p");

    data.className = "foto-data";

    data.textContent =
      "Publicado em: " + formatarData(foto.data);

    informacoes.appendChild(data);


    // BOTÃO PARA ABRIR FOTO ORIGINAL

    const link = document.createElement("a");

    link.className = "foto-link";

    link.href =
      "https://drive.google.com/file/d/" +
      encodeURIComponent(idArquivo) +
      "/view";

    link.target = "_blank";

    link.rel = "noopener noreferrer";

    link.textContent = "📷 Visualizar foto";

    informacoes.appendChild(link);


    // FINALIZAR PUBLICAÇÃO

    cartao.append(
      imagem,
      aviso,
      informacoes
    );

    galeria.appendChild(cartao);

  });

  if (!galeria.children.length) {

    galeria.textContent =
      "Nenhuma foto disponível para visualização.";

  }

}


// VALIDAR RESPOSTA DA API

function validarDados(dados) {

  if (!dados || dados.sucesso !== true) {

    throw new Error("API indisponível.");

  }


  // PROTEÇÃO DO AMBIENTE OFICIAL

  if (dados.ambiente !== "OFICIAL") {

    throw new Error(
      "A API não pertence ao ambiente oficial."
    );

  }


  // VALIDAR VALORES NUMÉRICOS

  const campos = [

    "dinheiro",
    "pix",
    "receitas",
    "despesas",
    "rendimentos",
    "saldo",
    "kitsMontados",
    "kitsEntregues"

  ];

  campos.forEach(campo => {

    if (
      typeof dados[campo] !== "number" ||
      !Number.isFinite(dados[campo])
    ) {

      throw new Error(
        "Campo inválido: " + campo
      );

    }

  });


  // VALIDAR LISTAS

  const listas = [

    "colaboradores",
    "listaDespesas",
    "estoque",
    "fotos"

  ];

  listas.forEach(campo => {

    if (!Array.isArray(dados[campo])) {

      throw new Error(
        "Lista inválida: " + campo
      );

    }

  });

}


// CARREGAR DADOS DA API

async function carregarPainel() {

  if (carregando) return;

  carregando = true;

  const botao = document.getElementById(
    "botaoAtualizar"
  );

  if (botao) {

    botao.disabled = true;

    botao.textContent = "🔄 Atualizando...";

  }

  atualizarStatus(
    "🔄 Consultando informações..."
  );


  // LIMITE DE TEMPO DA CONSULTA

  const controlador = new AbortController();

  const tempoLimite = setTimeout(() => {

    controlador.abort();

  }, 30000);


  try {

    const resposta = await fetch(API_URL, {

      method: "GET",

      cache: "no-store",

      redirect: "follow",

      signal: controlador.signal

    });

    if (!resposta.ok) {

      throw new Error("Falha na conexão.");

    }

    const dados = await resposta.json();

    validarDados(dados);


    // ATUALIZAR TODAS AS SEÇÕES

    atualizarFinanceiro(dados);

    atualizarKits(dados);

    atualizarColaboradores(
      dados.colaboradores
    );

    atualizarDespesas(
      dados.listaDespesas
    );

    atualizarEstoque(
      dados.estoque
    );

    atualizarGaleria(
      dados.fotos
    );


    // DATA DA ÚLTIMA ATUALIZAÇÃO

    atualizarTexto(

      "ultimaAtualizacao",

      "Última atualização: " +
      formatarData(dados.atualizadoEm)

    );

    atualizarStatus(
      "✓ Informações atualizadas com sucesso!"
    );

    painelCarregado = true;

    console.log(
      "Painel OFICIAL atualizado com sucesso!"
    );

  } catch (erro) {

    console.error(
      "Erro ao carregar painel:",
      erro
    );

    if (painelCarregado) {

      atualizarStatus(
        "⚠️ Não foi possível atualizar. Exibindo os últimos dados carregados.",
        true
      );

    } else {

      atualizarTexto(
        "totalArrecadado",
        "Dados indisponíveis"
      );

      atualizarStatus(
        "⚠️ Informações temporariamente indisponíveis. Tente novamente.",
        true
      );

      atualizarTexto(
        "listaColaboradores",
        "Dados temporariamente indisponíveis."
      );

      atualizarTexto(
        "listaDespesas",
        "Dados temporariamente indisponíveis."
      );

      atualizarTexto(
        "galeria",
        "Dados temporariamente indisponíveis."
      );

      const tabela = document.getElementById(
        "listaEstoque"
      );

      if (tabela) {

        const linha = document.createElement("tr");

        const celula = document.createElement("td");

        celula.colSpan = 5;

        celula.textContent =
          "Dados temporariamente indisponíveis.";

        linha.appendChild(celula);

        tabela.replaceChildren(linha);

      }

    }

  } finally {

    clearTimeout(tempoLimite);

    carregando = false;

    if (botao) {

      botao.disabled = false;

      botao.textContent =
        "🔄 Atualizar informações";

    }

  }

}


// COPIAR CHAVE PIX

async function copiarPix() {
  const elemento = document.getElementById("chavePix");
  const chave = elemento ? elemento.textContent.trim() : "";
  if (!chave) {
    atualizarTexto("mensagemPix", "Chave Pix indisponível.");
    return;
  }
  try {
    await navigator.clipboard.writeText(chave);
    atualizarTexto("mensagemPix", "✓ Chave Pix copiada com sucesso!");
  } catch (erro) {
    atualizarTexto("mensagemPix", "Não foi possível copiar automaticamente. Selecione e copie a chave Pix acima.");
  }
}


// INICIALIZAÇÃO

document.addEventListener(
  "DOMContentLoaded",
  function () {

    const botao = document.getElementById(
      "botaoAtualizar"
    );

    if (botao) {

      botao.addEventListener(
        "click",
        carregarPainel
      );

    }


    // PRIMEIRA CONSULTA

    carregarPainel();


    // ATUALIZAÇÃO AUTOMÁTICA A CADA 60 SEGUNDOS

    setInterval(
      carregarPainel,
      60000
    );

  }
);