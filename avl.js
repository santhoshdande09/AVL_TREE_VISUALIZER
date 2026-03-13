class Node{
constructor(value){
this.value=value
this.left=null
this.right=null
this.height=1
}
}

class AVLTree{

constructor(){
this.root=null
}

height(node){
return node?node.height:0
}

updateHeight(node){
node.height=1+Math.max(this.height(node.left),this.height(node.right))
}

getBalance(node){
return node?this.height(node.left)-this.height(node.right):0
}

rightRotate(y){

let x=y.left
let T2=x.right

x.right=y
y.left=T2

this.updateHeight(y)
this.updateHeight(x)

return x
}

leftRotate(x){

let y=x.right
let T2=y.left

y.left=x
x.right=T2

this.updateHeight(x)
this.updateHeight(y)

return y
}

insert(node,value){

if(!node) return new Node(value)

if(value<node.value)
node.left=this.insert(node.left,value)

else
node.right=this.insert(node.right,value)

this.updateHeight(node)

let balance=this.getBalance(node)

if(balance>1 && value<node.left.value)
return this.rightRotate(node)

if(balance<-1 && value>node.right.value)
return this.leftRotate(node)

if(balance>1 && value>node.left.value){
node.left=this.leftRotate(node.left)
return this.rightRotate(node)
}

if(balance<-1 && value<node.right.value){
node.right=this.rightRotate(node.right)
return this.leftRotate(node)
}

return node
}

add(value){
this.root=this.insert(this.root,value)
}

}