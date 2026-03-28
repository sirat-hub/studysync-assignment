// =============================================
// STEP 1 — ARRAY OF OBJECTS
// =============================================
let students = [
    { id: 1, name: "Ayesha Khan", subject: "Data Structures", credits: 95, role: "Master", sessions: 25, university: "UOL" },
    { id: 2, name: "Ali Hassan", subject: "OOP", credits: 72, role: "Tutor", sessions: 15, university: "FAST" },
    { id: 3, name: "Sara Ahmed", subject: "Web Engineering", credits: 45, role: "Junior", sessions: 8, university: "LUMS" },
    { id: 4, name: "Usman Malik", subject: "Database", credits: 88, role: "Master", sessions: 30, university: "NUST" },
    { id: 5, name: "Zara Iqbal", subject: "Data Structures", credits: 60, role: "Tutor", sessions: 12, university: "UOL" },
    { id: 6, name: "Bilal Sheikh", subject: "OOP", credits: 35, role: "Junior", sessions: 5, university: "FAST" },
]

let nextId = 7

// =============================================
// STEP 1 — IF-ELSE LOGIC (5 conditions)
// =============================================
function runIfElse() {
    const output = document.getElementById('ifElseOutput')
    let results = []

    students.forEach(s => {

        // Condition 1: Check role
        let roleMsg = ''
        if (s.role === 'Master') {
            roleMsg = `${s.name} is a Master — top performer! 🌟`
        } else if (s.role === 'Tutor') {
            roleMsg = `${s.name} is a Tutor — keep going! 🔵`
        } else {
            roleMsg = `${s.name} is a Junior — just started! 🟢`
        }

        // Condition 2: Check credits
        let creditMsg = ''
        if (s.credits >= 90) {
            creditMsg = 'Excellent credits!'
        } else if (s.credits >= 70) {
            creditMsg = 'Good credits!'
        } else if (s.credits >= 50) {
            creditMsg = 'Average credits.'
        } else {
            creditMsg = 'Low credits — needs improvement.'
        }

        // Condition 3: Check sessions
        let sessionMsg = ''
        if (s.sessions >= 20) {
            sessionMsg = 'Very Active'
        } else if (s.sessions >= 10) {
            sessionMsg = 'Active'
        } else {
            sessionMsg = 'Inactive'
        }

        // Condition 4: Check university
        let uniMsg = ''
        if (s.university === 'UOL') {
            uniMsg = '🏫 University of Lahore'
        } else {
            uniMsg = `🏫 ${s.university}`
        }

        // Condition 5: Check eligibility
        let eligible = ''
        if (s.credits >= 50 && s.sessions >= 8) {
            eligible = '✅ Eligible for advanced sessions'
        } else {
            eligible = '❌ Not yet eligible'
        }

        results.push(`
            <div class="bg-blue-50 border border-blue-200 rounded p-3">
                <p class="font-semibold text-blue-700">${roleMsg}</p>
                <p class="text-gray-600 text-xs mt-1">${creditMsg} | ${sessionMsg} | ${uniMsg}</p>
                <p class="text-gray-600 text-xs">${eligible}</p>
            </div>
        `)
    })

    output.innerHTML = results.join('')
}

// =============================================
// STEP 2 — FOR LOOP (Table)
// =============================================
function runForLoop() {
    const subjects = [
        { name: "Data Structures", sessions: 25 },
        { name: "OOP", sessions: 18 },
        { name: "Web Engineering", sessions: 30 },
        { name: "Database", sessions: 22 },
        { name: "Algorithms", sessions: 15 },
    ]

    let rows = ''

    for (let i = 0; i < subjects.length; i++) {
        let status = ''
        if (subjects[i].sessions >= 20) {
            status = '✅ Active'
        } else {
            status = '⚠️ Moderate'
        }

        let bg = ''
        if (i % 2 === 0) {
            bg = 'bg-white'
        } else {
            bg = 'bg-gray-50'
        }

        rows += `
            <tr class="border-b ${bg}">
                <td class="px-4 py-2">${i + 1}</td>
                <td class="px-4 py-2">${subjects[i].name}</td>
                <td class="px-4 py-2">${subjects[i].sessions}</td>
                <td class="px-4 py-2">${status}</td>
            </tr>
        `
    }

    document.getElementById('forLoopBody').innerHTML = rows
}

