# HomeHair — Especificação do sistema

> Derivada de `ds-homehair.pen` (design system + telas, versão 2.28). O design define UI e textos; regras de backend, modelo de dados e APIs abaixo são **inferidas** das telas e marcadas como tal. Itens em "Lacunas" precisam de decisão.

## 1. Visão geral

**HomeHair** é um marketplace de **cabeleireiras em domicílio** ("A beleza que valoriza seu tempo."). Conecta clientes a profissionais que vão até a casa delas.

Três superfícies:

| Superfície | Público | Telas |
|---|---|---|
| Site público + fluxo de agendamento | Cliente | Início, Buscar, Perfil+agendamento, Confirmação, Serviços, Como funciona/FAQ, Entrar, Termos |
| Site de captação | Cabeleireira (prospect) | Plataforma para captar clientes, gerenciar atendimentos e controlar o financeiro (simulador de ganhos, cadastro) |
| Backoffice (painel) | Cabeleireira | Hoje, Agenda, Pedidos, Clientes, Serviços e horários, Ganhos, Meu perfil |

Também existe o frame "App - Agendamento" (390px, mobile) com a grade de horários — versão mobile do fluxo de agendar.

Material de marca (não-sistema): post Instagram, cartões de visita, logo vetorizado.

## 2. Princípios de produto (extraídos do copy)

- **Preço visível antes de agendar**; cada profissional define o próprio preço.
- **Pagamento no atendimento** (não há pagamento online no MVP). Formas vistas no extrato: Pix, Cartão, Dinheiro.
- **Sem senha**: login por código de 6 dígitos via WhatsApp.
- **WhatsApp é o canal central**: confirmação, remarcação/cancelamento (link), suporte, contato de profissionais.
- A profissional **leva todo o material**; a cliente precisa de cadeira, espelho, tomada (coloração: ponto de água).
- Busca por **CEP/localização** e **distância**.
- Dados pessoais sob **LGPD** (acesso, correção, exclusão).

## 3. Design system

### 3.1 Tokens (variáveis do .pen)

| Token | Valor | Uso |
|---|---|---|
| `orange` | #F26B1D | Logo, capas, destaques |
| `orange-strong` | #C04E0C | Botões e texto em laranja (contraste) |
| `peach` | #FFE8D9 | Seleção, fundos suaves |
| `ink` | #2A1F1A | Texto principal |
| `muted` | #6E615B | Texto secundário |
| `white` | #FFFFFF | Fundo principal |
| `surface` | #F5F4F4 | Superfícies/cards |
| `line` | #E6E2E0 | Bordas |
| `success` | #1F7A4D | Confirmado/sucesso |
| `logo-gray` | #C8CCCD | Lado cinza do símbolo |
| `font-title` | Outfit | Títulos |
| `font-body` | DM Sans | Corpo |

### 3.2 Tipografia

Display Outfit 700/56 · Título Outfit 600/32 · Subtítulo Outfit 500/22 · Corpo DM Sans 400/16 · Legenda DM Sans 500/13.

### 3.3 Logo

Símbolo circular + wordmark "home|hair". Versões: principal (fundo claro), empilhada (perfis/uniforme), fundo escuro. Tamanhos 96/64/40/24 px; mínimo 24 px; área livre = ¼ do diâmetro.

### 3.4 Componentes reutilizáveis

| Componente | Variantes/estados | Observações |
|---|---|---|
| Botão principal / secundário | altura 52 | "Agendar visita" / "Ver serviços" |
| Horário | livre · escolhido · ocupado | 100×48; livre = ex. `09:00`, escolhido usa `peach` |
| Cartão de serviço | — | ícone 56×56, nome, duração, preço (ex. Corte feminino · 45 min · R$ 80) |
| Campo de endereço | — | "Onde vai ser o atendimento?" |
| Resumo do agendamento | — | data/hora, serviços, duração, total + "pague no atendimento" |
| Site/Menu | — | Logo · Como funciona · Sou cabeleireira · Entrar |
| Site/Rodapé | — | Colunas Marca, Ajuda, Serviços, Bairros de exemplo, Contato |
| Backoffice/Menu lateral | item ativo | 240px; Hoje, Agenda, Pedidos, Clientes, Serviços e horários, Ganhos, Meu perfil + conta |

