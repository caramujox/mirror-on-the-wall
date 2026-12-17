# Fotos

Todas as fotos do site ficam nesta pasta. Enquanto um arquivo não existe, o site mostra um
bloco cinza no tamanho e na proporção exatos da foto final.

**Para colocar uma foto:** salve o arquivo aqui com o nome do espaço (tabela abaixo) e a extensão
`.jpg`, `.png`, `.webp` ou `.avif`. Não é preciso mexer em código nem em layout — o componente
`Photo` encontra o arquivo, gera as versões otimizadas e aplica `object-fit: cover`.

| Nome do arquivo     | Onde aparece                         | Proporção | Exportação recomendada |
|---------------------|--------------------------------------|-----------|------------------------|
| `home-portrait`     | Front page, coluna esquerda          | 4:5       | 1680 × 2100 px         |
| `personal-wide`     | Pessoal — galeria, foto horizontal   | 3:2       | 2400 × 1600 px         |
| `personal-left`     | Pessoal — galeria, vertical esquerda | 4:5       | 1200 × 1500 px         |
| `personal-right`    | Pessoal — galeria, vertical direita  | 4:5       | 1200 × 1500 px         |

Dicas:
- Exporte já em preto e branco (o site também aplica `grayscale` como garantia).
- Recorte na proporção indicada para controlar o enquadramento; se a proporção for diferente,
  a foto é cortada pelo centro.
- JPG com qualidade ~85 é suficiente; o build gera WebP em vários tamanhos.
- Legendas e textos alternativos ficam em `src/content/{pt,en}/personal.json` e `home.json`.
