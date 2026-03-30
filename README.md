# Sistema de Gestão da Igreja ICB

Sistema completo para gestão de membros, finanças, eventos e cadastros pendentes da Igreja ICB.

## 🚀 Deploy

### Para implantar em Produção:

#### Opção 1: Vercel (Recomendado)
1. **Acesse**: [vercel.com](https://vercel.com)
2. **Login**: Com GitHub, GitLab ou email
3. **New Project**: Importe seu repositório ou pasta
4. **Deploy**: Site publicado em `seu-projeto.vercel.app`

#### Opção 2: Git + Vercel
1. **Crie repositório**: GitHub/GitLab
2. **Suba arquivos**: `git add .` → `git commit` → `git push`
3. **Conecte**: Vercel com repositório
4. **Deploy automático**: A cada push

#### Opção 3: Vercel CLI
```bash
npm install -g vercel
vercel login
vercel --prod
```

### URLs do Sistema:
- **Sistema Principal**: `seu-projeto.vercel.app`
- **Formulário Cadastro**: `cadastrosicb.vercel.app`
- **Login Admin**: admin/admin123

## 🚀 Funcionalidades

### 👤 Gestão de Membros
- Cadastro completo de membros com informações pessoais
- Controle de status (ativo, inativo, visitante)
- Busca e filtros avançados
- Exportação de dados em CSV

### 💰 Gestão Financeira
- **Receitas**: Controle de dízimos, ofertas e doações
- **Despesas**: Registro por categorias (contas, manutenção, eventos, missões)
- Relatórios visuais com gráficos interativos
- Resumo mensal e anual
- Filtros por período e categoria

### 📅 Gestão de Eventos
- Agenda completa de eventos da igreja
- Tipos de eventos: cultos, estudos bíblicos, reuniões, eventos especiais
- Controle de participantes previstos
- Filtros por data e tipo

### 📊 Dashboard Principal
- Visão geral com estatísticas em tempo real
- Gráficos de evolução financeira
- Atividades recentes
- Indicadores-chave

### 📋 Relatórios
- Relatório financeiro (PDF)
- Relatório de membros (Excel)
- Relatório de eventos (PDF)
- Relatório anual completo (PDF)

## 📱 **Suporte Mobile Completo**

### **PWA (Progressive Web App)**
- ✅ **Instalável**: Adicione à tela inicial como um app nativo
- ✅ **Offline**: Funciona sem conexão com a internet
- ✅ **Notificações**: Suporte a push notifications
- ✅ **Atualização Automática**: Sempre atualizado

### **iOS (iPhone/iPad)**
- ✅ **Safari otimizado**: Experiência nativa no Safari
- ✅ **Safe Area**: Suporte a notch e áreas seguras
- ✅ **Touch Gestures**: Gestos touch nativos
- ✅ **Prevenção de Zoom**: Não zoom ao digitar
- ✅ **App Mode**: Funciona como app nativo quando instalado

### **Android**
- ✅ **Chrome otimizado**: Melhor performance no Chrome
- ✅ **Material Design**: Interface adaptada
- ✅ **Instalação via Chrome**: Prompt de instalação automático
- ✅ **Full Screen**: Experiência imersiva

## 🔐 Acesso

### Login Padrão
- **Usuário**: admin
- **Senha**: admin123

O sistema foi projetado para dar acesso completo ao tesoureiro, permitindo gerenciamento integral de todas as áreas.

## 🛠️ Tecnologias Utilizadas

- **HTML5**: Estrutura semântica com PWA
- **CSS3**: Design responsivo com Bootstrap 5 e otimizações mobile
- **JavaScript ES6+**: Lógica de negócio e interatividade
- **Chart.js**: Gráficos e visualizações responsivos
- **Bootstrap Icons**: Ícones modernos
- **Service Worker**: Cache offline e PWA features
- **LocalStorage**: Armazenamento de dados local

## 📁 Estrutura do Projeto

```
projeto-icb2/
├── index.html          # Página principal com PWA
├── style.css           # Estilos mobile-first
├── script.js           # Lógica JavaScript com suporte mobile
├── manifest.json       # Manifest PWA
├── sw.js               # Service Worker
├── icon-192x192.png    # Ícone principal
└── README.md           # Documentação
```

## 🚀 **Como Usar**

### **Desktop**
1. Abra o arquivo `index.html` em seu navegador
2. Faça login com as credenciais padrão
3. Explore as funcionalidades através do menu lateral

### **iOS (iPhone/iPad)**
1. **Abra no Safari**: `http://localhost:8000`
2. **Faça login**: Use admin/admin123
3. **Instale o App**: 
   - Toque no ícone de compartilhar (📤)
   - Selecione "Adicionar à Tela de Início"
   - Confirme "Adicionar"
4. **Use como App Nativo**: O ícone aparecerá na sua tela inicial

### **Android**
1. **Abra no Chrome**: `http://localhost:8000`
2. **Faça login**: Use admin/admin123
3. **Instale o App**:
   - Aguarde o banner de instalação ou toque no menu (⋮)
   - Selecione "Instalar aplicativo" ou "Adicionar à tela inicial"
   - Confirme a instalação
4. **Use como App Nativo**: O ícone aparecerá na sua tela inicial

### **Navegação Mobile**
- **Menu Hambúrguer**: Toque no ícone ☰ para abrir o menu
- **Swipe**: Deslize para fechar o menu
- **Touch**: Todos os botões são otimizados para touch
- **Offline**: Funciona mesmo sem internet após instalado

## 💾 **Armazenamento e Sincronização**

### **LocalStorage**
- ✅ **Dados Locais**: Todos os dados ficam no dispositivo
- ✅ **Offline First**: Funciona perfeitamente offline
- ✅ **Performance**: Acesso instantâneo aos dados
- ✅ **Privacidade**: Dados não saem do dispositivo

### **Service Worker Cache**
- ✅ **Cache Inteligente**: Recursos armazenados para offline
- ✅ **Atualização**: Sempre busca a versão mais recente online
- ✅ **Performance**: Carregamento instantâneo

### **Backup**
- **Exportação Regular**: Use as funções de exportação CSV
- **Múltiplos Dispositivos**: Exporte/importe dados entre dispositivos
- **Nuvem**: Salve os arquivos CSV em serviços de nuvem

## 📱 **Otimizações Mobile**

### **Performance**
- **Lazy Loading**: Carrega conteúdo sob demanda
- **GPU Acceleration**: Animações otimizadas
- **Memory Management**: Uso eficiente de memória
- **Battery Optimized**: Baixo consumo de bateria

### **UX/UI**
- **Touch Targets**: Áreas de toque mínimas de 44px
- **Visual Feedback**: Feedback visual para todas as interações
- **Smooth Scrolling**: Rolagem suave e natural
- **Responsive Design**: Adaptação perfeita a qualquer tela

### **Acessibilidade**
- **Screen Reader**: Suporte a leitores de tela
- **Keyboard Navigation**: Navegação por teclado
- **High Contrast**: Suporte a modo alto contraste
- **Font Scaling**: Texto escalável

## 🎨 **Interface Mobile**

### **Design Adaptativo**
- **Mobile First**: Design pensado primeiro para mobile
- **Progressive Enhancement**: Melhora em telas maiores
- **Consistente**: Experiência consistente em todos os dispositivos

### **Navegação Intuitiva**
- **Bottom Navigation**: Acesso rápido às funções principais
- **Swipe Gestures**: Gestos naturais do mobile
- **Haptic Feedback**: Feedback tátil (quando suportado)

## 🔧 **Instalação e Deploy**

### **Desenvolvimento Local**
```bash
# Inicie um servidor local
python -m http.server 8000
# ou
npx serve .
```

### **Produção**
1. **Upload**: Faça upload dos arquivos para seu servidor
2. **HTTPS**: Configure HTTPS (requerido para PWA)
3. **Teste**: Teste em múltiplos dispositivos
4. **Monitore**: Use as ferramentas de desenvolvedor

## 📊 **Relatórios e Exportação**

### **Formatos Suportados**
- **CSV**: Para Excel e planilhas
- **PDF**: Relatórios formatados
- **JSON**: Para integração com outros sistemas

### **Mobile Export**
- **Share Menu**: Compartilhe arquivos diretamente
- **Cloud Save**: Salve diretamente na nuvem
- **Email**: Envie relatórios por email

## 🚀 **Futuras Melhorias**

### **Mobile Features**
- [ ] **Biometric Auth**: Login com impressão digital/face ID
- [ ] **Push Notifications**: Lembretes de eventos e pagamentos
- [ ] **Camera Integration**: Scan de documentos e recibos
- [ ] **GPS**: Localização para eventos
- [ ] **Voice Commands**: Comandos de voz

### **Advanced Features**
- [ ] **Multi-user**: Diferentes níveis de permissão
- [ ] **Cloud Sync**: Sincronização automática na nuvem
- [ ] **API Integration**: Conexão com outros sistemas
- [ ] **Real-time Updates**: Atualizações em tempo real

## 📝 **Notas Importantes**

### **Mobile**
1. **Instalação**: Instale o PWA para melhor experiência
2. **Offline**: Funciona offline após primeira carga
3. **Storage**: Limpe o cache se necessário nas configurações do navegador
4. **Updates**: O app atualiza automaticamente quando online

### **Compatibilidade**
- **iOS 12+**: Safari moderno
- **Android 7+**: Chrome moderno
- **Chrome 80+**: Melhor experiência
- **Safari 13+**: Suporte PWA completo

### **Performance**
- **Cache**: Primeira carga pode ser mais lenta
- **Storage**: Dados persistem entre sessões
- **Battery**: Otimizado para baixo consumo

## 🤝 **Suporte e Contribuição**

### **Reportar Problemas**
- **iOS**: Teste no Safari mais recente
- **Android**: Teste no Chrome mais recente
- **Logs**: Verifique o console (F12) para erros

### **Sugestões**
- **UX**: Melhorias de experiência mobile
- **Features**: Novas funcionalidades
- **Performance**: Otimizações de desempenho

---

**Desenvolvido com ❤️ para gestão de igrejas em todos os dispositivos**
