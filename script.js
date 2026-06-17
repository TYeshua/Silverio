const vagas = [
  {titulo:'Informática para Inserção no Mercado de Trabalho', turma:'Turma 2 Noite', status:'Inscrições até 25/06/2026', aberto:true, local:'UFPA - Polo Cidade', periodo:'06/07/2026 a 07/08/2026', horario:'18:00 às 22:00', vagas:30},
  {titulo:'Manutenção de Computadores', turma:'Turma 1 Noite', status:'Inscrições encerradas', aberto:false, local:'UFPA - Polo Cidade', periodo:'08/06/2026 a 20/06/2026', horario:'18:00 às 22:00', vagas:30},
  {titulo:'Tecnologias Digitais na Educação', turma:'Turma 1 Tarde', status:'Inscrições abertas', aberto:true, local:'Laboratório de Informática', periodo:'10/07/2026 a 25/07/2026', horario:'14:00 às 18:00', vagas:25}
];

const cursos = [
  ['⚡','Eletricista Residencial','Capacitação para projetar, dimensionar e executar instalações elétricas residenciais com segurança.'],
  ['💻','Informática para Inserção no Mercado de Trabalho','Uso de ferramentas digitais, editores de texto, planilhas, internet e produtividade profissional.'],
  ['🛠️','Manutenção de Computadores','Instalação, configuração, manutenção de computadores, sistemas operacionais e redes básicas.'],
  ['🎥','Produção de Conteúdo Audiovisual','Criação de vídeos, roteiros, captação e edição para redes sociais.'],
  ['🤟','LIBRAS','Comunicação em Língua Brasileira de Sinais para inclusão social e profissional.'],
  ['❄️','Manutenção de Centrais de Ar','Fundamentos de instalação, limpeza e manutenção de centrais de ar condicionado.'],
  ['🌐','Inglês Mediado pelo Computador','Aprendizagem de inglês com apoio de recursos digitais e plataformas online.'],
  ['📚','Tecnologias Digitais na Educação','Uso de ferramentas digitais para práticas educacionais inovadoras.']
];

function renderVagas(){
  const grid = document.getElementById('vagasGrid');
  grid.innerHTML = vagas.map(v => `
    <article class="card">
      <span class="status ${v.aberto ? 'open':'closed'}">${v.status}</span>
      <h3>${v.titulo}</h3>
      <strong>${v.turma}</strong>
      <p class="meta">Local: ${v.local}<br>Período: ${v.periodo}<br>Horário: ${v.horario}<br>Vagas: ${v.vagas}</p>
      <div class="card-actions">
        <button class="btn outline" onclick="alert('Detalhes do curso: ${v.titulo}')">Detalhes</button>
        <button class="btn primary" ${!v.aberto ? 'disabled style="opacity:.55;cursor:not-allowed"':''} onclick="openModal('loginModal')">${v.aberto ? 'Inscrever-se':'Encerrado'}</button>
      </div>
    </article>`).join('');
}

function renderCursos(){
  const grid = document.getElementById('cursosGrid');
  grid.innerHTML = cursos.map(c => `
    <article class="card">
      <div class="course-img">${c[0]}</div>
      <span class="tag">Curso</span>
      <h3>${c[1]}</h3>
      <p class="meta">${c[2]}</p>
    </article>`).join('');
}

function openModal(id){ document.getElementById(id).classList.add('active'); }
function closeModal(id){ document.getElementById(id).classList.remove('active'); }
function switchModal(from,to){ closeModal(from); openModal(to); }
function toggleMenu(){ document.getElementById('menu').classList.toggle('active'); }
window.onclick = e => { if(e.target.classList.contains('modal')) e.target.classList.remove('active'); };
renderVagas(); renderCursos();
