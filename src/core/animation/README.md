# Núcleo de animação 2D

Os modos Ilustração e Pixel Art usam a mesma timeline raster. O modo do documento define como os pixels são pintados. A timeline define quando exibi-los. O timelapse continua registrando o processo de desenho separadamente.

## Contrato para o editor

- Um documento estático começa com `timeline.count() == 0`. Chamar `timeline.start(12)` cria o quadro inicial a partir das camadas abertas, a 12 FPS.
- `timeline.duplicate(2)` confirma a edição e acrescenta uma cópia do quadro atual com duração de dois ciclos. `timeline.append(-1,1)` acrescenta um quadro totalmente transparente. Nenhum dos dois seleciona o novo quadro.
- `timeline.select_frame(i)` confirma as alterações antes de carregar o quadro de índice `i`. O editor continua pintando nos buffers normais de `doc.L_px`. A troca limpa a seleção e o histórico local para que desfazer nunca restaure pixels de outro quadro.
- `timeline.frame_at(ms,looped)` calcula o índice pela duração acumulada. Um consumidor de reprodução deve ler as Cels diretamente, sem trocar o quadro de edição a cada atualização da tela.
- As operações que retornam `bool` podem falhar. O chamador deve conferir o resultado antes de atualizar a interface.

## Arquivo e memória

O arquivo `.sdraw` guarda o quadro atual nas camadas PNG usuais. A seção opcional `animation` do manifesto registra a versão, FPS, índice atual, quantidade de Cels, durações e referências por quadro e camada. Cada entrada de `slots[quadro * tracks + camada]` aponta para `animation/cel_N.bgra` ou vale -1 para transparência. Cada arquivo contém linhas de pixels BGRA de 8 bits por canal, na resolução da obra.

O limite atual é de 512 quadros, 128 camadas e 96 MiB para os buffers de Cels. O orçamento exclui o documento de trabalho e o histórico. Cópias compartilham as Cels até uma camada mudar. Um salvamento ou troca de quadro compara os pixels com a versão armazenada.

## Escopo atual

A API é interna. Todos os quadros usam a mesma geometria, ordem de camadas e propriedades de composição. Textos são globais. Antes de expor a timeline no editor, é preciso tratar mudanças estruturais em todos os quadros, integrar o histórico entre quadros e implementar a reprodução visual. O núcleo atual não oferece streaming de Cels nem exportação animada.

Os testes em `tests/core_test.ofs` exercitam os dois modos com `./build.sh test`.

## Falhas de gravação

Antes de começar a escrita, o núcleo confirma as alterações e verifica se as dimensões e o número de camadas continuam compatíveis. O salvamento usa um arquivo temporário na mesma pasta do destino. O arquivo anterior só é substituído após o fechamento do ZIP e a conferência do tamanho escrito. Se a gravação falhar, o estúdio permanece aberto.
