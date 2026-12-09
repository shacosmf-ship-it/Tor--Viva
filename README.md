# Torá Viva — app Android

Bíblia judaico-messiânica: parashá semanal, Tanakh e Brit Chadashá, Pirkei Avot e Talmud, festas bíblicas e intérprete de sonhos com IA.

## Pastas

- `www/` — o app (HTML, dados e lógica). Todo conteúdo novo entra aqui.
- `android/` — projeto Android (Capacitor).
- `worker/` — servidor da IA dos sonhos (Cloudflare Worker).
- `.github/workflows/android.yml` — gera o APK sozinho no GitHub.

## 1. Gerar o APK no GitHub

1. Crie um repositório chamado `tora-viva` e envie todos estes arquivos.
2. Abra a aba **Actions** do repositório. A cada envio, o "Gerar APK Android" roda sozinho (uns 5 minutos).
3. Quando ficar verde, abra a execução e baixe `tora-viva-apk` em **Artifacts**. Dentro do zip está o `app-debug.apk`.
4. No celular, abra o APK e permita instalar de fontes desconhecidas.

## 2. Ligar a IA dos sonhos

1. Crie uma chave em console.anthropic.com (o uso é cobrado, centavos por sonho).
2. Crie uma conta grátis em cloudflare.com → Workers → Create Worker, cole o conteúdo de `worker/worker.js` e publique.
3. Em Settings → Variables, adicione o segredo `ANTHROPIC_API_KEY` com a sua chave.
4. Copie o endereço do Worker (termina em `.workers.dev`) e cole no app, na aba **Festas → Configurar IA dos sonhos**, ou na constante `DEFAULT_AI_URL` no início de `www/app.js` para já vir configurado.

Sem servidor, o app usa o dicionário offline de símbolos.

## Próximos passos

- Anúncios com AdMob (`@capacitor-community/admob`) ou versão premium.
- APK assinado e AAB para a Play Store (taxa única de cadastro de desenvolvedor).
