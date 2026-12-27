# AEGION AI | Investigação de incidentes no Windows

**[Abrir demonstração interativa](https://claudineyanjoscr7.github.io/aegion-ai-demo/)** · Funciona no navegador, sem cadastro ou instalação.

Como distinguir um erro de digitação de um possível acesso indevido? O AEGION AI reúne eventos do Windows em uma linha do tempo e mostra as relações entre contas, arquivos, processos, e-mails, domínios e alertas. A proposta é ajudar o operador a entender o que aconteceu e decidir como responder.

[![Demonstração do AEGION AI com linha do tempo, grafo e correlação entre e-mails e consultas DNS](preview.png)](https://claudineyanjoscr7.github.io/aegion-ai-demo/)

## Novidade no grafo

Abra **E-mails e sites** e selecione **Mesmo domínio** na linha do tempo. A ligação entre os dois nós mostra que o navegador consultou o mesmo domínio declarado pelo remetente. Selecione **Sysmon** para entender por que essa evidência, sozinha, não confirma um clique.

## Explore em um minuto

1. Abra **Acesso suspeito** e avance até **Acesso após falhas**.
2. Selecione **Conta · Ana** no grafo. Compare a evidência de autenticação com a orientação de revisão humana.
3. Experimente **Detecção de vírus** e **Alterações em massa** para ver por que a resposta muda conforme as evidências.

| Cenário | Decisão demonstrada |
| --- | --- |
| Acesso suspeito | Correlacionar falhas seguidas de uma entrada bem-sucedida e solicitar confirmação da titular. |
| Detecção de vírus | Distinguir a detecção de um arquivo da confirmação de que ele foi colocado em quarentena. |
| E-mails e sites | Comparar o domínio do remetente com uma consulta DNS sem presumir que houve um clique. |
| Alterações em massa | Investigar o contexto de uma mudança em lote antes de classificá-la como ransomware. |

## Decisões de engenharia

O aplicativo para Windows utiliza **Python, SQLite, Tkinter e WebView2**. A coleta local consulta canais de eventos do Windows, incluindo Sysmon, Security e Microsoft Defender. A interface combina um grafo de relações, histórico de eventos, alertas por voz e comandos assistidos. As varreduras solicitadas pelo operador exigem confirmação.

O projeto usa uma escala interna de prioridade chamada DEFCON. Os rótulos indicam urgência de revisão, sem estimar a probabilidade de invasão.

## Escopo desta publicação

A demonstração foi desenvolvida separadamente em **HTML, CSS, JavaScript e SVG**. Os quatro roteiros são fictícios e as orientações são predefinidas. A página não executa o agente, lê arquivos locais, consulta o Windows ou envia telemetria do dispositivo. O código do agente, dados operacionais, credenciais e gravações reais ficam fora deste repositório.

Para explorar offline, baixe o repositório, extraia os arquivos e abra `index.html`.

**Autor** · [@claudineyanjosCR7](https://github.com/claudineyanjosCR7)
