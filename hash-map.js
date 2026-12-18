export default class HashMap {
    constructor(){
        this.capacity = 16
        this.loadFactor = 0.75
        this.maxBuckets = this.capacity * this.loadFactor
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
        if (this.length() > this.maxBuckets) {
            const entries = this.entries()
            this.capacity *= 2
            this.maxBuckets = this.capacity * this.loadFactor
            this.clear() // also adjusts length to capacity
            for (let entry of entries){
                this.set(entry[0], entry[1])
            }
        }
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
        this.buckets = []
        this.buckets.length = this.capacity   
    }

    keys(){
        let keysArr = []
        for (let node of this.buckets){
            while (true){
                if (!(node === undefined)){
                    keysArr.push(node.key)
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
        return keysArr
    }

    values(){
        let valuesArr = []
        for (let node of this.buckets){
            while (true){
                if (!(node === undefined)){
                    valuesArr.push(node.value)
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
        return valuesArr
    }
    
    entries(){
        let entriesArr = []
        for (let node of this.buckets){
            while (true){
                if (!(node === undefined)){
                    entriesArr.push([node.key, node.value])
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
        return entriesArr        
    }
}

let myHashMap = new HashMap()
myHashMap.set("zdgsgsagasgasg", "sdadsdsadasdasdasda")
myHashMap.set("b", "d")
myHashMap.set("h", "dfd")
myHashMap.set("1", "1")
myHashMap.set("2", "2")
myHashMap.set("3", "3")
myHashMap.set("4", "4")
myHashMap.set("5", "5")
myHashMap.set("6", "6")
myHashMap.set("7", "7")
myHashMap.set("8", "8")
myHashMap.set("9", "9")
myHashMap.set("10", "10")
myHashMap.set("11", "11")
myHashMap.set("12", "12")
myHashMap.set("13", "13")
myHashMap.set("14", "14")
myHashMap.set("15", "15")
console.log(myHashMap.entries())
console.log(myHashMap.buckets)


