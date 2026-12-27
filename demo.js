// Roteiros ilustrativos. Nenhum dado é lido do sistema.
const cases = [
  {
    nodes: [
      ['net','192.0.2.18','Endereço fictício associado às tentativas de entrada.'],
      ['user','Conta · Ana','Identidade usada nos registros de autenticação.'],
      ['shield','IdentityGuard','Agrupa falhas por conta e origem para investigar a sequência.']
    ],
    events: [
      ['09:12:00',1,'Observação','Primeira falha','O Windows registrou uma senha incorreta. Um erro isolado pode ser apenas digitação.','Acompanhe novas tentativas antes de tomar uma decisão.'],
      ['09:12:24',2,'DEFCON 2','Falhas repetidas','Seis tentativas de entrada falharam para a mesma conta e origem em 24 segundos.','Confira a origem com a titular da conta. As falhas ainda não demonstram que houve acesso.'],
      ['09:12:41',3,'DEFCON 2','Acesso após falhas','A mesma conta entrou com sucesso logo após a sequência de falhas. O padrão sugere um possível acesso indevido.','Confirme a entrada com a titular por outro canal. Se ela não reconhecer a sessão, solicite a revogação ao responsável.'],
      ['09:13:02',4,'Revisão','Decisão do analista','O alerta reúne a origem, a conta e a ordem dos eventos para revisão humana.','Preserve os registros de autenticação. A identidade de quem entrou ainda precisa ser verificada.']
    ]
  },
  {
    nodes: [
      ['file','Relatório.zip','Arquivo fictício na pasta Downloads. Nenhuma amostra executável está incluída.'],
      ['file','Anexo de teste','Objeto mencionado na detecção simulada.'],
      ['shield','Defender','Fonte dos eventos de detecção e de tratamento no cenário.']
    ],
    events: [
      ['10:04:00',1,'Observação','Arquivo recebido','Um arquivo compactado apareceu na pasta Downloads do computador de treino.','Confira a procedência do anexo antes de abri-lo.'],
      ['10:04:05',2,'DEFCON 2','Vírus identificado','Um registro fictício do Defender sinalizou um objeto no anexo. Ainda não há confirmação de quarentena.','Mantenha o arquivo fechado e consulte o Histórico de proteção.'],
      ['10:04:12',3,'DEFCON 1','Falha na contenção','O próximo registro informa falha no tratamento da ameaça. O incidente permanece aberto.','Acione a equipe de segurança e confira a proteção do dispositivo antes de voltar a usá-lo.'],
      ['10:05:18',4,'Revisão','Verificação pendente','A detecção e a falha de tratamento foram associadas ao mesmo anexo.','Confirme no Defender se houve uma nova ação. Só encerre o incidente após verificar o resultado.']
    ]
  },
  {
    nodes: [
      ['file','Documentos','Pasta escolhida para o exemplo de monitoramento.'],
      ['file','12 arquivos','Doze arquivos de trabalho fictícios alterados em sequência.'],
      ['shield','File Sentinel','Compara os metadados da pasta escolhida em intervalos curtos.']
    ],
    events: [
      ['14:30:00',1,'Observação','Inventário inicial','O cenário começa com uma pasta de documentos em observação.','Use o estado inicial como referência para comparar as próximas alterações.'],
      ['14:30:08',2,'DEFCON 3','Mudanças em massa','Doze arquivos mudaram em oito segundos. Uma atualização em lote também pode produzir esse padrão.','Confira se alguém iniciou uma sincronização ou edição em lote.'],
      ['14:30:10',3,'DEFCON 3','Possível ransomware','O volume de mudanças superou o limite do exemplo. Não há evidência suficiente para confirmar criptografia.','Identifique o processo responsável e preserve as cópias de segurança.'],
      ['14:31:00',4,'Revisão','Atividade reconhecida','Neste cenário, o analista confirmou uma conversão de documentos previamente autorizada.','Registre a justificativa e continue observando a pasta. Nenhum bloqueio foi aplicado.']
    ]
  }
];
const el = id => document.getElementById(id);
const tabs = Array.from(document.querySelectorAll('nav button'));
const positions = [[270,174],[105,71],[433,71],[105,270],[433,270]];
let scenario = 0, step = 0;
function draw(selected) {
  const data = cases[scenario];
  const event = data.events[step];
  const nodes = [['pc','AEGION-LAB','Computador virtual do cenário, sem vínculo com o dispositivo do visitante.'],...data.nodes,
    ['alert','Incidente',event[3] + '. ' + event[4]]];
  const lines = positions.slice(1).map(([x,y],i) =>
    `<path d="M270 174L${x} ${y}" class="edge ${selected===i+1?'lit':''}"/>`);
  const points = nodes.map(([icon,name],i)=>{
    const [x,y]=positions[i];
    return `<g class="node ${i===selected?'active':''} ${i===4&&step>0?'warn':''}" transform="translate(${x} ${y})"
        tabindex="0" role="button" aria-label="${name}" aria-pressed="${i===selected}">
      <circle r="${i?27:39}"/><use href="#${icon}" x="-14" y="-14" width="28" height="28"/>
      <text y="${i?52:64}">${name}</text></g>`;
  });
  el('nodes').innerHTML=lines.join('')+points.join('');
  function select(i) {
    el('name').textContent=nodes[i][1];
    el('info').textContent=nodes[i][2];
    document.querySelectorAll('.edge').forEach((line,j)=>line.classList.toggle('lit',i===j+1));
    document.querySelectorAll('.node').forEach((point,j)=>{
      point.classList.toggle('active',i===j);
      point.setAttribute('aria-pressed',i===j);
    });
  }
  document.querySelectorAll('.node').forEach((point,i)=>{
    point.onclick=()=>select(i);
    point.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();select(i)}};
  });
  select(selected);
}
function render() {
  const events=cases[scenario].events;
  const [,node,level,title,evidence,advice]=events[step];
  tabs.forEach((tab,i)=>tab.setAttribute('aria-pressed',i===scenario));
  el('list').replaceChildren(...events.map(([time,,,name],i)=>{
    const button=document.createElement('button');
    button.innerHTML=`<time>${time}</time>${name}`;
    button.setAttribute('aria-current',i===step);
    button.onclick=()=>{step=i;render();el('list').children[i].focus({preventScroll:true})};
    return button;
  }));
  el('counter').textContent=`EVENTO ${step+1} / ${events.length}`;
  for(const [key,value] of Object.entries({level,title,evidence,advice})) el(key).textContent=value;
  el('level').classList.toggle('hot',level.startsWith('DEFCON'));
  el('next').textContent=step===events.length-1?'Próximo cenário →':'Próximo evento →';
  draw(node);
}
tabs.forEach((tab,i)=>tab.onclick=()=>{scenario=i;step=0;render()});
el('next').onclick=()=>{
  if(++step===cases[scenario].events.length){step=0;scenario=(scenario+1)%cases.length}
  render();
};
el('reset').onclick=()=>{step=0;render()};
render();
