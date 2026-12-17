export default class HashMap {
    constructor(){
        this.capacity = 16
        this.loadFactor = 0.75
        this.buckets = []
    }

    hash(key){
        let hashCode = 0

        const primeNumber = 31
        for (let i = 0; i < key.length; i++){
            hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % 16
        }
        return hashCode
    }

    set(key, value){
        const hashCode = this.hash(key)
        console.log(hashCode)
        console.log(this.buckets[hashCode])
    }
}

let myHashMap = new HashMap()
myHashMap.set("zdgsgsagasgasg") 