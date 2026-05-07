// ==========================================
// CONFIGURAÇÕES E ESTADO GLOBAL
// ==========================================
const CONFIG = {
  fatias: 12,           // Número de divisões da simetria circular
  espessura: 2,         // Grossura inicial da linha (pincel)
  auto: false,          // Define se o desenho automático está ligado
  menu: true,           // Controla a visibilidade da interface (HUD)
  modo: 'normal',       // Estilo de desenho atual
  corFundo: 10,         // Tom de cinza quase preto para o fundo
  glow: true            // Liga/Desliga o efeito de brilho neon
};

let seletorCor;          // Variável que guardará o componente de cor do p5.js
let botoesMenu = [];     // Array para armazenar e controlar os botões criados

// ==========================================
// CONFIGURAÇÃO INICIAL 
// ==========================================
function setup() {
  createCanvas(windowWidth, windowHeight); // Cria a tela do tamanho da janela
  angleMode(DEGREES);                      // Define o uso de Graus em vez de Radianos
  background(CONFIG.corFundo);             // Pinta o fundo inicial

  // Configuração do Seletor de Cores
  seletorCor = createColorPicker('#00dbff'); // Cria o seletor com ciano padrão
  seletorCor.position(20, 40);               // Posiciona no canto superior esquerdo
  seletorCor.style('height', '30px');        // Define a altura visual do componente
  
  prepararInterface();                       // Chama a criação dos botões de modo
}

// ==========================================
// LOOP DE RENDERIZAÇÃO 
// ==========================================
function draw() {
  // Cria o rastro: a cada 10 frames, desenha um fundo quase transparente
  if (frameCount % 10 === 0) {
    background(CONFIG.corFundo, 5); 
  }

  gestorDesenho();  // Processa a lógica de desenho e pincel
  renderizarUI();   // Desenha a interface e os textos
}

// ==========================================
// 4. LÓGICA DO MOTOR DE DESENHO
// ==========================================
function gestorDesenho() {
  let corAtual = seletorCor.color(); // Pega a cor selecionada no componente
  
  // Lógica do Efeito Glow (Brilho Neon)
  if (CONFIG.glow) {
    drawingContext.shadowBlur = 15;        // Define o tamanho do borrão da sombra
    drawingContext.shadowColor = corAtual; // Define a cor da sombra como a cor do pincel
  } else {
    drawingContext.shadowBlur = 0;         // Remove a sombra (brilho)
  }

  stroke(corAtual);               // Define a cor da linha
  strokeWeight(CONFIG.espessura); // Define a grossura da linha

  // Decisão de qual entrada processar
  if (CONFIG.auto) {
    executarIA(); // Se modo automático estiver on, a IA assume
  } else if (mouseIsPressed && mouseY > 80) { // Se clicar e não estiver sobre o menu
    // Busca e executa a função de desenho dentro do objeto ESTILOS
    ESTILOS[CONFIG.modo](mouseX, mouseY, pmouseX, pmouseY, corAtual, CONFIG.espessura);
  }
}

// Dicionário de Estilos: Facilita a expansão do código
const ESTILOS = {
  normal: (x, y, px, py) => {
    line(x, y, px, py); // Desenha uma linha comum entre ponto atual e anterior
  },
  espelhado: (x, y, px, py) => {
    line(width - x, height - y, width - px, height - py); // Desenha invertido
  },
  tremido: (x, y, px, py) => {
    let t = 10; // Intensidade do tremor
    line(x + random(-t, t), y + random(-t, t), px, py); // Soma valor aleatório à posição
  },
  caleidoscopio: (x, y, px, py, cor, esp) => {
    desenharSimetriaCircular(x, y, px, py, cor, esp); // Chama a função matemática
  }
};

// Matemática da Simetria Circular
function desenharSimetriaCircular(x, y, px, py, cor, esp) {
  push();                            // Salva o estado atual (coordenadas 0,0)
  translate(width / 2, height / 2);  // Move o centro para o meio da tela
  
  let ang = 360 / CONFIG.fatias;     // Calcula o ângulo de cada fatia
  let mx = x - width / 2;            // Ajusta X do mouse relativo ao centro
  let my = y - height / 2;           // Ajusta Y do mouse relativo ao centro
  let pmx = px - width / 2;          // Ajusta X anterior relativo ao centro
  let pmy = py - height / 2;         // Ajusta Y anterior relativo ao centro

  for (let i = 0; i < CONFIG.fatias; i++) {
    rotate(ang);                     // Gira a tela em direção à próxima fatia
    line(mx, my, pmx, pmy);          // Desenha a linha naquela fatia
    push();                          // Entra no estado de sub-simetria
    scale(1, -1);                    // Inverte o eixo Y (espelhamento interno)
    line(mx, my, pmx, pmy);          // Desenha a linha espelhada
    pop();                           // Sai do estado de sub-simetria
  }
  pop();                             // Volta as coordenadas para o padrão (0,0 no canto)
}

