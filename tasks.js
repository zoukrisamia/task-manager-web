// Tâches affichées au démarrage
function defaultTasks() {
  return [
    { title: "Préparer le cours DevOps", done: true },
    { title: "Corriger les TP", done: false },
    { title: "Préparer la séance 2", done: false },
    { title: "Apprendre Git et GitHub", done: false }
  ];
}

// Ajoute une tâche. Un titre vide est ignoré.
function addTask(tasks, title) {
  const clean = title.trim();
  if (clean === "") {
    return tasks;
  }
  tasks.push({ title: clean, done: false });
  return tasks;
}

// Inverse le statut de la tâche
function toggleTask(tasks, index) {
  tasks[index].done = !tasks[index].done;
  return tasks;
}

// Supprime la tâche
function removeTask(tasks, index) {
  tasks.splice(index, 1);
  return tasks;
}

// Pour les tests (Node.js)
if (typeof module !== "undefined") {
  module.exports = { defaultTasks, addTask, toggleTask, removeTask };
}