//რადგან დროები არ მემთხვევა და უნივერსიტეტში ვარ აქაური 
// დროით ლექციებზე არ მინდა რომ ჩამოვრჩ და არც ის მინდა რო იფიქრო 
// რო ვიღაცის დახმარებით ვწერ ამიტომ ავხსნი(ახსნის უნარი არ მაქვს მაგრამ შევეცდები).

//ეს არის ბაზის URL JSONPlaceholder API-სთვის, რომელიც ტოდოსთან მუშაობს.
//ყველა  GET, POST, PUT, DELETE ამას გამოიყენებს.
const API_URL = 'https://jsonplaceholder.typicode.com/todos'

//ვქმნით ასინქრონულ ფუნქციას და შემდეგ  try -ის იყენებს შეცდომების "დასაჭერად".
async function getTodos() { 
    try {
        const response = await fetch(`${API_URL}?_limit=5`)

        // პასუხს JSON-ის ტიპში გარდაქმნის.
        const todos = await response.json()
        console.log('First 5 Todos:')
        todos.forEach(todo => {
            console.log(`ID: ${todo.id}, Title: ${todo.title}`)
        })
    } catch (error) {
        console.error('Error fetching todos:', error.message)
    }
}

async function createTodo() {
    try {
        //ვქმნით JavaScript ობიექტს, რომელიც წარმოადგენს ახალ ტოდოს.
        const newTodo = {
            title: "Learn Fetch",
            completed: false,
            userId: 1
        }
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newTodo)
        })
        const data = await response.json()
        console.log('Created Todo:', data)
    } catch (error) {
        console.error('Error creating todo:', error.message)
    }
}

async function updateTodo() {
    try {
        const updatedData = { completed: true };
        const response = await fetch(`${API_URL}/1`, {
            //ეს PUT ნიშნავს რომ ვაახლებ უკვე არსებული ობიექტს.
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updatedData)
        });
        const data = await response.json()
        console.log('Updated Todo:', data)
    } catch (error) {
        console.error('Error updating todo:', error.message)
    }
}

async function deleteTodo() {
    try {
        const response = await fetch(`${API_URL}/1`, {
            method: 'DELETE'
        })
        console.log('Deleted Todo status:', response.status)
    } catch (error) {
        console.error('Error deleting todo:', error.message)
    }
}

// ეს await უზრუნველყოფს, რომ თითოეული ოპერაცია დასრულდეს, სანამ მეორე დაიწყება.

async function runTodoManager() {
    await getTodos()
    await createTodo()
    await updateTodo()
    await deleteTodo()
}

runTodoManager()


//იმედია გასაგებად დავწერე რატო ვწერე ეგენი(ცოდნა მქონდა ამაში უნიდან)
