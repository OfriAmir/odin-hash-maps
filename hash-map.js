export default class HashMap {
    constructor(){
        this.capacity = 16
        this.loadFactor = 0.75
        this.buckets = []
        this.buckets.length = this.capacity
    }

    hash(key){
        let hashCode = 0

        const primeNumber = 31
        for (let i = 0; i < key.length; i++){
            hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.capacity
        }
        return hashCode
    }

    set(key, value){
        const hashCode = this.hash(key)      
        if (this.buckets[hashCode] === undefined){
            this.buckets[hashCode] = {key, value}
        } else {
            let node = this.buckets[hashCode]
            while (true) {
                if (node.key === key){
                    node.value = value
                    break
                } else if (node.next){
                    node = node.next
                } else {
                    node.next = {key, value}
                    break
                }
            }
        }
        // if (!this.buckets[hascode])
        // linkedListElem
        // for (let i = 0; i < )
        // console.log(hashCode)
        // console.log(this.buckets[hashCode])
    }

    get(key){
        const hashCode = this.hash(key)      
        if (this.buckets[hashCode] === undefined){
            return
        } else {
            let node = this.buckets[hashCode]
            while (true) {
                if (node.key === key) {
                    return node.value
                } else if (node.next) {
                    node = node.next
                } else {
                    return
                }
            }
        }     
    }

    has(key){
        const hashCode = this.hash(key)      
        if (this.buckets[hashCode] === undefined){
            return false
        } else {
            let node = this.buckets[hashCode]
            while (true) {
                if (node.key === key) {
                    return true
                } else if (node.next) {
                    node = node.next
                } else {
                    return false
                }
            }
        }     
    }
    
    remove(key) {
        const hashCode = this.hash(key)      
        if (this.buckets[hashCode] === undefined){
            return false
        } else {
            let node = this.buckets[hashCode]
            if (node.key === key && !node.next) {
                // Can't delete a reference to a property (like refToProp) in strict mode, but you can delete a property (like Obj.prop). So I used the original below. For that reason this statement is outside the loop (so that I can hard-code node's value in the first iteration. In the rest of the iterations, I will use delete node.next to manage this).
                delete this.buckets[hashCode] 
                return true
            } else {
                while (true) {       
                    // if (node.key === key && !node.next) {
                    //     // node = undefined doesn't work as node is a reference and assiging a new value to it changes what it references. node.next = undefined does work, as can be seen below. If it was a larger object, I would use node.next and change the entire logic of the loop for that to work. But because it's only 2 properties, I didn't bother and just deleted them instead.
                    //     delete node.key
                    //     delete node.value
                    //     return true
                    if (node.key === key && node.next) {
                        node.key = node.next.key
                        node.value = node.next.value
                        if (node.next.next) {
                            node.next = node.next.next
                        } else {
                            delete node.next 
                        }
                        return true
                    } else if (node.next) {
                        // The statment is here so that I can use delete node.next instead of delete node, that doesn't work.
                        if (node.next.key === key && !node.next.next){
                            delete node.next
                            return true
                        }
                        node = node.next
                    } else {
                        return false
                    }
                }
            }

        }        
    }

    length(){
        let count = 0
        for (let node of this.buckets){
            while (true){
                if (!(node === undefined)){
                    count++
                    if (node.next){
                        node = node.next
                    } else {
                        break
                    }
                } else {
                    break
                }
            }
        }
        return count
    }

    clear(){
        this.buckets.splice(0, this.capacity)
        this.buckets.length = this.capacity   
    }
}

let myHashMap = new HashMap()
myHashMap.set("zdgsgsagasgasg", "sdadsdsadasdasdasda")
myHashMap.set("b", "d")
myHashMap.set("h", "dfd")
myHashMap.clear()
// console.log(myHashMap.length())
console.log(myHashMap.buckets)

