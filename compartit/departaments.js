/* Web FP · llista comuna de departaments (20/12/2026).
   Cada departament: nom i principi dels codis de grup d'Untis que li corresponen (TMA-1A -> TMA).
   La fan servir Suplències (assignar el professorat) i Programacions (capçalera de l'informe).

   - La llista de partida és la d'aquí sota. Per canviar-la per a tothom, cal canviar-la aquí i publicar.
   - Des de Suplències (pestanya Professorat, quadre Departaments) es pot modificar. El canvi es desa
     en aquest navegador amb la clau "fp.departaments" i el veuen totes les aplicacions de la web.
     Si la llista modificada torna a ser igual que la de partida, la clau s'esborra.
   - Amb la connexió al Teams (pas 6) serà un fitxer compartit per tothom. */
(function () {
  var PARTIDA = [
    { name: "Automoció",    codes: ["EMV", "AUT"] },
    { name: "Aeronàutica",  codes: ["TMA"] },
    { name: "Informàtica",  codes: ["3D", "ASIX", "CIB", "DAM", "DAW", "IABD", "SMX"] },
    { name: "Fred",         codes: ["IFC", "MIT"] },
    { name: "Electricitat", codes: ["ARI", "ER", "IEA", "MECA"] },
    { name: "Sanitat GM",   codes: ["CAI", "ESA"] },
    { name: "Sanitat GS",   codes: ["APC", "IDMN", "LAB"] },
    { name: "Màrqueting",   codes: ["COM", "MIP"] },
    { name: "Audiologia",   codes: ["AUD"] },
    { name: "Direcció",     codes: ["FPB", "PFI-AUTOMOCIÓ", "PFI-FONTANERIA"] }
  ];
  var CLAU = "fp.departaments";
  function copia(l) {
    return l.map(function (d) { return { name: String(d.name), codes: (d.codes || []).map(String) }; });
  }
  function valida(l) {
    return Array.isArray(l) && l.every(function (d) {
      return d && typeof d.name === "string" && d.name.trim() && Array.isArray(d.codes);
    });
  }
  function igual(a, b) { return JSON.stringify(copia(a)) === JSON.stringify(copia(b)); }
  function guardada() {
    try { var l = JSON.parse(localStorage.getItem(CLAU)); return valida(l) ? l : null; } catch (e) { return null; }
  }
  window.FP_DEPTS = {
    /* La llista de partida, tal com és en aquest fitxer */
    partida: function () { return copia(PARTIDA); },
    /* La llista que s'ha de fer servir: la modificada en aquest navegador o, si no n'hi ha, la de partida */
    llegeix: function () { var l = guardada(); return copia(l || PARTIDA); },
    /* Desa una llista modificada (si és igual que la de partida, torna a la de partida) */
    desa: function (l) {
      if (!valida(l)) return false;
      try {
        if (igual(l, PARTIDA)) localStorage.removeItem(CLAU);
        else localStorage.setItem(CLAU, JSON.stringify(copia(l)));
        return true;
      } catch (e) { return false; }
    },
    /* Cert si en aquest navegador la llista és diferent de la de partida */
    modificada: function () { return !!guardada(); },
    /* Torna a la llista de partida */
    restaura: function () { try { localStorage.removeItem(CLAU); } catch (e) {} }
  };
})();
