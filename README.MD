Como configurar o projeto do ZERO na máquina

# Headset IA — Guia de Instalação do Zero

Este documento explica como preparar uma máquina nova para rodar **backend** e **frontend** do Headset IA pela primeira vez.

---

## 📌 1. Requisitos

### ✔ Backend
- Node.js 18+  
- npm ou yarn  
- OpenAI API Key válida  
- Porta 3000 liberada  

### ✔ Frontend (React Native / Expo)
- Node.js 18+  
- Expo CLI  
- Expo Dev Client  
- Android Studio OU Xcode (se for rodar no iPhone)  
- Uma rede Wi-Fi local (mesmo Wi-Fi do celular)

---

## 📁 2. Clonar o projeto

```bash
git clone https://github.com/SEU_USER/headset-ia.git
cd headset-ia
O projeto possui duas pastas:

bash
Copiar código
/headset-backend
/headset-app
🖥 BACKEND — Setup
1. Entrar na pasta do backend:
bash
Copiar código
cd headset-backend
2. Instalar dependências:
bash
Copiar código
npm install
3. Criar arquivo .env
Crie um arquivo:

bash
Copiar código
.env
E coloque:

ini
Copiar código
OPENAI_API_KEY=coloque_sua_chave_aqui
PORT=3000
4. Rodar o servidor:
bash
Copiar código
npm run dev
Se tudo estiver certo, aparecerá:

yaml
Copiar código
🚀 Backend Headset rodando na porta 3000
📱 FRONTEND — Setup
1. Entrar na pasta do app:
bash
Copiar código
cd headset-app
2. Instalar dependências:
bash
Copiar código
npm install
3. Instalar o EAS CLI (para Dev Client):
bash
Copiar código
npm install -g eas-cli
4. Criar arquivo .env (se existir no seu projeto)
Normalmente contendo:

ini
Copiar código
EXPO_PUBLIC_BACKEND_URL=http://SEU_IP:3000
Seu IP deve ser o da máquina que roda o backend, ex:

ini
Copiar código
EXPO_PUBLIC_BACKEND_URL=http://10.0.0.72:3000
5. Rodar no modo desenvolvimento:
bash
Copiar código
npx expo run:android
ou

bash
Copiar código
npx expo run:ios
🔍 IMPORTANTE
Para o app funcionar:

✔ O backend precisa estar rodando
✔ O celular deve estar na mesma rede Wi-Fi do computador
✔ O IP do backend deve estar atualizado na EXPO_PUBLIC_BACKEND_URL

🎉 Conclusão
Agora o ambiente está pronto para desenvolvimento e testes do Headset IA.

yaml
Copiar código

---

# ✅ **README 2 — Como rodar o app para DESENVOLVER**

```md
# Headset IA — Guia de Desenvolvimento

Este documento explica como rodar o **backend** e o **app React Native** durante o desenvolvimento.

---

# 🚀 1. Iniciar o Backend

### 1. Entrar na pasta:

```bash
cd headset-backend
2. Subir servidor:
bash
Copiar código
npm run dev
Você deve ver:

yaml
Copiar código
🚀 Backend Headset rodando na porta 3000
