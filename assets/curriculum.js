// The overview has normal links when JavaScript is unavailable. Enhance them in place.
const curriculumMap = (() => {
  const {courses, lessons, tasks, resources, paths} = schoolCurriculum;
  const map = document.getElementById('curriculum');
  const get = selector => map.querySelector(selector);
  const panel = get('#cm-panel');
  const title = get('#cm-panel-title');
  const course = get('#cm-course');
  const lesson = get('#cm-lesson');
  const directory = get('#cm-directory');
  const query = directory.querySelector('input');
  const actions = Array.from(map.querySelectorAll('[data-map]'));
  const taskNames = ['Separate causes from symptoms', 'Explain profit and cash',
    'Find the limit on bookings', 'Compare the proposals', 'Test what is uncertain',
    'Recommend a plan for Odalys'];
  const groups = {guides:'Guides', projects:'Projects', labs:'Labs', cases:'Cases',
    scenarios:'Short scenarios', transfer:'Transfer scenarios', exercises:'Debate exercises'};
  const views = {all:'Explore the lessons', foundation:'Foundation lessons',
    intermediate:'Intermediate lessons', practice:'Practice by lesson',
    capstone:'The foundation capstone', paths:'Practical paths',
    guides:'Step-by-step guides', tools:'Library resources'};
  const starts = courses.map((_, i) => courses.slice(0, i).reduce((n,c) => n+c.count,0));
  const entries = ['cm-study','cm-capstone','cm-paths','cm-directory'].map(id => get('#'+id));
  let index = 0;
  let mode = '';
  let opener;
  let directoryRows = [];

  function create(tag, text, className) {
    const element = document.createElement(tag);
    if (text) element.textContent = text;
    if (className) element.className = className;
    return element;
  }
  function link(path, text, className) {
    const a = create('a', text, className);
    a.href = path;
    return a;
  }
  function action(text, fn) {
    const b = create('button', text, 'cursor-interaction');
    b.type = 'button';
    b.addEventListener('click', fn);
    return b;
  }
  function disclosure(label) {
    const box = create('details');
    box.append(create('summary',label,'cursor-interaction'));
    return box;
  }
  function listResources(ids, ordered = false) {
    const list = create(ordered ? 'ol' : 'ul');
    ids.forEach(id => {
      const item = create('li');
      item.append(link(...resources[id]));
      list.append(item);
    });
    return list;
  }
  function focusPanel() {
    title.focus({preventScroll:true});
    panel.scrollIntoView({block:'start'});
  }
  function selectLesson(next) {
    index = next;
    const row = lessons[index];
    const c = starts.filter(start => start <= index).length-1;
    if (mode === 'foundation' || mode === 'intermediate') {
      title.textContent = c === 0 ? views.foundation : views.intermediate;
    }
    const offset = starts[c];
    course.value = String(c);
    const items = lessons.slice(offset, offset + courses[c].count);
    lesson.replaceChildren(...items.map((r,i) => new Option((i+1)+'. '+r.title,offset+i)));
    lesson.value = String(index);
    get('#cm-place').textContent = (index+1)+' of '+lessons.length;
    get('[data-step="-1"]').disabled = index === 0;
    get('[data-step="1"]').disabled = index === lessons.length-1;
    const tag = (c ? 'Intermediate draft' : 'Foundation')+' · '+row.code;
    const numbers = row.words.toLocaleString('en-US')+' words · '+row.practice+' practice items';
    const read = link(row.path,'Read lesson →','cm-primary');
    const practice = link(row.path+'#practice','Try the questions →');
    const links = create('div', '', 'cm-links');
    links.append(...(mode === 'practice' ? [practice,read] : [read,practice]));
    if (mode === 'practice') {
      read.className = '';
      practice.className = 'cm-primary';
    }
    get('#cm-description').replaceChildren(create('small',tag), create('h4',row.title),
      create('strong',numbers), create('p',row.summary),links);
    const related = get('#cm-related');
    related.replaceChildren(create('h4','Use this lesson'));
    if (c === 0) {
      const cap = disclosure('In the foundation capstone');
      cap.open = true;
      tasks.forEach((refs, i) => {
        if (refs.includes(index)) cap.append(action((i+1)+'. '+taskNames[i]+' →', () => {
          show('capstone',i);
        }));
      });
      related.append(cap);
    }
    for (const [group,label] of Object.entries(groups)) {
      const matches = row.related.filter(id => resources[id][0].startsWith('academy/'+group+'/'));
      if (!matches.length) continue;
      const box = disclosure(label+' ('+matches.length+')');
      box.append(listResources(matches));
      related.append(box);
    }
  }
  function showTasks(selected) {
    const boxes = tasks.map((refs,i) => {
      const task = disclosure((i+1)+'. '+taskNames[i]);
      task.open = selected === i;
      task.append(link('academy/capstone/index.html#task-'+(i+1),'Open task '+(i+1)+' →','cm-task'));
      task.append(create('p','Related foundation lessons','cm-note'));
      refs.forEach(n => task.append(action(lessons[n].code+' · '+lessons[n].title, () => show('all',n))));
      return task;
    });
    get('#cm-tasks').replaceChildren(...boxes);
  }
  function showPaths() {
    get('#cm-goals').replaceChildren(...paths.map(p => {
      const box = disclosure(p.title+' ('+p.guides.length+' guides)');
      box.append(listResources(p.guides,true),link(p.path,'Open this path →','cm-task'));
      return box;
    }));
  }
  function filterDirectory() {
    const words = query.value.toLowerCase().split(/\s+/).filter(Boolean);
    const hits = directoryRows.filter(row => words.every(w => row.slice(2).join(' ').toLowerCase().includes(w)));
    directory.querySelector('p').textContent = hits.length
      ? hits.length+' of '+directoryRows.length+' results' : 'No matches. Try a shorter term or clear the search.';
    directory.querySelector('.cm-directory-list').replaceChildren(...hits.map(row => link(row[4],row[2])));
  }
  function show(name, selected, scroll = true) {
    if (!Object.prototype.hasOwnProperty.call(views,name)) return;
    mode = name;
    title.textContent = views[mode];
    let active = get('#cm-study');
    if (mode === 'capstone') {
      active = get('#cm-capstone');
      showTasks(selected);
    } else if (mode === 'paths') {
      active = get('#cm-paths');
      showPaths();
    } else if (mode === 'guides' || mode === 'tools') {
      active = directory;
      query.value = '';
      const type = mode === 'guides' ? 'Guide' : 'Resource';
      directoryRows = impactCatalog.filter(row => row[0] === 0 && row[1] === type);
      filterDirectory();
    } else {
      if (mode === 'foundation') selected = 0;
      if (mode === 'intermediate') selected = starts[1];
      selectLesson(Number.isInteger(selected) && lessons[selected] ? selected : index);
    }
    entries.forEach(section => section.hidden = section !== active);
    actions.forEach(a => a.setAttribute('aria-expanded', String(a.dataset.map === mode)));
    panel.hidden = false;
    if (scroll) focusPanel();
  }
  function overview() {
    panel.hidden = true;
    mode = '';
    actions.forEach(a => a.setAttribute('aria-expanded','false'));
    (opener || actions[0]).focus({preventScroll:true});
    map.scrollIntoView({block:'start'});
  }
  actions.forEach(a => {
    a.setAttribute('aria-controls',panel.id);
    a.setAttribute('aria-expanded','false');
    a.addEventListener('click',e => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
      e.preventDefault();
      opener = a;
      show(a.dataset.map);
    });
  });
  get('.cm-close').onclick = overview;
  map.addEventListener('keydown',e => {
    if (e.key === 'Escape' && !panel.hidden && !e.target.matches('input,select')) {
      e.stopPropagation();
      overview();
    }
  });
  const total = lessons.reduce((sum,row) => sum+row.words,0);
  get('#cm-total').textContent = total.toLocaleString('en-US')+' words across '+lessons.length+
    ' lessons. Counts exclude practice questions and sources.';
  courses.forEach((item,i) => course.add(new Option(item.title+' ('+item.count+')',i)));
  course.onchange = () => selectLesson(starts[Number(course.value)]);
  lesson.onchange = () => selectLesson(Number(lesson.value));
  panel.querySelectorAll('[data-step]').forEach(b => {
    b.onclick = () => selectLesson(index+Number(b.dataset.step));
  });
  query.oninput = filterDirectory;
  return {show,overview};
})();