Outros padrões recorrentes: seletor de dia (pílulas "Qui, 17"), chips de filtro, card de profissional (nota, distância, horários livres), FAQ, linha do tempo, tabela.

## 4. Site público (cliente)

### 4.1 Início
- Hero com **busca por CEP** ("Buscar profissionais"; alternativa: usar localização).
- Link "É cabeleireira? Divulgue seu trabalho na HomeHair →".
- Provas: "Em domicílio", "Corte a partir de R$ 80", "Sexta, 10:30 horário livre".
- Vitrine "Perto de {bairro}": chips Corte/Escova/Coloração + 3 cards de profissional.
- "Como funciona" em dois caminhos (cliente: CEP → comparar → agendar; cabeleireira: perfil → buscas → atender).
- Depoimentos (hoje de exemplo).

### 4.2 Buscar profissionais
- Entrada: CEP + bairro resolvido (ex. `04101-000 · Vila Mariana`).
- **Seletor de dia** (5 dias a partir de hoje).
- **Filtros**: Serviço (Corte/Escova/Coloração), Período (Qualquer/Manhã/Tarde), Distância (até 2/5/10 km).
- Lista **ordenada por distância**, título "N profissionais para {serviço} na {dia}".
- Card: nome, nota, cidade/UF, distância, serviços, bio curta, **horários livres do dia**, preço do serviço filtrado, "Ver perfil".

### 4.3 Perfil e agendamento
- Perfil: nome, nota, distância, bairros atendidos, **Sobre**, **Serviços escolhidos**, **Avaliações**.
- Painel de agendamento (460px): "Agendar com {nome}" → dia → horário → serviços (multi-seleção, ex. corte + escova) → endereço → resumo/total.

### 4.4 Agendamento confirmado
- Selo de confirmação, texto "{Nome} vai até você. Enviamos os detalhes para o seu WhatsApp."
- Comprovante: profissional, quando, serviços, duração, endereço, total ("pague no atendimento").
- Ações: **Adicionar à agenda** (calendário), **Remarcar ou cancelar**.

### 4.5 Serviços
Três serviços de catálogo, cada um com descrição, requisito da cliente, "a partir de" preço, duração típica, CTA "Ver profissionais":
- **Corte** — a partir de R$ 80 · 45 min · cadeira e espelho.
- **Escova** — a partir de R$ 60 · 45 min · tomada perto da cadeira.
- **Coloração** — a partir de R$ 180 · 2 h · ponto de água e toalha velha; teste combinado antes.

### 4.6 Como funciona e dúvidas
4 etapas (Busque, Compare, Agende, Receba) + FAQ (o que ter em casa, pagamento, remarcar/cancelar, quem leva material, crianças) + botão "Chamar no WhatsApp".

### 4.7 Entrar
Escolha **Sou cliente / Sou cabeleireira** → WhatsApp → "Receber código" → código de 6 dígitos (OTP), sem senha. Cliente vê/remarca visitas; cabeleireira entra no painel.

### 4.8 Termos e privacidade
6 seções (o que faz, agendamento/cancelamento, pagamento, dados coletados, uso dos dados, direitos LGPD). **Marcado como rascunho para revisão jurídica** — não publicar sem revisão.

## 5. Site de captação (posicionamento: plataforma para a profissional)

> **Atualizado** a partir da nova versão do `.pen`. A frase-chave mudou de "Trabalhe como HomeHair" (a profissional vira parte da marca) para **"Mais clientes. Agenda em dia. Ganhos sob controle."**: a HomeHair é a **plataforma** que a profissional usa para captar clientes, gerenciar atendimentos e acompanhar o financeiro. "Você segue sendo a sua marca. A gente cuida do resto." O nome do frame no arquivo ainda é "Site - Trabalhe como HomeHair".

