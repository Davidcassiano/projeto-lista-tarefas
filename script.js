function addTask() {
    const input = document.getElementById('taskInput');
    const list = document.getElementById('taskList');

    if (input.value.trim() !== "") {
        const li = document.createElement('li');
        li.textContent = input.value;
        
        // Remove ao clicar na tarefa
        li.onclick = function() {
            this.remove();
        };

        list.appendChild(li);
        input.value = ""; // Limpa o campo
    }
}