// =============================================
// STEP 3 — WHILE LOOP
// =============================================
function runWhileLoop() {
    const output = document.getElementById('whileLoopOutput')
    let credits = 10
    let items = []

    while (credits <= 100) {
        let color = ''
        if (credits >= 80) {
            color = 'bg-green-500'
        } else if (credits >= 50) {
            color = 'bg-yellow-500'
        } else {
            color = 'bg-red-400'
        }

        items.push(`<span class="${color} text-white px-3 py-1 rounded-full text-sm">${credits} credits</span>`)
        credits += 10
    }

    output.innerHTML = items.join('')
}

// =============================================
// STEP 4 — LOOPS WITH CONDITIONS
// =============================================
function runLoopWithConditions() {
    const output = document.getElementById('loopConditionOutput')
    let junior = []
    let tutor = []
    let master = []

    for (let i = 0; i < students.length; i++) {
        if (students[i].role === 'Junior') {
            junior.push(students[i].name)
        } else if (students[i].role === 'Tutor') {
            tutor.push(students[i].name)
        } else {
            master.push(students[i].name)
        }
    }

    output.innerHTML = `
        <div class="bg-green-50 border border-green-200 rounded p-4">
            <h3 class="font-bold text-green-700 mb-2">🟢 Junior (${junior.length})</h3>
            ${junior.map(n => `<p class="text-gray-600 text-sm">• ${n}</p>`).join('')}
        </div>
        <div class="bg-blue-50 border border-blue-200 rounded p-4">
            <h3 class="font-bold text-blue-700 mb-2">🔵 Tutor (${tutor.length})</h3>
            ${tutor.map(n => `<p class="text-gray-600 text-sm">• ${n}</p>`).join('')}
        </div>
        <div class="bg-yellow-50 border border-yellow-200 rounded p-4">
            <h3 class="font-bold text-yellow-700 mb-2">🌟 Master (${master.length})</h3>
            ${master.map(n => `<p class="text-gray-600 text-sm">• ${n}</p>`).join('')}
        </div>
    `
}

// =============================================
// RENDER CARDS (Array.map)
// =============================================
function renderCards(data) {
    const grid = document.getElementById('cardsGrid')
    const noResults = document.getElementById('noResults')

    if (data.length === 0) {
        grid.innerHTML = ''
        noResults.classList.remove('hidden')
        return
    }

    noResults.classList.add('hidden')

    grid.innerHTML = data.map(s => {
        let roleBadge = ''
        if (s.role === 'Master') {
            roleBadge = 'bg-yellow-200 text-yellow-800'
        } else if (s.role === 'Tutor') {
            roleBadge = 'bg-blue-200 text-blue-800'
        } else {
            roleBadge = 'bg-gray-200 text-gray-800'
        }

        let creditColor = ''
        if (s.credits >= 80) {
            creditColor = 'text-green-600'
        } else if (s.credits >= 50) {
            creditColor = 'text-yellow-600'
        } else {
            creditColor = 'text-red-600'
        }

        return `
            <div class="bg-white rounded-lg shadow p-6 border border-gray-100 hover:shadow-md transition">
                <div class="flex justify-between items-start mb-3">
                    <div class="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white text-xl font-bold">
                        ${s.name.charAt(0)}
                    </div>
                    <span class="${roleBadge} px-2 py-1 rounded-full text-xs font-medium">${s.role}</span>
                </div>
                <h3 class="font-bold text-gray-800 text-lg">${s.name}</h3>
                <p class="text-gray-500 text-sm">📚 ${s.subject}</p>
                <p class="text-gray-500 text-sm">🏫 ${s.university}</p>
                <p class="text-gray-500 text-sm">📅 Sessions: ${s.sessions}</p>
                <p class="${creditColor} font-semibold mt-2">⭐ Credits: ${s.credits}</p>
                <div class="flex gap-2 mt-4">
                    <button onclick="openEdit(${s.id})"
                        class="bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600 flex-1">
                        ✏️ Edit
                    </button>
                    <button onclick="deleteStudent(${s.id})"
                        class="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600 flex-1">
                        🗑️ Delete
                    </button>
                </div>
            </div>
        `
    }).join('')
}