function executarIA() {
  let x = random(width);             // Posição X aleatória
  let y = random(height);            // Posição Y aleatória
  let corRandom = color(random(255), random(255), 255, 150); // Cor com transparência
  stroke(corRandom);                 // Aplica a cor aleatória
  // Executa o modo atual usando coordenadas aleatórias
  ESTILOS[CONFIG.modo](x, y, x + random(-20, 20), y + random(-20, 20), corRandom, CONFIG.espessura);
}

// ==========================================
// 5. INTERFACE DO USUÁRIO (UI / HUD)
// ==========================================
function prepararInterface() {
  const labels = ['NORMAL', 'ESPELHADO', 'TREMIDO', 'CALEIDOSCOPIO'];
  let xOffset = 140; // Posição inicial após o seletor de cores

  labels.forEach(label => {
    let btn = createButton(label);               // Cria o botão HTML
    btn.position(xOffset, 40);                   // Posiciona no topo
    btn.class('btn-custom');                     // Adiciona uma classe para CSS
    btn.mousePressed(() => CONFIG.modo = label.toLowerCase()); // Muda o modo ao clicar
    botoesMenu.push(btn);                        // Guarda no array para controle
    xOffset += btn.size().width + 10;            // Empurra o próximo botão para o lado
  });
}

function renderizarUI() {
  // Lógica de Ocultar Menu
  if (!CONFIG.menu) {
    botoesMenu.forEach(b => b.hide());           // Esconde os botões HTML
    seletorCor.hide();                           // Esconde o seletor de cor
    fill(255, 50);                               // Branco transparente
    text("H para Menu", 20, 20);                // Mensagem de dica
    return;                                      // Interrompe o desenho da UI aqui
  }

  seletorCor.show();                             // Mostra o seletor
  botoesMenu.forEach(b => b.show());             // Mostra os botões

  // Barra de fundo do HUD
  noStroke();                                    // Sem borda no retângulo
  fill(0, 200);                                  // Preto semi-transparente
  rect(0, 0, width, 80);                         // Desenha o fundo do menu
  
  // Textos Informativos
  fill(0, 219, 255);                             // Cor ciano neon para o texto
  textSize(10);                                  // Fonte pequena
  textFont('Courier New');                       // Fonte estilo terminal
  text(`> MODO: ${CONFIG.modo.toUpperCase()}`, 140, 25);
  text(`> FATIAS: ${CONFIG.fatias} (M/L)`, 300, 25);
  text(`> PINCEL: ${CONFIG.espessura} (SETAS)`, 420, 25);
  
  fill(255);                                     // Cor branca
  text("C: Limpar | S: Salvar | G: Glow Toggle", width - 250, 25);
}

// ==========================================
// 6. EVENTOS DE SISTEMA
// ==========================================
function keyPressed() {
  // Mapeamento de teclas para funções
  const acoes = {
    'c': () => background(CONFIG.corFundo),      // Limpa a tela
    's': () => saveCanvas('arte_digital', 'png'), // Salva a imagem
    'a': () => CONFIG.auto = !CONFIG.auto,       // Liga/Desliga IA
    'h': () => CONFIG.menu = !CONFIG.menu,       // Liga/Desliga Menu
    'g': () => CONFIG.glow = !CONFIG.glow,       // Liga/Desliga Brilho
    'm': () => CONFIG.fatias = min(CONFIG.fatias + 2, 40), // Aumenta fatias (máx 40)
    'l': () => CONFIG.fatias = max(CONFIG.fatias - 2, 4),  // Diminui fatias (min 4)
    'ArrowUp': () => CONFIG.espessura = min(CONFIG.espessura + 1, 30),   // Pincel maior
    'ArrowDown': () => CONFIG.espessura = max(CONFIG.espessura - 1, 1)    // Pincel menor
  };

  // Executa a ação se a tecla existir no mapa acima
  if (acoes[key]) acoes[key]();
  if (acoes[cone]) acoes[cone](); // Garante funcionamento de teclas como ArrowUp
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);      // Ajusta o canvas ao novo tamanho da janela
  background(CONFIG.corFundo);                  // Limpa para evitar distorções
}