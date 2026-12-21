/* =====================================================================
   NATAL LANTANA · CONFIGURAÇÃO DOS LINKS
   Este é o único arquivo que precisa ser editado para trocar destinos.

   - whatsapp: número com DDI + DDD, só dígitos.
     Confirmado pela equipe em 09/12/2026 (api.whatsapp.com/send?phone=5531992250059).
   - produtos[x].link: se for preenchido com a URL da página do produto
     (ex.: loja on-line), o botão do card abre essa URL.
     Se ficar vazio (''), o botão abre o WhatsApp com a mensagem abaixo.
   ===================================================================== */
window.LANTANA_NATAL = {
  whatsapp: '5531992250059',
  mensagemGeral: 'Olá! Vi a página de Natal da Lantana e quero saber mais sobre as ofertas.',

  site: 'https://www.farmacialantana.com.br',
  instagram: 'https://www.instagram.com/farmacialantana/',

  produtos: {
    okralin: {
      link: '', // vazio = WhatsApp (decisão de 09/12/2026)
      mensagem: 'Olá! Vi no Natal Lantana o Okralin 600 mg (30 cápsulas) de R$ 126,90 por R$ 98,90 e quero fazer o pedido.'
    },
    santenergy30: {
      link: '', // vazio = WhatsApp (decisão de 09/12/2026)
      mensagem: 'Olá! Vi no Natal Lantana o Sant Energy Drink 30 unidades de R$ 298,90 por R$ 239,90 e quero fazer o pedido.'
    },
    santenergy15: {
      link: '', // vazio = WhatsApp (decisão de 09/12/2026)
      mensagem: 'Olá! Vi no Natal Lantana o Sant Energy Drink 15 unidades de R$ 181,90 por R$ 149,90 e quero fazer o pedido.'
    },
    pool: {
      link: '', // vazio = WhatsApp (decisão de 09/12/2026)
      mensagem: 'Olá! Vi no Natal Lantana o Pool de Enzimas (30 unidades) de R$ 124,90 por R$ 99,90 e quero fazer o pedido.'
    },
    detox: {
      link: '', // vazio = WhatsApp (decisão de 09/12/2026)
      mensagem: 'Olá! Vi no Natal Lantana o Shot Detox de R$ 149,90 por R$ 119,90 e quero fazer o pedido.'
    },
    beauty: {
      link: '', // vazio = WhatsApp (decisão de 09/12/2026)
      mensagem: 'Olá! Vi no Natal Lantana o Perfect Beauty Gummy Hialuronic (frutas vermelhas) de R$ 155,00 por R$ 129,90 e quero fazer o pedido.'
    },
    kit: {
      link: '', // vazio = WhatsApp (decisão de 09/12/2026)
      mensagem: 'Olá! Vi no Natal Lantana o Kit Longevité (Espuma + GHK-Cu + PDRN) de R$ 337,00 por R$ 279,90 e quero fazer o pedido.'
    }
  }
};
