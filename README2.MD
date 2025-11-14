Iniciar o App (Expo Dev Client)
1. Entrar na pasta do app:
cd headset-app

2. Rodar em Android:
npx expo run:android

3. Rodar em iOS (Mac):
npx expo run:ios


Isso abre o app no Dev Client, e você pode usar hot reload normal.

🔄 3. Hot Reload / Metro Bundler

Qualquer mudança no app React Native aciona atualização automática.

Se quiser resetar o Metro:

npm start -- --reset-cache

🌐 4. Conferir conexão com backend

No arquivo:

headset-app/src/api/ttsApi.ts


ou

EXPO_PUBLIC_BACKEND_URL=.env


verifique se seu IP local está correto, ex:

http://10.0.0.72:3000


Execute:

ping 10.0.0.72


Se responder, está ok.

🎧 5. Testando funções do headset
▶ Simular BTN1 (voz + imagem)

Gera imagem + áudio → backend → IA → TTS → playback.

▶ Simular BTN2 (voz)

Faz gravação, envia, recebe resposta e fala.

▶ Repetir (no balão)

Gera novo TTS com voz escolhida.

▶ Trocar Voz

Vá em:

Configurações → Mudar Voz da IA


Suporta preview instantâneo.

🛑 6. Parar áudio ao entrar em "listening"

O fluxo já inclui:

await stopSound();


Ao clicar em limpar mensagem

Ao entrar em modo listening

Antes de tocar novo TTS

🧹 7. Limpar cache do app (se der bug)
Android:
adb shell pm clear host.exp.exponent

iOS:

Reinstalar via run:ios.

👨‍💻 Ambiente pronto!

Agora você está pronto para desenvolver tudo:

fluxo completo do headset

BLE

gravação

TTS via OpenAI

preview de vozes

escolher velocidade da fala

interações reais