**Seções**: Abertura (CTAs "Criar meu perfil", "Ver como funciona") · **A plataforma** (3 pilares) · **Simulador de ganhos** · Requisitos ("O que você leva e o que a plataforma oferece") · Como entrar (4 passos) · Dúvidas · Formulário de cadastro. Menu: A plataforma, Ganhos, Requisitos, Dúvidas.

**Os 3 pilares** (cada um espelha uma tela do painel):

| Pilar | Mensagem | Tela do painel |
|---|---|---|
| Novos clientes | Clientes do bairro encontram o perfil e pedem horário (card de pedido com Aceitar/Recusar) | Pedidos |
| Atendimentos | Agenda, endereços e rota do dia, com aviso para a cliente | Hoje / Agenda |
| Controle financeiro | Quanto entrou, de quem e como foi pago, semana a semana (ex.: R$ 2.395 em dezembro, 26 visitas, média R$ 92) | Ganhos |

Complemento: "Uma sexta-feira na sua agenda" (visitas, deslocamento e intervalos organizados).

**Simulador** (regra explícita no design):
- Entradas: visitas/semana (5/10/15) e valor médio por visita (R$ 80/125/180).
- Saída: `visitas × valor × 4 semanas`. Ex.: 10 × 125 × 4 = **R$ 5.000**; comparativo 5 → R$ 2.500, 15 → R$ 7.500.
- Aviso: valor bruto, antes de produtos, transporte e "das condições de uso da plataforma" (antes dizia "repasse à HomeHair").

**O que a plataforma oferece**: agenda organizada (visitas confirmadas com horário e endereço), novos clientes (pedidos dos bairros escolhidos), apoio pelo WhatsApp, **controle financeiro** (ganhos, recebimentos e extrato do mês). *Removido:* "Marca e materiais (logo, avental e cartões HomeHair)".

**Funil de onboarding** (simplificado, sem atendimento-teste):
1. Cadastro: formulário com bairros e serviços.
2. Confirmação: confirmação dos dados pelo WhatsApp.
3. Monte seu perfil: serviços, preços, bairros e horários.
4. Receba pedidos: clientes da região passam a encontrar a profissional.

**FAQ**: "Quanto custa usar a HomeHair?" → "As condições são apresentadas antes de você ativar o perfil." (substitui "Como funciona o repasse?").

**Formulário** ("Criar meu perfil"): nome completo, WhatsApp, bairros (texto livre), serviços (Corte/Escova/Coloração, multi), tempo de experiência (até 2 anos / 2–5 / mais de 5). Consentimento: dados usados só para falar do cadastro.

## 6. Backoffice (cabeleireira)

Menu lateral fixo (240px). Telas 1440×900.

| Tela | Conteúdo / comportamento |
|---|---|
| **Hoje** | Saudação; indicadores (Hoje, Esta semana, mês até ontem — valor + nº de visitas); contador de pedidos novos; **rota de hoje** (visitas em ordem com horário, cliente, serviço+preço, endereço/bairro, tempo até a próxima) com ações *Abrir rota*, *Avisar no WhatsApp*, *Concluir visita*; lista resumida de pedidos novos → "Responder pedidos". |
| **Agenda** | Calendário semanal (seg–sáb, 09h–17h), semana anterior/próxima, **Bloquear horário**. Eventos com hora·cliente·serviço. Estados: **Confirmada**, **Hoje**, **Pedido pendente** ("Aguardando resposta"). Cabeçalho resume visitas confirmadas e valor da semana. |
| **Pedidos** | Lista de pedidos pendentes + detalhe: cliente (nova/recorrente), quando, serviço+valor, endereço, **distância da região base**, recado, aviso de encaixe ("Cabe na sua agenda: a próxima visita é às 14:00"). Ações: **Aceitar**, **Sugerir outro horário**, **Recusar**. |
| **Clientes** | Tabela: Cliente, Bairro, Visitas, Última visita, Próxima visita (com status). Busca por nome ou bairro. |
| **Serviços e horários** | "É isso que as clientes veem ao buscar você". Serviços (nome, duração, preço; opção de **ocultar das buscas**, ex. Coloração), **bairros atendidos** (chips + adicionar), **horário por dia da semana** (início–fim ou "Não atendo"). Botão "Salvar alterações". |
| **Ganhos** | Mês corrente: recebido, visitas concluídas, média por visita, agendado a receber, **por semana** (barras), **últimos recebimentos** (data, cliente, serviço, forma, valor), "Baixar extrato". Nota: o repasse à HomeHair ainda não está definido. |
| **Meu perfil** | Foto, nome exibido, WhatsApp, estado/cidade, sobre você; bairros editados em outra tela; **pré-visualização "Como a cliente vê"**. "Salvar perfil". |

