// Action items
let actionItems = [];
let titleField = document.getElementById("action-item");
let dueDateField = document.getElementById("due-date");
let actionItemsList = document.getElementById("action-items-list");
let messageBox = document.getElementById("message-box");

function addActionItem() {
    // create a new action item object and add it to the actionItems array
    let id = actionItems.length;
    let title = titleField.value;
    let dueDate = dueDateField.value;
    let status = "incomplete";
    actionItems.push({id, title, dueDate, status});
    console.log(actionItems);
    clearForm();
    displayActionItems();
    messageBox.innerText = `Successfully added '${title}' to task list.`
}

function clearForm() {
    titleField.value = "";
    dueDateField.value = "";
}

function displayActionItems() {
/*     let sortedItems = actionItems.sort(function(a, b) {
        a.title > b.title;
    }) */
   actionItemsList.innerHTML = "";
    for (item of actionItems) {
        actionItemsList.innerHTML += `<li>${item.dueDate} ${item.title}</li>`;
    }
}

let newitem = document.getElementById("add-task").addEventListener("click",addActionItem);