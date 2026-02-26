Functional Req:

1. buy and sell of stocks
2. hidden background job for aggregation execution (For aggregate calculation & Order placing to broker)

No Functiona:-

1. Block size constraint (They should by on multiple of X constraint x can any number)



Classes:-

Singleton Approach

Class Stock(){
    constraint() {
        this.value = 10  // Rs per stock
    }
}


Class Order(){

}