## 7. Modelo de domínio (inferido)

```
Cliente        id, nome, whatsapp, enderecos[], consentimentoLGPD
Profissional   id, nome, whatsapp, foto, bio, cidade, uf, baseGeo, status(onboarding|ativa|pausada), notaMedia
ServicoCatalogo id, nome(Corte|Escova|Coloração), descricao, requisitosCliente
ServicoProf    profissionalId, servicoId, duracaoMin, preco, visivelNaBusca
BairroAtendido profissionalId, bairro (+ geo/raio)
Disponibilidade profissionalId, diaSemana, inicio, fim | fechado
Bloqueio       profissionalId, inicio, fim
Agendamento    id, clienteId, profissionalId, inicio, fim, enderecoId, itens[servico,preco], total,
               status(pendente|confirmado|concluido|cancelado|recusado|remarcacao_sugerida),
               recado, formaPagamento(pix|cartao|dinheiro) — registrada no atendimento
Avaliacao      agendamentoId, nota, texto
CadastroProfissional  nome, whatsapp, bairros, servicos[], experiencia, status do funil
CodigoLogin    whatsapp, codigoHash, expiraEm, tentativas
```

## 8. Fluxos e regras

1. **Agendar (cliente)**: CEP → busca (dia/filtros) → perfil → escolher horário + serviços + endereço → cria `Agendamento(pendente)` → profissional aceita → `confirmado` → WhatsApp com detalhes e link de remarcar/cancelar.
   - *Inferência*: o painel mostra "Pedidos" e "Aguardando resposta", logo o agendamento é **sujeito à aceite**; a tela de confirmação para a cliente diz "Visita agendada!" — decidir se o horário é reservado imediatamente (ver Lacunas).
2. **Disponibilidade exibida** = horários da profissional (Disponibilidade) − Bloqueios − agendamentos pendentes/confirmados − deslocamento entre visitas, filtrado por período e dentro dos bairros atendidos.
3. **Duração total** = soma das durações dos serviços escolhidos; **total** = soma dos preços (ex. Corte 80 + Escova 65 = R$ 145).
4. **Resposta a pedido**: aceitar → confirma; sugerir outro horário → cliente notificada; recusar → libera horário.
5. **Concluir visita** → vira recebimento em Ganhos (forma de pagamento informada).
6. **Remarcar/cancelar**: pelo link no WhatsApp, "com antecedência" (prazo não definido).
7. **Login OTP**: WhatsApp → código 6 dígitos → sessão; papéis cliente/cabeleireira.
8. **Ocultar serviço** (ex. Coloração) remove a profissional das buscas daquele serviço.
9. **Onboarding de profissional**: formulário → confirmação dos dados por WhatsApp → profissional monta o próprio perfil (serviços, preços, bairros, horários) → perfil ativado e passa a receber pedidos. O atendimento-teste acompanhado foi removido do design; o passo "ativar o perfil" pode seguir manual no MVP.

## 9. Integrações necessárias (inferidas)

