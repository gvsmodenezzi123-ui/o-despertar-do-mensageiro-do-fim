/* lore.js — Códice das Nações (fora do fluxo principal), Contos de Ninar (5) e Memórias (5) */
const PAGES=[
 {t:'A Entidade que se cansou do silêncio',x:'Antes do tempo, havia só a Entidade, tão sozinha que até o silêncio pesava. Um dia, de puro tédio, ela rasgou um pedaço de si mesma. Da ferida nasceu Chūmon, e em Chūmon nasceram cinco povos.'},
 {t:'O fogo negro e a luz fria',x:'Os demônios tinham olhos de brasa e um fogo negro que queimava até a alma. Os anjos tinham a luz e a cura, e eram tão bons que se achavam melhores que todos. Nenhum dos dois sabia dividir o céu.'},
 {t:'Os pastores de sombra',x:'Os psicopombos não brigavam: guiavam os mortos pelo véu, em silêncio. Mas quando a guerra veio, os mortos eram tantos que os pastores enlouqueceram.'},
 {t:'O reino dos olhos de esmeralda',x:'Acima de todos ficava Aetheria, onde voavam dragões de ouro com olhos de esmeralda. Dizem que, quando um dragão de Aetheria desce, ele não vem conversar.'},
 {t:'O povo que sobreviveu',x:'Os humanos não tinham garras, nem asas, nem vida eterna. Por isso se esconderam, aprenderam e sobreviveram. Vendo a inveja dos outros povos, a Entidade partiu o mundo em camadas e deu aos humanos a mais quieta de todas.'}];
const MEMS=[
 {t:'Os tios',x:'Duas tabuletas e nenhuma foto. Eles nunca gostaram de câmeras. Hakkai já não lembra direito da voz deles.'},
 {t:'Foto da turma',x:'A foto do começo do ano. Kuro fazendo careta, Haru rindo de Kuro. Hakkai no canto, quase fora do quadro.'},
 {t:'O muro',x:'Todo dia, o mesmo pedaço de muro. Todo dia, ela já estava lá antes dele.'},
 {t:'A mesa do canto',x:'O café da galeria. Haru estudando de verdade, Kuro roubando batata, Hakkai fingindo que lia.'},
 {t:'O desenho',x:'No clube de artes, um desenho de Haru: três figuras num muro, sob um céu sem névoa. Ela nunca mostrou para ninguém.'}];
function gotPage(i){if(!G.col.pages.includes(i)){G.col.pages.push(i);gainXP(10);const v=progView();toast('Conto de Ninar · '+v.pages+'/'+v.pagesT+' · no Códice');sfx.ok()}}
function gotMem(i){if(!G.col.mem.includes(i)){G.col.mem.push(i);gainXP(10);const v=progView();toast('Memória · '+MEMS[i].t+' · '+v.mem+'/'+v.memT);sfx.ok()}}

/* Códice: o lore das Nações que saiu do prólogo. Sempre aberto; cada Conto de Ninar
   encontrado acrescenta a versão "de criança" daquela entrada. */
const CODEX=[
 {t:'A Entidade e Chūmon',x:'Antes do tempo, da matéria e do vácuo, havia só a Entidade. Movida por um tédio ancestral, ela rasgou a própria essência, e da ferida nasceu o mundo de Chūmon.',pg:0},
 {t:'Nações Demoníaca e Angelical',x:'Demônios: senhores de chamas negras que queimam a carne e a alma. Anjos: donos da luz e da cura, de uma benevolência tão extrema que virou arrogância cega.',pg:1},
 {t:'Nação Psicopomba',x:'Sombras silenciosas encarregadas de pastorear as almas pelo véu da morte.',pg:2},
 {t:'Nação Aetheria',x:'Os céus: dragões colossais, sereias letais e feras além da compreensão. Na Primeira Conflagração, seus dragões reduziram cidades a cinzas.',pg:3},
 {t:'Psico e as cinco cidades',x:'Na Nação Psicopomba não há chão contínuo: ilhas de rocha flutuam presas a correntes invisíveis. Sobre elas, cinco cidades vitorianas — Belt, Malian, Morgitus, Escad e, no centro, a colossal Psico. A Tensão Vital é tão densa que o céu é verde e a chuva evapora antes de tocar o chão.',pg:null,req:'c2'},
 {t:'Nação Humana e a Terra',x:'Sem garras, sem asas, sem imortalidade. Os humanos se esconderam em túneis, aprenderam a guerrilha e sobreviveram. Antes do extermínio, a Entidade fraturou Chūmon em camadas e deixou a eles a mais quieta: a Terra.',pg:4}];
