/* Le o endereco do servidor que hospeda a TAG e a VOTACAO de "vote-server.txt"
 * e faz a interface inicial conversar com ele:
 *
 *  - [data-vote-link] -> <endereco>/machini-voto
 *  - [data-tag-link]  -> <endereco>/machini-tag
 *  - window.MACHINI_TAG_JSON -> <endereco>/machini-tag.json
 *
 * A pagina carrega esses dados a cada requisicao (cache curto/no-store), entao
 * novos canais/videos registrados no servidor aparecem automaticamente.
 *
 * Funciona tanto servido pelo bot-guard quanto por um servidor HTTP estatico
 * comum. Se o arquivo estiver vazio/ausente, os links padrao sao mantidos. */
(function () {
  "use strict";

  function setLink(selector, href) {
    var links = document.querySelectorAll(selector);
    for (var i = 0; i < links.length; i++) {
      links[i].href = href;
      links[i].hidden = false;
    }
  }

  function run() {
    var cfg;
    try {
      cfg = new URL("vote-server.txt", document.baseURI).href;
    } catch (_) {
      return Promise.resolve();
    }

    return fetch(cfg, { cache: "no-store" })
      .then(function (res) {
        return res.ok ? res.text() : "";
      })
      .then(function (text) {
        var base = (text || "").trim().replace(/\/+$/, "");
        if (!base) return;

        // Endereco do servidor (tag + votacao) para o resto da interface.
        window.MACHINI_SERVER = base;
        window.MACHINI_TAG_JSON = base + "/machini-tag.json";

        setLink("[data-vote-link]", base + "/machini-voto");
        setLink("[data-tag-link]", base + "/machini-tag");
      })
      .catch(function () {
        /* sem configuracao: mantem os links/dados padrao */
      });
  }

  // A interface inicial espera essa promessa antes de buscar /machini-tag.json.
  window.MACHINI_SERVER_READY = run();
})();
