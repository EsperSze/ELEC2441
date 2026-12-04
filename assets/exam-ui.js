(() => {
  const papers = window.elecExamPapers.flatMap(original => {
    const practiceYear = original.year + 'b';
    const practice = {
      year: practiceYear,
      label: practiceYear + ' · Practice paper',
      section: practiceYear + ' · Matches ' + original.year + ' ' + original.section + ' in order',
      marks: original.marks,
      items: original.items.map(({n, slide}) => ({
        n, slide, ...window.elecExamVariants[original.year + '-' + n]
      }))
    };
    return [original, practice];
  });
  const exams = papers.map(paper => ({
    ...paper, id: paper.year, label: paper.label || paper.year + ' · Past paper'
  }));
  setupQuiz(document.getElementById('mcq'), exams, 1);

  const lectures = window.elecLectureQuestions.map(({number, title, items}) => ({
    id: 'lt' + number,
    label: 'LT' + number + ' · ' + title,
    section: 'LT' + number,
    marks: 1,
    items: items.map(({page, ...item}, index) => ({
      ...item, n: index + 1, slide: [number, page]
    }))
  }));
  setupQuiz(document.getElementById('lecture-mcq'), lectures, 0);
  window.elecQuizCollections = {mcq: exams, 'lecture-mcq': lectures};

  function setupQuiz(panel, papers, wrongPenalty) {
    const selector = panel.querySelector('select');
    const form = panel.querySelector('form');
    const list = panel.querySelector('.quiz-questions');
    const progress = panel.querySelector('.quiz-progress');
    const result = panel.querySelector('.quiz-result');
    const submit = panel.querySelector('[type="submit"]');
    const retry = panel.querySelector('.quiz-retry');
    const attempts = new Map();
    let paper, attempt;

    function element(tag, text, className) {
      const node = document.createElement(tag);
      node.textContent = text;
      if (className) node.className = className;
      return node;
    }

    function updateProgress() {
      const count = attempt.answers.filter(value => value !== null).length;
      progress.textContent = count + ' of ' + paper.items.length + ' answered';
    }

    function question(item, i) {
      const card = element('fieldset', '', 'quiz-card');
      card.id = panel.id + '-' + paper.id + '-q' + item.n;
      card.tabIndex = -1;
      card.append(element('legend', 'Question ' + item.n));
      card.append(element('p', item.prompt, 'quiz-prompt'));
      if (item.code) card.append(element('pre', item.code));
      if (item.figure) {
        const img = document.createElement('img');
        img.src = 'assets/quiz-figures/' + item.figure;
        img.alt = item.alt || 'Diagram for question ' + item.n;
        card.append(img);
      }
      const selected = attempt.answers[i];
      const graded = attempt.graded;
      const key = acceptedAnswers(item);
      item.options.forEach((text, j) => {
        const label = element('label', '', 'quiz-choice');
        const radio = document.createElement('input');
        radio.type = 'radio';
        radio.name = panel.id + '-q' + item.n;
        radio.checked = j === selected;
        radio.disabled = graded;
        const letter = String.fromCharCode(65 + j);
        label.append(radio, element('b', letter + '.'), element('span', text));
        if (graded && key.includes(j)) label.classList.add('quiz-correct');
        if (graded && j === selected && key.length && !key.includes(j)) label.classList.add('quiz-wrong');
        radio.addEventListener('change', () => {
          attempt.answers[i] = j;
          clear.hidden = false;
          updateProgress();
        });
        card.append(label);
      });
      const clear = element('button', 'Clear selection', 'quiz-clear');
      clear.type = 'button';
      clear.hidden = graded || selected === null;
      clear.addEventListener('click', () => {
        card.querySelector('input:checked').checked = false;
        attempt.answers[i] = null;
        clear.hidden = true;
        card.querySelector('input').focus();
        updateProgress();
      });
      card.append(clear);
      if (graded) {
        const feedback = element('div', '', 'quiz-feedback');
        const status = selected === null ? 'Unanswered' : key.includes(selected) ? 'Correct' : 'Incorrect';
        const letters = key.map(j => String.fromCharCode(65 + j)).join(' or ');
        feedback.append(element('strong', !key.length ? 'Unscored · see explanation' :
          status + (key.length > 1 ? ' · Accepted answers ' : ' · Answer ') + letters));
        feedback.append(element('p', item.explanation));
        const [lecture, slide] = item.slide;
        const source = element('a', 'Related notes · LT' + lecture + ', p. ' + slide);
        source.href = 'lectures/LTN' + lecture + '.pdf#page=' + slide;
        source.target = '_blank';
        source.rel = 'noopener';
        feedback.append(source);
        card.append(feedback);
      }
      return card;
    }

    function acceptedAnswers(item) {
      return item.accepted || (item.answer === null ? [] : [item.answer]);
    }

    function render() {
      paper = papers[selector.selectedIndex];
      if (!attempts.has(paper.id)) {
        attempts.set(paper.id, {answers: Array(paper.items.length).fill(null), graded: false});
      }
      attempt = attempts.get(paper.id);
      panel.querySelector('.quiz-rules').textContent = paper.section + ' · ' + paper.items.length +
        ' questions · ' + (wrongPenalty ? 'Correct +' + paper.marks + ' · Incorrect −' + wrongPenalty + ' · Blank 0' :
          '1 point per correct answer · No penalty for incorrect or blank answers');
      list.replaceChildren(...paper.items.map(question));
      updateProgress();
      result.hidden = !attempt.graded;
      retry.hidden = !attempt.graded;
      submit.hidden = attempt.graded;
      if (attempt.graded) {
        let right = 0, wrong = 0, blank = 0, excluded = 0;
        paper.items.forEach((item, i) => {
          const key = acceptedAnswers(item);
          if (!key.length) excluded++;
          else if (attempt.answers[i] === null) blank++;
          else if (key.includes(attempt.answers[i])) right++;
          else wrong++;
        });
        const possible = (paper.items.length - excluded) * paper.marks;
        result.replaceChildren(element('h2', (right * paper.marks - wrong * wrongPenalty) + ' / ' + possible + ' marks'),
          element('p', right + ' correct · ' + wrong + ' incorrect · ' + blank + ' blank' +
            (excluded ? ' · ' + excluded + ' unscored (ambiguous or inconsistent question)' : '')));
      }
    }

    for (const p of papers) selector.add(new Option(p.label, p.id));
    selector.addEventListener('change', render);
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (attempt.graded) return;
      attempt.graded = true;
      render();
      result.focus();
    });
    retry.addEventListener('click', () => {
      attempts.delete(paper.id);
      render();
      list.querySelector('input').focus();
    });
    render();
  }
})();
