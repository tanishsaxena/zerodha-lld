class User {
    constructor(id) {
        this.id = id;
    }

    // private variable
    #balance = 0;
    #holding = [];
    #withdrawReq = []


    regsterWithdrawReq(Withdrawl) {
        this.#withdrawReq.push(Withdrawl);
    }

    deposite(amount) {
        this.#balance += amount;
    }

    getBalance() {
        return this.#balance;
    }

    deductBalance(amount) {
        if (this.#balance < amount) {
            throw new Error('Insufficient balance');
        }
        this.#balance -= amount;

        // register adapter of UPI payment for refund
    }
}