// =============================================
// ADD STUDENT (Array.push)
// =============================================
function addStudent() {
    const name = document.getElementById('inputName').value.trim()
    const subject = document.getElementById('inputSubject').value.trim()
    const credits = parseInt(document.getElementById('inputCredits').value)
    const role = document.getElementById('inputRole').value
    const sessions = parseInt(document.getElementById('inputSessions').value) || 0
    const university = document.getElementById('inputUniversity').value.trim() || 'UOL'

    document.getElementById('addError').classList.add('hidden')
    document.getElementById('addSuccess').classList.add('hidden')

    if (!name || !subject || !credits) {
        document.getElementById('addError').classList.remove('hidden')
        return
    }

    students.push({ id: nextId++, name, subject, credits, role, sessions, university })

    document.getElementById('inputName').value = ''
    document.getElementById('inputSubject').value = ''
    document.getElementById('inputCredits').value = ''
    document.getElementById('inputSessions').value = ''
    document.getElementById('inputUniversity').value = ''

    document.getElementById('addSuccess').classList.remove('hidden')
    applyFilters()
    runIfElse()
    runLoopWithConditions()
}

// =============================================
// DELETE STUDENT (Array.filter)
// =============================================
function deleteStudent(id) {
    if (confirm('Are you sure you want to delete this student?')) {
        students = students.filter(s => s.id !== id)
        applyFilters()
        runIfElse()
        runLoopWithConditions()
    }
}

// =============================================
// EDIT STUDENT
// =============================================
function openEdit(id) {
    const s = students.find(s => s.id === id)
    document.getElementById('editId').value = s.id
    document.getElementById('editName').value = s.name
    document.getElementById('editSubject').value = s.subject
    document.getElementById('editCredits').value = s.credits
    document.getElementById('editRole').value = s.role
    document.getElementById('editSessions').value = s.sessions
    document.getElementById('editUniversity').value = s.university
    document.getElementById('editModal').classList.remove('hidden')
}

function updateStudent() {
    const id = parseInt(document.getElementById('editId').value)
    students = students.map(s => {
        if (s.id === id) {
            return {
                ...s,
                name: document.getElementById('editName').value,
                subject: document.getElementById('editSubject').value,
                credits: parseInt(document.getElementById('editCredits').value),
                role: document.getElementById('editRole').value,
                sessions: parseInt(document.getElementById('editSessions').value),
                university: document.getElementById('editUniversity').value,
            }
        }
        return s
    })
    closeModal()
    applyFilters()
    runIfElse()
    runLoopWithConditions()
}

function closeModal() {
    document.getElementById('editModal').classList.add('hidden')
}

// =============================================
// SEARCH & FILTERS (5 filters)
// =============================================
function applyFilters() {
    const name = document.getElementById('searchName').value.toLowerCase()
    const role = document.getElementById('filterRole').value
    const subject = document.getElementById('filterSubject').value
    const credits = document.getElementById('filterCredits').value
    const university = document.getElementById('filterUniversity').value

    let filtered = students.filter(s => {
        // Filter 1: Name
        if (name && !s.name.toLowerCase().includes(name)) return false
        // Filter 2: Role
        if (role && s.role !== role) return false
        // Filter 3: Subject
        if (subject && s.subject !== subject) return false
        // Filter 4: Credits range
        if (credits === 'low' && s.credits > 50) return false
        if (credits === 'medium' && (s.credits <= 50 || s.credits > 80)) return false
        if (credits === 'high' && s.credits <= 80) return false
        // Filter 5: University
        if (university && s.university !== university) return false
        return true
    })

    renderCards(filtered)
}

function resetFilters() {
    document.getElementById('searchName').value = ''
    document.getElementById('filterRole').value = ''
    document.getElementById('filterSubject').value = ''
    document.getElementById('filterCredits').value = ''
    document.getElementById('filterUniversity').value = ''
    renderCards(students)
}

// =============================================
// INIT — Run on page load
// =============================================
runIfElse()
runForLoop()
runWhileLoop()
runLoopWithConditions()
renderCards(students)