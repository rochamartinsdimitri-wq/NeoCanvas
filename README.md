# O NeoCanvas 🎨

## Declaração de Intenção
O **NeoCanvas** é um motor de desenho generativo interativo que une uma estética chamativa com o processamento de formas. O projeto explora um canvas com mais opções de desenho, sendo uma arte visual onde o utilizador manipula fluxos de cor, geometria e luz em tempo real. Através de múltiplos módulos de desenho — que vão do traço livre ao reflexo — o NeoCanvas transforma interações orgânicas em composições digitais vibrantes.

## Funcionalidades e Interação
O sistema opera através de um HUD (Heads-Up Display) reativo que permite o controle total da tela. A interface responde aos seguintes comandos:

* **Seletor de Espectro Neon:** Uma barra de gradiente customizada no topo esquerdo que permite "sintonizar" a cor do pincel através de cliques ou arraste.
* **Simetria Dinâmica:** Renderização simultânea em múltiplas fatias (ajustáveis) com espelhamento interno automático.
* **Modo Auto-Bot:** Um "despertar" da IA que utiliza *Perlin Noise* para gerar padrões orgânicos e circuitos elétricos sem intervenção humana.
* **Efeito de Persistência de Retina:** Sistema de rastro (*fade*) que mantém a história do desenho na tela, criando profundidade visual.

### Controlos de Teclado:
* `C`: **Clean Screen** (Limpa a tela).
* `S`: **Save/Export** (Guarda a pintura atual como imagem `.png`).
* `A`: **Toggle Auto-Bot** (Ativa/Desativa o modo automático).
* `G`: **Glow Engine** (Ativa/Desativa o brilho neon em tempo real).
* `M / L`: Aumenta ou diminui o número de **Fatias de Simetria**.
* `Setas (cima/baixo)`: Ajusta a **Espessura do Pincel**.

## Detalhes Técnicos e UI/UX
* **Neon Rendering Engine:** Utiliza o `shadowBlur` do Canvas 2D para simular iluminação física de neon sobre os traços.
* **Color Sampling:** Sistema customizado de leitura de píxeis no buffer da barra HUD para seleção de cores sem janelas externas.
* **Persistent Motion:** Algoritmo de rastro que redesenha o fundo com opacidade reduzida (*alpha*), evitando o acúmulo de processamento.
* **Dashboard Reativo:** HUD estilizado em código *Courier New* que informa o estado do sistema, modo ativo e parâmetros técnicos em tempo real.

## Tecnologias Utilizadas
* **p5.js** (Renderização gráfica principal e lógica de animação).
* **JavaScript (ES6+)** (Arquitetura de estados e dicionários de estilos).
* **HTML5 / CSS3** (Estruturação e contenção do canvas).

## Como Executar o Projeto
1. Fazer o download ou clonar este repositório.
2. Abrir a pasta num editor de código (ex: **Visual Studio Code**).
3. Iniciar um servidor local (recomenda-se a extensão **Live Server**).
4. Interagir com a tela utilizando o rato e os atalhos de teclado.

---
**Autor:** Dimitri Martins Nº29684