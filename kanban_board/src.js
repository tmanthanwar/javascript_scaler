
// ========= DOM Elements =============
const addBtn = document.querySelector('.add-btn');
const showAllBtn = document.querySelector('.show-all-btn');
const modal = document.querySelector('.modal');
const modalinput = document.querySelector('.modal-input');
const ticketContainer = document.querySelector('.ticket-container');
const toolbox = document.querySelector('.toolbox');

// ============ STATE =================
let selectedColor = "#ff6b6b"; // Default to pink (first color)
let isModalOpen = false;
let ticketArr = [];
let ticketCounter = ticketArr.length;
let activeColorBox = document.querySelector('.color-pink');
const COLORS = ["#ff6b6b", "#6bcbff", "#6bff9e", "#ffb86b"];

// ============ Helper Functions ================

//Session 2 development
function generateTicketId() {
    ticketCounter++;
    return `ticket-` + ticketCounter;
}

function createTicket(taskText, color) {
    const id = generateTicketId();

    const ticketData = {
        id: id,
        text: taskText,
        color: color,
        isLocked: false 
    }

    ticketArr.push(ticketData);
    renderTicket(ticketData);
    saveToLocalStorage();

    // //create ticket div 
    // const ticket = document.createElement('div');
    // ticket.classList.add('ticket');
    // ticket.setAttribute('data-id', id);

    // // create ticket-color-band div
    // const colorBand = document.createElement('div');
    // colorBand.classList.add('ticket-color-band');
    // colorBand.style.backgroundColor = color;

    // //create ticket-text div
    // const text = document.createElement('div');
    // text.classList.add('ticket-text');
    // text.textContent = taskText;
    // text.setAttribute('contenteditable','true');

    // //create ticekt-lock div
    // const lock = document.createElement('div');
    // lock.classList.add('ticket-lock');
    // lock.innerHTML = '<i class="fa-solid fa-lock-open"></i>';

    // // New - Ticket Remove button
    // const removeBtn = document.createElement('div');
    // removeBtn.classList.add('ticket-remove');
    // removeBtn.innerHTML = '<i class="fa-solid fa-xmark">'
    // // Asselmble the ticket --- adding element to ticket in one go.
    
    // // ticket.appendChild(colorBand);
    // // ticket.appendChild(text);
    // // ticket.appendChild(lock);
    // // ticket.appendChild(removeBtn);

    // ticket.append(colorBand, text, lock, removeBtn);
    // //add ticket to ticket-container
    // ticketContainer.appendChild(ticket);

    // return id;
}

// ==========Filter ticket By color =============
function filterTicketByColor(color){
    let allTicket = document.querySelectorAll('.ticket');
    allTicket.forEach(function(ticket){
        const ticketId = ticket.getAttribute('data-id');
        const ticketData = ticketArr.find(function(t){
            return t.id === ticketId;
        });

        if(ticketData && ticketData.color === color){
            ticket.style.display = "flex";
        }else{
            ticket.style.display = "none";
        }
    })
}

// =========== Show All Ticket ===============
function showAllTicket(){
    let allTicket = document.querySelectorAll('.ticket');
    allTicket.forEach(function(ticket){
        ticket.style.display = "flex";
    }); 
}


// =========Render Ticket () ==============
function renderTicket(ticketData){
    let ticket = document.createElement('div');
    ticket.classList.add('ticket');
    ticket.setAttribute('data-id', ticketData.id);

    // create ticket-color-band div
    let colorBand = document.createElement('div');
    colorBand.classList.add('ticket-color-band');
    colorBand.style.backgroundColor = ticketData.color;

    //create ticket-text div
    let text = document.createElement('div');
    text.classList.add('ticket-text');
    text.textContent = ticketData.text;
    

    if(ticketData.isLocked){
        text.setAttribute('contenteditable', 'false');
    }else {
        text.setAttribute('contenteditable', 'true');
    }

    //create ticekt-lock div
    let lock = document.createElement('div');
    lock.classList.add('ticket-lock');

    if(ticketData.isLocked){
        lock.innerHTML = '<i class="fa-solid fa-lock"></i>';
    } else {
        lock.innerHTML = '<i class="fa-solid fa-lock-open"></i>';
    }
    

    // New - Ticket Remove button
    let removeBtn = document.createElement('div');
    removeBtn.classList.add('ticket-remove');
    removeBtn.innerHTML = '<i class="fa-solid fa-xmark">'

    ticket.append(colorBand, text, lock, removeBtn);

    ticketContainer.append(ticket);

}

//========== Local Storage ================
function saveToLocalStorage(){
    localStorage.setItem('kanban-tickets', JSON.stringify(ticketArr));
    localStorage.setItem('kanban-counter', ticketCounter.toString());
}

// session 1 development


