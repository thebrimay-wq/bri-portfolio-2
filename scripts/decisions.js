(() => {
  const actions = (box, options, select) => {
    box.replaceChildren();
    for (const [label, value] of options) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = label;
      button.addEventListener('click', () => {select(value); box.firstElementChild.focus({preventScroll:true});});
      box.append(button);
    }
  };
  document.querySelectorAll('.review-demo').forEach(panel => {
    // Fictional copy. Approval and publication are separate actions in the Studio.
    const states = [
      ['Flagged', 'A US retirement plan slipped into a UK article. As the local reviewer, what would you do?', [['Review rewrite',1],['Put on hold',4]]],
      ['Suggested edit','The rewrite uses a local term. Approving the edit sends it to a publisher for a separate decision.', [['Approve edit',2],['Go back',0]]],
      ['Approved','Your edit is saved. Another AI batch is about to run. Will your wording survive?', [['Rerun batch',3],['Start over',0]]],
      ['Edit protected','The batch skipped your approved article. An editor would have to select it explicitly to replace your work.', [['Try again',0]]],
      ['On hold','The article stays out of publication until a specialist can check the guidance.', [['Return to review',0]]]
    ];
    panel.innerHTML = '<div class="demo-top">Global Content Studio · UK<span></span></div><div aria-live="polite" aria-atomic="true"><p class="demo-copy">Ask your employer how to join your <mark></mark>.</p><p class="demo-body"></p></div><div class="demo-actions"></div><div class="demo-tail">Interactive sample · Fictional text<a data-navigate href="/work/global-content-studio/#what-broke">Read the case study ↗</a></div>';
    if (panel.hasAttribute('data-article')) {
      const link = panel.querySelector('a');
      link.href = '#review-console'; link.textContent = 'See the console ↓';
    }
    function show(i) {
      const fixed = i >= 1 && i <= 3;
      const mark = panel.querySelector('mark'), badge = panel.querySelector('.demo-top span');
      mark.textContent = fixed ? 'workplace pension' : '401(k)';
      mark.classList.toggle('fixed', fixed);
      badge.textContent = states[i][0]; badge.classList.toggle('ok',i===2 || i===3);
      panel.querySelector('.demo-body').textContent = states[i][1];
      actions(panel.querySelector('.demo-actions'), states[i][2], show);
    }
    show(0);
  });
  const coach = document.querySelector('[data-coach]');
  if (coach) {
    coach.innerHTML = `<div class="demo-top">Try the handoff<span>Illustrative prototype</span></div>
      <div class="host-picker" role="group" aria-label="Conversation surface"><button>Hub</button><button>Widget</button><button>Teams</button></div>
      <div class="surface"><div class="dialogue">
        <strong class="context"></strong>
        <p class="question">I’m changing jobs. Can I talk through my options with a person?</p>
        <div aria-live="polite"><p class="coach-reply"></p></div>
        <div class="demo-actions"></div>
      </div></div><p class="demo-tail">Sample conversation. The unavailable state is a proposed design. <a href="/work/aimee/components/">Explore the component library ↗</a></p>`;
    const stage = coach.querySelector('.surface');
    const choices = coach.querySelectorAll('.host-picker button');
    function host(i) {
      choices.forEach((b,j) => b.setAttribute('aria-pressed',String(i===j)));
      stage.dataset.host = i;
      coach.querySelector('.context').textContent = ['Financial Finesse Hub  /  My plan','Coaching widget  /  Client site','Microsoft Teams  /  Chat'][i];
    }
    choices.forEach((b,i)=>b.addEventListener('click',()=>host(i)));
    const replies = [
      ['Aimee · AI coach','I can invite a coach into this thread. They’ll see our conversation and the plan we’ve started.',[['Invite a coach',1],['If no one is available',2]]],
      ['Jordan Lee · CFP® joined','Hi, I’m Jordan. I can see your question about changing jobs. Which decision is coming up first?', [['Start over',0]]],
      ['Aimee · No coach available','No one has joined. Your conversation is still here. You can try again when you’re ready.',[['Try again',0]]]
    ];
    function handoff(i) {
      const [name,text,buttons] = replies[i], reply=coach.querySelector('.coach-reply');
      reply.dataset.step = i;
      const speaker = document.createElement('strong');
      speaker.textContent = name;
      reply.replaceChildren(speaker,text);
      actions(coach.querySelector('.demo-actions'),buttons,handoff);
    }
    host(0); handoff(0);
  }
  const approval = document.querySelector('[data-consent]');
  if (approval) {
    approval.innerHTML = `<div class="demo-top">Switch to Harbor Auto?<span>Interactive prototype</span></div>
      <div class="prices"><div>Now<strong>$142<small> / mo</small></strong></div><div>After<strong>$124<small> / mo</small></strong></div><div>Difference<strong>$216<small> / yr</small></strong></div></div>
      <p class="demo-body" aria-live="polite"></p><div class="demo-actions"></div>
      <p class="demo-tail">Illustrative follow-up states. No provider is connected and no policy changes here.</p>`;
    const results = [
      ['The offer is ready. The switch needs your approval.',[['Switch',1],['Not now',2],['Provider offline',3]]],
      ['Approved in this example. I’d show confirmation from the provider before marking the switch complete.',[['Reset example',0]]],
      ['Paused. Your existing policy stays in place. You can revisit the offer and check the price again.',[['Review offer',0]]],
      ['Connection failed. No request was sent. Check the provider’s site or reconnect and review the quote again.',[['Back to offer',0]]]
    ];
    function decide(i) {
      approval.querySelector('.demo-body').textContent = results[i][0];
      actions(approval.querySelector('.demo-actions'),results[i][1],decide);
    }
    decide(0);
  }
  const pictures = document.querySelectorAll('.gallery .frame img, .gallery .phone img');
  if (pictures.length && window.HTMLDialogElement) {
    const viewer = document.createElement('dialog');
    viewer.className = 'case-detail';
    viewer.setAttribute('aria-label','Full screenshot');
    viewer.innerHTML = '<form method="dialog"><button>Close ×</button></form><img alt="">';
    document.body.append(viewer);
    viewer.onclick = e => { if (e.target === viewer) viewer.close(); };
    pictures.forEach(picture => {
      if (picture.closest('a,button')) return;
      const button = document.createElement('button');
      button.className = 'expand-image'; button.type = 'button';
      button.setAttribute('aria-label','Enlarge screenshot. '+picture.alt);
      button.setAttribute('aria-haspopup','dialog');
      picture.replaceWith(button); button.append(picture);
      button.onclick = () => {
        const large = viewer.querySelector('img');
        large.src = picture.src; large.alt = picture.alt;
        viewer.showModal(); viewer.scrollTo(0,0);
      };
    });
  }
})();
