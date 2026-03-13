const tree=new AVLTree()

function insertValue(){

let val=parseInt(document.getElementById("valueInput").value)

if(!val)return

tree.add(val)

drawTree()

}

function drawTree(){

const svg=document.getElementById("tree")
svg.innerHTML=""

drawNode(tree.root,svg,window.innerWidth/2,40,window.innerWidth/4)

}

function drawNode(node,svg,x,y,offset){

if(!node)return

if(node.left){

svg.innerHTML+=`
<line class="line"
x1="${x}"
y1="${y}"
x2="${x-offset}"
y2="${y+80}" />`

drawNode(node.left,svg,x-offset,y+80,offset/2)
}

if(node.right){

svg.innerHTML+=`
<line class="line"
x1="${x}"
y1="${y}"
x2="${x+offset}"
y2="${y+80}" />`

drawNode(node.right,svg,x+offset,y+80,offset/2)
}

svg.innerHTML+=`
<circle class="node" cx="${x}" cy="${y}" r="20"/>
<text class="text" x="${x}" y="${y}">${node.value}</text>`
}