addBtn.addEventListener('click', function() {
    isModalOpen = !isModalOpen;
    
    if(isModalOpen){
        modal.classList.remove('hidden');
        addBtn.textContent = "-";
    } else {
        modal.classList.add('hidden');
        addBtn.textContent = "+";
        modalinput.value = ""; // clear input when modal closes.
    }
});

// ====== Modal Input Handleing =======

modalinput.addEventListener('keydown', function(event) {
    if(event.key === "Enter") {
        const taskText = modalinput.value.trim();
        
        if(taskText === '') {
            alert('Please, Enter task description');
            return;
        }

        // console.log("Task : ", taskText);
        // console.log("Priority color: ", selectedColor);
        
        // In session 2 We will create a ticket here
        createTicket(taskText, selectedColor);

        // ticketArr.push({
        //     id: id,
        //     text: taskText,
        //     color: selectedColor,
        //     isLocked: false,
        // });
        
        // console.log(ticketArr);

        isModalOpen = false;
        modalinput.value = "";
        saveToLocalStorage();
    }
});



toolbox.addEventListener('click', function(event) {
    const clickedElement = event.target;
    
    if(!clickedElement.classList.contains('color-box')){
        return; // Gaurd Claud : ignore the click on non-color element
    }
    // remove 'active' state from previous selection
    activeColorBox.classList.remove('active');

    //update selectedColor and activeColorBox
    selectedColor = clickedElement.dataset.color;
    activeColorBox = clickedElement;

    // add 'active' state to the new selection
    activeColorBox.classList.add('active');

    filterTicketByColor(selectedColor);

});

showAllBtn.addEventListener('click', function(){
    showAllTicket();
})

ticketContainer.addEventListener('click', function(event){
    const clickedElement = event.target;

    // ========= Handle Remove Button =========== 
    const removeBtn = clickedElement.closest('.ticket-remove');

    if(removeBtn){
        const ticket = removeBtn.closest('.ticket');
        const ticketId = ticket.getAttribute('data-id');

        ticketArr = ticketArr.filter(function(t) {
            return t.id !== ticketId;
        });

        ticket.remove();
        saveToLocalStorage();
        return;
    }

    // ============= Handle Lock/ Unlock ===============

    const lockbtn = clickedElement.closest('.ticket-lock');
    if(lockbtn) {
        const ticket = lockbtn.closest('.ticket');
        const ticketId = ticket.getAttribute('data-id');
        const textElement = ticket.querySelector('.ticket-text');
        const icon = lockbtn.querySelector('i');

        const ticketData = ticketArr.find(function (t) {
            return t.id === ticketId;
        });

        if(!ticketData){
            return;
        }

        ticketData.isLocked = !ticketData.isLocked;
        textElement.setAttribute('contenteditable', ticketData.isLocked ? 'false' : 'true');

        if(ticketData.isLocked){
            icon.classList.remove('fa-lock-open');
            icon.classList.add('fa-lock');
        } else {
            icon.classList.remove('fa-lock');
            icon.classList.add('fa-lock-open');
        }
        saveToLocalStorage();
        return;
    }


    //=========== Handle Color Cycling ===============

    const colorBand = clickedElement.closest('.ticket-color-band');
    if(colorBand) {
        const ticket = colorBand.closest('.ticket');
        const ticketId = ticket.getAttribute('data-id');
        const ticketData = ticketArr.find(function(t){
            return t.id === ticketId;
        });

        if(!ticketData){
            return;
        }

        // Current color index
        const currentIndex = COLORS.indexOf(ticketData.color);
        const nextIndex = (currentIndex + 1) % COLORS.length;

        ticketData.color = COLORS[nextIndex];
        colorBand.style.backgroundColor = COLORS[nextIndex];

        saveToLocalStorage();
        return;
    }
});

//======Ticket Text Editing (Sync data on blur) =========== 
ticketContainer.addEventListener('blur', function(event){
    let editableText = event.target;
    if(!editableText.classList.contains('ticket-text')) {
        return;
    }

    let ticket = editableText.closest('.ticket');
    let ticketId = ticket.getAttribute('data-id');
    let newText = editableText.textContent.trim();

    let ticketData = ticketArr.find(function(t) {
        return t.id === ticketId;
    });

    if(ticketData){
        ticketData.text = newText;
        saveToLocalStorage();
    }

    
}, true);

//====== Color Selection (Event Description) ======


// console.log(activeColorBox);
activeColorBox.classList.add('active');

function loadFromLocalStorage() {
    let saveTicket = localStorage.getItem('kanban-tickets');
    let saveCounter = localStorage.getItem('kanban-counter');

    if(saveTicket && saveCounter){
        ticketArr = JSON.parse(saveTicket);
        ticketCounter = parseInt(saveCounter, 10);
        ticketArr.forEach(function(ticketData){
            renderTicket(ticketData);
        });
    } else {
        ticketArr = [];
        ticketCounter = 0;
    }

    filterTicketByColor(selectedColor);
}

loadFromLocalStorage();