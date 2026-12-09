# Torá Viva — app Android

Bíblia judaico-messiânica offline: parashá semanal, Bíblia em hebraico e português, biblioteca judaica, porção diária, temas bíblicos e calendário.

## Pastas

- `www/` — o app (HTML, dados e lógica). Todo conteúdo novo entra aqui.
- `android/` — projeto Android (Capacitor).
- `.github/workflows/android.yml` — gera o APK sozinho no GitHub.

## 1. Gerar o APK no GitHub

1. Crie um repositório chamado `tora-viva` e envie todos estes arquivos.
2. Abra a aba **Actions** do repositório. A cada envio, o "Gerar APK Android" roda sozinho (uns 5 minutos).
3. Quando ficar verde, abra a execução e baixe `tora-viva-apk` em **Artifacts**. Dentro do zip está o `app-debug.apk`.
4. No celular, abra o APK e permita instalar de fontes desconhecidas.

## O que o app tem

- Parashá da semana, Bíblia (Tanakh hebraico + português e Brit Chadashá), Biblioteca offline (Mishná, Talmud Bavli, Midrash Rabá, Mishné Torá, Shulchan Aruch, Sidur), Estudo (porção do dia e temas/personagens) e Calendário bíblico e judaico.
- Traduções feitas para o app ficam em `tools/trad/` e são incorporadas por `tools/build_lib.py`.

## Próximos passos

- Anúncios com AdMob (`@capacitor-community/admob`) ou versão premium.
- APK assinado e AAB para a Play Store (taxa única de cadastro de desenvolvedor).
