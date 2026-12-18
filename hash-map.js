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
}

let myHashMap = new HashMap()
myHashMap.set("zdgsgsagasgasg", "sdadsdsadasdasdasda")
myHashMap.set("h", "d")
myHashMap.set("h", "dfd")
console.log(myHashMap.has("zdgssagasgasg"))

