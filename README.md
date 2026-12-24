<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/97670213-5490-4d00-ad8a-091e243424a8

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`


## Rastreamento de conversões

- LowTrack atualizado para `lt_px_646bfae9e6d9`.
- Meta Pixel instalado com ID `1190475630604423` e evento `PageView`.
- `InitiateCheckout` é disparado ao clicar nos links/botões que levam ao checkout.
- `Purchase` só é disparado se o checkout retornar o visitante a este domínio com `status=approved|paid|success|succeeded|completed` (ou em uma rota `/obrigado`, `/sucesso`, `/compra-aprovada` ou `/pagamento-aprovado`). O clique de saída não é tratado como compra.

**Importante:** para medir compras reais, configure no checkout externo uma URL de retorno para esta página com `?status=approved&order_id=ID_DA_TRANSACAO` após a confirmação do pagamento. Se o checkout não retornar para este domínio, o evento `Purchase` deverá ser instalado na página de confirmação do próprio checkout ou via integração/server-side.
