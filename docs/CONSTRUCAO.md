# Página em construção

Uma mini obra em um data center: um operador usa a escavadeira (com um garfo)
para tirar servidores do palete e instalar um por um no rack. Com os 5
instalados, o rack fica online e a obra recomeça.

Feito com SVG, CSS e React, sem dependências novas.

## Estrutura

```txt
public/assets/            artes, uma peça por arquivo
├── personagem/           cabeça, tronco, braço e antebraço com a mão
├── escavadeira/          cabine, carroceria, esteira, braço e garfo
├── datacenter/           rack da obra, racks de fundo e servidor
└── obra/                 cone, palete e bobina de cabo
src/
├── obra/                 lógica pura, sem React
│   ├── medidas.ts        tamanho do palco e posições (palete, rack, braço)
│   ├── roteiro.ts        o que acontece em cada instante
│   └── cinematica.ts     ângulos do braço para o garfo chegar a um ponto
├── components/
│   ├── cena-obra/        junta tudo; useRelogio.ts conta o tempo
│   ├── operador/         o personagem
│   ├── escavadeira/      a máquina
│   └── datacenter/       sala, monitor e servidor
└── app/page.tsx          rota "/": texto e cena
```

## Fluxo a cada quadro

```txt
useRelogio ──► estadoDaObra(tempo) ──► posição do garfo, carga, contagem
                                        │
                                        ▼
                               resolverBraco(garfo) ──► ângulos
                                        │
              ┌─────────────────────────┼──────────────────────┐
              ▼                         ▼                      ▼
         Escavadeira                Operador              Monitor/Rack
         gira o braço        olha o garfo e move        contam servidores
                              as alavancas
```

## Regras

- `src/obra/` não importa React nem componentes.
- `estadoDaObra` é uma função pura: o mesmo tempo gera a mesma cena. Isso
  permite testar o roteiro sem navegador (ainda não há testes).
- O `roteiro` diz **onde** o garfo deve estar; os ângulos são **calculados**.
  Para mudar a obra, não é preciso ajustar ângulo à mão.

## O personagem

| Camada | Movimento |
| --- | --- |
| cabeça (`cabeca.png`) | inclina na direção do garfo e pisca |
| tronco (`tronco.svg`) | respira |
| braços (2 peças por lado) | as mãos acompanham as alavancas |
| alavancas (no código) | esquerda segue o ombro da máquina; direita, o antebraço |

A cabeça foi recortada do desenho original. Tronco e braços são arte nova,
em um traço mais simples que o do desenho.

## Como alterar

- **Ritmo e sequência:** a `duracao` dos passos em `roteiro.ts`.
- **Posição do palete e do rack:** `noPalete` e `noRack` em `medidas.ts`. As
  artes do palete e do rack ficam em `Sala.tsx` e precisam mudar junto. O
  braço alcança até 280 unidades a partir da base.
- **Quantidade de servidores:** `TOTAL_SERVIDORES`; confira se cabem no rack.
- **Tamanho da cabeça:** a imagem e os olhos em `Operador.tsx`.
- **Trocar uma arte:** substitua o arquivo mantendo o tamanho e os pontos de
  articulação anotados dentro do SVG.

## Decisões

- **SVG em um palco de 960 × 540:** todas as peças usam as mesmas coordenadas.
- **React redesenha a cada quadro:** simples, e a cena é pequena. Se ficar
  pesada, o caminho é atualizar só os atributos que mudam.
- **App continua na raiz:** mover para `apps/web` mexeria no deploy do site.
- Com "reduzir movimento" ativado, a obra fica parada em uma cena.

## Rodar localmente

```bash
npm ci
npm run dev -- -p 8080
```
