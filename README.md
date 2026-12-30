# Urban Green Cover Management Using Binary Search Tree

## Project overview
This mini project demonstrates how a **Binary Search Tree (BST)** can be used to organize records of urban green spaces such as parks, gardens, playgrounds and urban forests. Each record is identified by a unique numeric ID, which is used as the BST key.

This is a local educational demonstration. The included sample records are illustrative and are not live GIS or official city data.

## Technologies
- HTML5 — page structure
- CSS3 — styling and responsive layout
- JavaScript — BST operations and interactive features
- Visual Studio Code — recommended editor

## Features
- Insert a green-space record (ID, name, type and area in acres)
- Search records by ID
- Delete records by ID
- Display the BST visually
- Show total number of records and combined green-cover area
- Display Inorder, Preorder and Postorder traversals
- Show all records in a directory table
- Load the sample data again using **Reset sample data**

## How to run in VS Code
1. Download and extract `urban-green-cover-bst.zip`.
2. Open Visual Studio Code.
3. Select **File → Open Folder** and choose the extracted `urban-green-cover-bst` folder.
4. Open `index.html`.
5. If you have the **Live Server** extension, right-click `index.html` and select **Open with Live Server**.
6. Alternatively, open `index.html` directly in Chrome or another modern browser.

No Node.js installation or package download is required.

## Sample records
| ID | Green-space name | Type | Area (acres) |
|---:|---|---|---:|
| 50 | Central City Park | Park | 12.5 |
| 30 | Rose Garden | Garden | 4.2 |
| 70 | Green Belt Forest | Urban Forest | 25.0 |
| 20 | Lake View Garden | Lake Garden | 6.8 |
| 40 | Community Park | Park | 8.1 |
| 60 | East Side Playground | Playground | 2.4 |
| 80 | Nature Reserve | Urban Forest | 31.6 |

## BST concept
A Binary Search Tree is a hierarchical data structure in which each node has at most two children:
- The left subtree contains keys smaller than the node's key.
- The right subtree contains keys greater than the node's key.
- Duplicate IDs are not allowed in this project.

For example, inserting IDs `50, 30, 70, 20, 40, 60, 80` produces:

```text
             50
           /    \\
         30      70
        /  \\    /  \\
       20  40  60  80
```

## Algorithms and time complexity
Let `n` be the number of green-space records and `h` be the height of the BST.

| Operation | Average case | Worst case |
|---|---:|---:|
| Insert | O(log n) | O(n) |
| Search | O(log n) | O(n) |
| Delete | O(log n) | O(n) |
| Traversal | O(n) | O(n) |

The tree is not self-balancing, so its height can become `n` for an unfavourable insertion order.

## Project files
- `index.html` — user interface
- `style.css` — layout and design
- `script.js` — BST implementation and application logic

## Scope and future enhancement
Possible extensions include map integration, real municipal green-space datasets, location coordinates, tree-planting information, and a self-balancing AVL tree for more consistent operation times.
