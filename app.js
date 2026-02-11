// =============================================
// Anna University R-2021 CGPA Calculator
// Main Application Logic
// =============================================

(function () {
    'use strict';

    // ---- State ----
    const state = {
        department: 'CSE',
        currentSemester: 1,
        semesterData: {}, // { semNum: { subjects: [{code, name, credits, grade}], gpa, creditsEarned, creditsLost } }
        customSubjectCounter: 0
    };

    // ---- DOM References ----
    let el = {};

    // ---- Initialization ----
    function init() {
        el = {
            departmentSelect: document.getElementById('departmentSelect'),
            semesterSelect: document.getElementById('semesterSelect'),
            semesterTabs: document.getElementById('semesterTabs'),
            semesterTitle: document.getElementById('semesterTitle'),
            totalCredits: document.getElementById('totalCredits'),
            subjectCount: document.getElementById('subjectCount'),
            subjectsBody: document.getElementById('subjectsBody'),
            customControls: document.getElementById('customControls'),
            addSubjectBtn: document.getElementById('addSubjectBtn'),
            thAction: document.getElementById('thAction'),
            gpaValue: document.getElementById('gpaValue'),
            creditsEarned: document.getElementById('creditsEarned'),
            creditsLost: document.getElementById('creditsLost'),
            semesterGpaList: document.getElementById('semesterGpaList'),
            cgpaValue: document.getElementById('cgpaValue'),
            cgpaProgress: document.getElementById('cgpaProgress'),
            percentageValue: document.getElementById('percentageValue'),
            totalCreditsEarned: document.getElementById('totalCreditsEarned'),
            totalCreditsLost: document.getElementById('totalCreditsLost'),
            classificationValue: document.getElementById('classificationValue')
        };
        populateDepartments();
        buildSemesterTabs();
        loadFromStorage();
        bindEvents();
        renderCurrentSemester();
        updateCGPA();
        addSVGGradient();
    }

    // Add SVG gradient for the circle
    function addSVGGradient() {
        const svg = el.cgpaProgress.closest('svg');
        const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
        const gradient = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient');
        gradient.setAttribute('id', 'circleGradient');
        gradient.setAttribute('x1', '0%');
        gradient.setAttribute('y1', '0%');
        gradient.setAttribute('x2', '100%');
        gradient.setAttribute('y2', '100%');

        const stop1 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
        stop1.setAttribute('offset', '0%');
        stop1.setAttribute('stop-color', '#6366f1');

        const stop2 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
        stop2.setAttribute('offset', '100%');
        stop2.setAttribute('stop-color', '#8b5cf6');

        gradient.appendChild(stop1);
        gradient.appendChild(stop2);
        defs.appendChild(gradient);
        svg.insertBefore(defs, svg.firstChild);
    }

    // ---- Populate Departments ----
    function populateDepartments() {
        DEPARTMENTS.forEach(dept => {
            const option = document.createElement('option');
            option.value = dept.code;
            option.textContent = `${dept.code} — ${dept.name}`;
            el.departmentSelect.appendChild(option);
        });
    }

    // ---- Build Semester Tabs ----
    function buildSemesterTabs() {
        el.semesterTabs.innerHTML = '';
        for (let i = 1; i <= 8; i++) {
            const tab = document.createElement('button');
            tab.className = 'sem-tab' + (i === state.currentSemester ? ' active' : '');
            tab.dataset.sem = i;
            tab.innerHTML = `Sem ${i}<span class="tab-gpa"></span>`;
            tab.addEventListener('click', () => switchSemester(i));
            el.semesterTabs.appendChild(tab);
        }
    }

    // ---- Bind Events ----
    function bindEvents() {
        el.departmentSelect.addEventListener('change', onDepartmentChange);
        el.semesterSelect.addEventListener('change', onSemesterSelectChange);
        el.addSubjectBtn.addEventListener('click', addCustomSubject);
    }

    // ---- Department Change ----
    function onDepartmentChange() {
        state.department = el.departmentSelect.value;
        // Reset all data on department change
        state.semesterData = {};
        saveToStorage();
        renderCurrentSemester();
        updateCGPA();
    }

    // ---- Semester Change (dropdown) ----
    function onSemesterSelectChange() {
        const sem = parseInt(el.semesterSelect.value);
        switchSemester(sem);
    }

    // ---- Switch Semester ----
    function switchSemester(sem) {
        state.currentSemester = sem;
        el.semesterSelect.value = sem;

        // Update tab active state
        el.semesterTabs.querySelectorAll('.sem-tab').forEach(tab => {
            tab.classList.toggle('active', parseInt(tab.dataset.sem) === sem);
        });

        renderCurrentSemester();
    }

    // ---- Get Subjects for Current Semester ----
    function getSubjectsForSemester(sem) {
        const deptData = SYLLABUS_DATA[state.department];
        if (deptData && deptData[sem]) {
            return deptData[sem].subjects.map(s => ({
                code: s.code,
                name: s.name,
                credits: s.credits,
                category: s.category,
                isElective: s.isElective || false,
                grade: ''
            }));
        }
        // Custom / other department / no data — return empty
        return [];
    }

    // ---- Render Current Semester ----
    function renderCurrentSemester() {
        const sem = state.currentSemester;
        // Enable custom mode if department is CUSTOM *OR* if no syllabus data exists for this sem
        const hasSyllabus = SYLLABUS_DATA[state.department] && SYLLABUS_DATA[state.department][sem];
        const isCustom = state.department === 'CUSTOM' || !hasSyllabus;

        // Title
        el.semesterTitle.textContent = `Semester ${toRoman(sem)}`;

        // Always show the add-subject and remove controls
        el.customControls.style.display = 'block';
        el.thAction.style.display = 'table-cell';

        // Get or initialize semester data
        if (!state.semesterData[sem]) {
            const subjects = getSubjectsForSemester(sem);
            state.semesterData[sem] = {
                subjects: subjects,
                gpa: 0,
                creditsEarned: 0,
                creditsLost: 0
            };
        }

        const semData = state.semesterData[sem];
        renderSubjectsTable(semData.subjects, isCustom);
        updateSemesterMeta(semData.subjects);
        calculateSemesterGPA(sem);
    }

    // ---- Render Subjects Table ----
    function renderSubjectsTable(subjects, isCustom) {
        el.subjectsBody.innerHTML = '';

        if (subjects.length === 0 && !isCustom) {
            const tr = document.createElement('tr');
            tr.innerHTML = `<td colspan="7" style="text-align:center; padding:30px; color: var(--text-muted);">
        No subjects data available. Click "+ Add Subject" to add manually.
      </td>`;
            el.subjectsBody.appendChild(tr);
            return;
        }

        if (subjects.length === 0 && isCustom) {
            const tr = document.createElement('tr');
            tr.innerHTML = `<td colspan="7" style="text-align:center; padding:30px; color: var(--text-muted);">
        No subjects added yet. Click "+ Add Subject" to begin.
      </td>`;
            el.subjectsBody.appendChild(tr);
            return;
        }

        subjects.forEach((subject, index) => {
            const tr = document.createElement('tr');
            tr.style.opacity = '0';

            // Category badge
            const catClass = subject.category ? `cat-${subject.category}` : '';
            const catBadge = subject.category
                ? `<span class="subject-category ${catClass}">${subject.category}</span>`
                : '';

            // Grade points display
            const gradeInfo = getGradeInfo(subject.grade);

            if (isCustom) {
                tr.innerHTML = `
          <td class="td-sno">${index + 1}</td>
          <td class="td-code">
            <input type="text" class="custom-input" value="${escapeHtml(subject.code)}" 
              placeholder="Code" data-index="${index}" data-field="code">
          </td>
          <td class="td-name">
            <input type="text" class="custom-input" value="${escapeHtml(subject.name)}" 
              placeholder="Subject Name" data-index="${index}" data-field="name" style="width:100%">
          </td>
          <td class="td-credits">
            <input type="number" class="custom-input input-credits" value="${subject.credits}" 
              min="1" max="15" data-index="${index}" data-field="credits">
          </td>
          <td class="td-grade">
            <select data-index="${index}" class="grade-select">
              ${buildGradeOptions(subject.grade)}
            </select>
          </td>
          <td class="td-points ${gradeInfo.cssClass}">${gradeInfo.display}</td>
          <td class="td-action">
            <button class="btn btn-remove" data-index="${index}">✕</button>
          </td>
        `;
            } else if (subject.isManual) {
                // Manually added subject in a pre-loaded department — render as editable
                tr.innerHTML = `
          <td class="td-sno">${index + 1}</td>
          <td class="td-code">
            <input type="text" class="custom-input" value="${escapeHtml(subject.code)}" 
              placeholder="Code" data-index="${index}" data-field="code">
          </td>
          <td class="td-name">
            <input type="text" class="custom-input" value="${escapeHtml(subject.name)}" 
              placeholder="Subject Name" data-index="${index}" data-field="name" style="width:100%">
          </td>
          <td class="td-credits">
            <input type="number" class="custom-input input-credits" value="${subject.credits}" 
              min="1" max="15" data-index="${index}" data-field="credits">
          </td>
          <td class="td-grade">
            <select data-index="${index}" class="grade-select">
              ${buildGradeOptions(subject.grade)}
            </select>
          </td>
          <td class="td-points ${gradeInfo.cssClass}">${gradeInfo.display}</td>
          <td class="td-action">
            <button class="btn btn-remove" data-index="${index}">✕</button>
          </td>
        `;
            } else {
                // Pre-loaded subject — render as read-only (except grade/elective name)
                let nameHtml;
                if (subject.isElective) {
                    nameHtml = `<input type="text" class="elective-input" value="${escapeHtml(subject.name)}" 
            placeholder="Enter elective name" data-index="${index}" data-field="name">
            ${catBadge}`;
                } else {
                    nameHtml = `${escapeHtml(subject.name)} ${catBadge}`;
                }

                tr.innerHTML = `
          <td class="td-sno">${index + 1}</td>
          <td class="td-code">${escapeHtml(subject.code)}</td>
          <td class="td-name">${nameHtml}</td>
          <td class="td-credits">${subject.credits}</td>
          <td class="td-grade">
            <select data-index="${index}" class="grade-select">
              ${buildGradeOptions(subject.grade)}
            </select>
          </td>
          <td class="td-points ${gradeInfo.cssClass}">${gradeInfo.display}</td>
          <td class="td-action">
            <button class="btn btn-remove" data-index="${index}">✕</button>
          </td>
        `;
            }

            el.subjectsBody.appendChild(tr);
        });

        // Bind grade change events
        el.subjectsBody.querySelectorAll('.grade-select').forEach(select => {
            select.addEventListener('change', onGradeChange);
        });

        // Bind custom input events for manual/custom subjects
        el.subjectsBody.querySelectorAll('.custom-input').forEach(input => {
            input.addEventListener('input', onCustomInputChange);
        });

        // Always bind remove buttons
        el.subjectsBody.querySelectorAll('.btn-remove').forEach(btn => {
            btn.addEventListener('click', onRemoveSubject);
        });

        // Bind elective name edit events
        el.subjectsBody.querySelectorAll('.elective-input').forEach(input => {
            input.addEventListener('input', onElectiveNameChange);
        });
    }

    // ---- Build Grade Options ----
    function buildGradeOptions(selectedGrade) {
        return GRADE_OPTIONS.map(opt => {
            const selected = opt.value === selectedGrade ? 'selected' : '';
            return `<option value="${opt.value}" ${selected}>${opt.label}</option>`;
        }).join('');
    }

    // ---- Grade Info ----
    function getGradeInfo(grade) {
        if (!grade || grade === '') {
            return { display: '—', cssClass: 'grade-none', points: null };
        }
        const points = GRADE_POINTS[grade];
        if (points === undefined) {
            return { display: '—', cssClass: 'grade-none', points: null };
        }
        if (points < 0) {
            return { display: '—', cssClass: 'grade-U', points: -1 };
        }
        const cssClass = grade === 'A+' ? 'grade-Aplus' : `grade-${grade}`;
        return { display: points.toString(), cssClass, points };
    }

    // ---- Grade Change Handler ----
    function onGradeChange(e) {
        const index = parseInt(e.target.dataset.index);
        const grade = e.target.value;
        const sem = state.currentSemester;

        state.semesterData[sem].subjects[index].grade = grade;

        // Update points cell
        const row = e.target.closest('tr');
        const pointsCell = row.querySelector('.td-points');
        const gradeInfo = getGradeInfo(grade);
        pointsCell.textContent = gradeInfo.display;
        pointsCell.className = 'td-points ' + gradeInfo.cssClass;

        calculateSemesterGPA(sem);
        updateCGPA();
        saveToStorage();
    }

    // ---- Elective Name Change ----
    function onElectiveNameChange(e) {
        const index = parseInt(e.target.dataset.index);
        const sem = state.currentSemester;
        state.semesterData[sem].subjects[index].name = e.target.value;
        saveToStorage();
    }

    // ---- Custom Input Change ----
    function onCustomInputChange(e) {
        const index = parseInt(e.target.dataset.index);
        const field = e.target.dataset.field;
        const sem = state.currentSemester;

        if (field === 'credits') {
            state.semesterData[sem].subjects[index].credits = parseInt(e.target.value) || 0;
            calculateSemesterGPA(sem);
            updateCGPA();
        } else {
            state.semesterData[sem].subjects[index][field] = e.target.value;
        }
        updateSemesterMeta(state.semesterData[sem].subjects);
        saveToStorage();
    }

    // ---- Add Custom Subject ----
    function addCustomSubject() {
        const sem = state.currentSemester;
        state.customSubjectCounter++;
        state.semesterData[sem].subjects.push({
            code: '',
            name: '',
            credits: 3,
            category: '',
            isElective: false,
            isManual: true,
            grade: ''
        });
        renderCurrentSemester();
        saveToStorage();
    }

    // ---- Remove Subject ----
    function onRemoveSubject(e) {
        const index = parseInt(e.target.dataset.index);
        const sem = state.currentSemester;
        state.semesterData[sem].subjects.splice(index, 1);
        renderCurrentSemester();
        calculateSemesterGPA(sem);
        updateCGPA();
        saveToStorage();
    }

    // ---- Update Semester Meta ----
    function updateSemesterMeta(subjects) {
        const totalCreds = subjects.reduce((sum, s) => sum + (s.credits || 0), 0);
        el.totalCredits.textContent = `Total Credits: ${totalCreds}`;
        el.subjectCount.textContent = `Subjects: ${subjects.length}`;
    }

    // ---- Calculate Semester GPA ----
    function calculateSemesterGPA(sem) {
        const semData = state.semesterData[sem];
        if (!semData || semData.subjects.length === 0) {
            semData.gpa = 0;
            semData.creditsEarned = 0;
            semData.creditsLost = 0;
            updateGPADisplay(0, 0, 0);
            return;
        }

        let totalCredits = 0;
        let totalPoints = 0;
        let creditsEarned = 0;
        let creditsLost = 0;
        let hasAnyGrade = false;

        semData.subjects.forEach(subject => {
            if (!subject.grade || subject.grade === '') return;
            hasAnyGrade = true;

            const points = GRADE_POINTS[subject.grade];
            const credits = subject.credits || 0;

            if (points > 0) {
                // Passed — count in GPA
                totalCredits += credits;
                totalPoints += credits * points;
                creditsEarned += credits;
            } else if (points === 0) {
                // U grade — excluded from GPA but counted as lost
                creditsLost += credits;
            } else {
                // SA / WD — excluded from everything
                creditsLost += credits;
            }
        });

        let gpa = 0;
        if (totalCredits > 0) {
            gpa = totalPoints / totalCredits;
            gpa = Math.round(gpa * 100) / 100;
        }

        semData.gpa = gpa;
        semData.creditsEarned = creditsEarned;
        semData.creditsLost = creditsLost;

        if (sem === state.currentSemester) {
            updateGPADisplay(hasAnyGrade ? gpa : null, creditsEarned, creditsLost);
        }
    }

    // ---- Update GPA Display ----
    function updateGPADisplay(gpa, creditsEarned, creditsLost) {
        el.gpaValue.textContent = gpa !== null ? gpa.toFixed(2) : '—';
        el.creditsEarned.textContent = creditsEarned || '—';
        el.creditsLost.textContent = creditsLost || '0';
    }

    // ---- Calculate CGPA ----
    function updateCGPA() {
        let totalCredits = 0;
        let totalPoints = 0;
        let totalCreditsEarned = 0;
        let totalCreditsLost = 0;

        // Update semester GPA list
        el.semesterGpaList.innerHTML = '';

        for (let i = 1; i <= 8; i++) {
            const semData = state.semesterData[i];
            const item = document.createElement('div');
            item.className = 'sem-gpa-item' + (i === state.currentSemester ? ' active' : '');
            item.addEventListener('click', () => switchSemester(i));

            if (semData && semData.creditsEarned > 0) {
                totalCreditsEarned += semData.creditsEarned;
                totalCreditsLost += semData.creditsLost;

                // Recalculate from subjects for accuracy
                semData.subjects.forEach(subject => {
                    if (!subject.grade || subject.grade === '') return;
                    const points = GRADE_POINTS[subject.grade];
                    const credits = subject.credits || 0;
                    if (points > 0) {
                        totalCredits += credits;
                        totalPoints += credits * points;
                    }
                });

                item.innerHTML = `
          <span class="sem-label">Semester ${toRoman(i)}</span>
          <span>
            <span class="sem-gpa-val">${semData.gpa.toFixed(2)}</span>
            <span class="sem-credits-info">(${semData.creditsEarned} cr)</span>
          </span>
        `;

                // Update tab
                const tab = el.semesterTabs.querySelector(`[data-sem="${i}"]`);
                if (tab) {
                    tab.classList.add('has-data');
                    tab.querySelector('.tab-gpa').textContent = semData.gpa.toFixed(2);
                }
            } else {
                item.innerHTML = `
          <span class="sem-label">Semester ${toRoman(i)}</span>
          <span class="sem-gpa-val no-data">—</span>
        `;

                const tab = el.semesterTabs.querySelector(`[data-sem="${i}"]`);
                if (tab) {
                    tab.classList.remove('has-data');
                    tab.querySelector('.tab-gpa').textContent = '';
                }

                if (semData) {
                    totalCreditsLost += semData.creditsLost;
                }
            }

            el.semesterGpaList.appendChild(item);
        }

        // Calculate CGPA
        let cgpa = 0;
        if (totalCredits > 0) {
            cgpa = totalPoints / totalCredits;
            cgpa = Math.round(cgpa * 100) / 100;
        }

        // Update CGPA display
        el.cgpaValue.textContent = cgpa.toFixed(2);
        el.percentageValue.textContent = (cgpa * 10).toFixed(2) + '%';
        el.totalCreditsEarned.textContent = totalCreditsEarned;
        el.totalCreditsLost.textContent = totalCreditsLost;

        // Update circle progress (max 10 GPA = 440 dashoffset)
        const circumference = 2 * Math.PI * 70; // ~440
        const dashoffset = circumference - (cgpa / 10) * circumference;
        el.cgpaProgress.style.strokeDashoffset = dashoffset;

        // Classification
        const classification = getClassification(cgpa);
        el.classificationValue.textContent = classification.text;
        el.classificationValue.className = 'detail-value classification ' + classification.cssClass;
    }

    // ---- Get Classification ----
    function getClassification(cgpa) {
        if (cgpa === 0) {
            return { text: '—', cssClass: '' };
        }
        if (cgpa >= 8.50) {
            return { text: 'First Class with Distinction', cssClass: 'dist' };
        }
        if (cgpa >= 6.50) {
            return { text: 'First Class', cssClass: 'first' };
        }
        return { text: 'Second Class', cssClass: 'second' };
    }

    // ---- Storage ----
    function saveToStorage() {
        try {
            const data = {
                department: state.department,
                currentSemester: state.currentSemester,
                semesterData: state.semesterData
            };
            localStorage.setItem('cgpa_r2021_data', JSON.stringify(data));
        } catch (e) {
            // Storage full or not available
        }
    }

    function loadFromStorage() {
        try {
            const saved = localStorage.getItem('cgpa_r2021_data');
            if (saved) {
                const data = JSON.parse(saved);
                state.department = data.department || 'CSE';
                state.currentSemester = data.currentSemester || 1;
                state.semesterData = data.semesterData || {};

                el.departmentSelect.value = state.department;
                el.semesterSelect.value = state.currentSemester;

                // Update tabs
                el.semesterTabs.querySelectorAll('.sem-tab').forEach(tab => {
                    tab.classList.toggle('active', parseInt(tab.dataset.sem) === state.currentSemester);
                });
            }
        } catch (e) {
            // Invalid data, start fresh
        }
    }

    // ---- Utilities ----
    function toRoman(num) {
        const romans = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];
        return romans[num - 1] || num.toString();
    }

    function escapeHtml(str) {
        if (!str) return '';
        return str.replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    }

    // ---- Start ----
    document.addEventListener('DOMContentLoaded', init);

})();
