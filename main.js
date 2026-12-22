// Step 1: Create an array with grocery items
const shoppingItems = [
    "Milk",
    "Bread",
    "Eggs",
    "Apples",
    "Rice",
    "Sugar"
];

// Track which items have been checked
const checkedItems = new Set();

// Step 2: Create a function to display the shopping items
const displayItems = () => {
    const itemList = document.getElementById("itemList");
    itemList.replaceChildren();

    shoppingItems.forEach((item, index) => {
        // Create a new list item
        const listItem = document.createElement("li");
        listItem.textContent = item;

        if (checkedItems.has(index)) {
            listItem.classList.add("checked");
        }

        // Create a span element
        const closeButton = document.createElement("span");
        // Assign the close class to the span
        closeButton.className = "close";
        // Add the Unicode close symbol to the span
        closeButton.textContent = "\u00D7";
        closeButton.setAttribute("aria-label", `Remove ${item}`);
        closeButton.setAttribute("role", "button");
        closeButton.tabIndex = 0;

        // Add a click event listener to the close span
        closeButton.addEventListener("click", () => {
            deleteItem(index);
        });
        closeButton.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                deleteItem(index);
            }
        });

        // Add the span inside the list item
        listItem.appendChild(closeButton);
        itemList.appendChild(listItem);
    });
};

// Step 3: Create a function to delete items
const deleteItem = (index) => {
    shoppingItems.splice(index, 1);

    const updatedCheckedItems = new Set();
    checkedItems.forEach((checkedIndex) => {
        if (checkedIndex < index) {
            updatedCheckedItems.add(checkedIndex);
        } else if (checkedIndex > index) {
            updatedCheckedItems.add(checkedIndex - 1);
        }
    });
    checkedItems.clear();
    updatedCheckedItems.forEach((checkedIndex) => checkedItems.add(checkedIndex));

    displayItems();
};

// Step 4: Create a function to add new items to the shopping list
const addItem = () => {
    const input = document.getElementById("newItem");
    const newItem = input.value.trim();

    if (newItem === "") {
        alert("Please enter a valid item.");
        input.focus();
        return;
    }

    shoppingItems.push(newItem);
    input.value = "";
    input.focus();
    displayItems();
};

// Make the function accessible to the HTML onclick attribute
window.addItem = addItem;

// Step 5: Add keyboard functionality
const input = document.getElementById("newItem");
input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        event.preventDefault();
        addItem();
    }
});

// Step 6: Add click event listener to the shopping list
document.getElementById("itemList").addEventListener("click", (event) => {
    const listItem = event.target.closest("li");
    if (!listItem || event.target.closest(".close")) {
        return;
    }

    const itemList = document.getElementById("itemList");
    const index = Array.from(itemList.children).indexOf(listItem);
    listItem.classList.toggle("checked");

    if (listItem.classList.contains("checked")) {
        checkedItems.add(index);
    } else {
        checkedItems.delete(index);
    }
});

// Step 7: Display the initial shopping list
displayItems();

// Step 8: Create a function to mark the default checked items
const setDefaultChecked = () => {
    const listItems = document.querySelectorAll("#itemList li");
    const numberOfItemsToCheck = Math.min(2, listItems.length);

    for (let i = 0; i < numberOfItemsToCheck; i++) {
        listItems[i].classList.add("checked");
        checkedItems.add(i);
    }
};

setDefaultChecked();