- **WhatsApp** (WhatsApp Business API ou provedor): OTP, confirmações, lembretes, avisos ao cliente, suporte.
- **Geocoding por CEP** + cálculo de distância (ex. ViaCEP + geocoder).
- **Calendário**: export .ics/Google Calendar ("Adicionar à agenda").
- Rota: "Abrir rota" → deep link para Maps/Waze.
- Extrato: geração CSV/PDF.

## 10. Estados e conteúdo de exemplo

Todo o conteúdo atual é **fictício e sinalizado como tal** ("perfis de exemplo", "depoimentos de exemplo", "(00) 00000-0000", "@seu.perfil"). Substituir por dados reais antes do lançamento; remover ou trocar os rótulos de exemplo.

## 11. Lacunas e inconsistências no design

1. **Modelo de receita indefinido.** O site de captação agora diz "as condições são apresentadas antes de você ativar o perfil" (sem citar repasse), mas o painel de Ganhos ainda diz "O repasse à HomeHair ainda precisa ser definido". Decidir entre comissão, mensalidade ou gratuito no início, e alinhar os dois textos. Quem pergunta "quanto custa?" precisa de resposta.
1a. **Posicionamento × operação**: o site promete "controle financeiro" (ganhos, recebimentos, extrato) e "rota do dia"; o painel precisa entregar isso (Ganhos tem "Baixar extrato"; "Abrir rota" depende de integração de mapas). Garantir que o MVP cubra o que o site promete.
2. **Pagamento só presencial**: sem cobrança online, sinal ou política de no-show/cancelamento tardio.
3. **Aceite vs. reserva imediata**: a cliente vê "Visita agendada!", mas o painel trata como pedido pendente. Definir tempo limite de resposta e o que acontece se expirar.
4. **Prazo de cancelamento/remarcação** ("com antecedência") sem valor.
5. **Valores divergentes**: componente de resumo mostra R$ 140 (corte+escova), mas perfil/painel/confirmação usam R$ 145 (80+65); site de captação cita "Corte + escova R$ 140" em uma visita. Padronizar (preço é por profissional).
6. **Ganhos**: "26 visitas" vs "21 cortes e 11 escovas" (32) — presumivelmente combos contam nos dois; deixar explícito. Média R$ 92 (2.395/26).
7. **Coloração**: catálogo lista "a partir de R$ 180", mas no painel pode estar oculta das buscas e exige teste prévio — falta o fluxo do teste.
8. **Atendimento a crianças** e demais atributos de perfil não têm campo no painel.
9. **Cobertura**: só São Paulo/SP nos exemplos; definir cidades/bairros suportados e regra para CEP fora de área (estado vazio).
10. **Estados ausentes no design**: busca sem resultados, erro/OTP inválido, horário que ficou indisponível, carregamento, perfil sem avaliações, cliente sem visitas.
11. **Avaliações**: não há tela/fluxo para a cliente avaliar após a visita.
12. **Segurança do profissional/cliente**: endereço é compartilhado com a profissional escolhida (Termos); definir quando é revelado (só após confirmação?) e verificação de identidade da profissional.
13. **Termos**: rascunho; precisa de revisão jurídica. Falta política de retenção de dados.
14. **Acessibilidade**: `orange` (#F26B1D) em texto sobre branco tem contraste baixo — por isso `orange-strong`; validar AA nos botões.
15. **Responsivo**: só há versão mobile do agendamento (390px); as demais telas existem apenas em 1440px.

## 12. Sugestão de fatiamento (MVP)

1. Marca + tokens + componentes (design system em código).
2. Busca por CEP + perfil + criação de pedido (cliente, sem login ou com OTP).
3. Login OTP por WhatsApp + painel: Pedidos, Hoje, Agenda.
4. Serviços e horários + Meu perfil (alimentam a busca).
5. Clientes + Ganhos (leitura).
6. Site de captação com simulador e formulário.
7. Páginas estáticas: Serviços, Como funciona, Termos.
