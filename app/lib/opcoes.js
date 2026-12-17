/**
 * opcoes.js — proposta com 3 opções (Básica, Melhor, Premium).
 * O preço calculado é a opção do meio. As outras usam as porcentagens da aba Regras.
 */

function tresOpcoes(precoMeio, regras) {
  var meio = Number(precoMeio);
  if (!(meio > 0)) return { ok: false, erro: 'Informe o preço da opção do meio (maior que zero).' };
  var multiplo = Number(valorDaRegra(regras, 'arredondar'));
  var minimoVisita = Number(valorDaRegra(regras, 'minimo_visita'));
  var menos = Number(valorDaRegra(regras, 'opcao_basica_pct'));
  var mais = Number(valorDaRegra(regras, 'opcao_premium_pct'));
  var alerta = Number(valorDaRegra(regras, 'alerta_valor_contrato'));

  var melhor = arredondarParaCima(Math.max(meio, minimoVisita), multiplo);
  var basica = arredondarParaCima(Math.max(melhor * (1 - menos), minimoVisita), multiplo);
  var premium = arredondarParaCima(melhor * (1 + mais), multiplo);
  var opcoes = [
    { uso: 'opcao_basica', preco: basica },
    { uso: 'opcao_melhor', preco: melhor, recomendada: true },
    { uso: 'opcao_premium', preco: premium }
  ];
  opcoes.forEach(function (o) { o.alertaLicenca = o.preco >= alerta; });
  return { ok: true, opcoes: opcoes, algumaComAlerta: premium >= alerta };
}

if (typeof module !== 'undefined') module.exports = { tresOpcoes: tresOpcoes };
