const User = require('./user');
const Withdraw = require('./withdraw');
const Requests = require('./requests');

class Account {

    addBalance(value) {
        User.deposite(value);
    }

    percentage(type, value) {
        switch(type) {
            case 'PARTIAL':
                return value;
            case 'FULL':
                return 100;
            default:
                throw new Error('Invalid type');
        }
    }

    withdraw(type, userid, value = null) {

        const user = User.getUser(userid);

        if(user.getBalance() <= 0 && user.holdings.length <= 0) {
            throw new Error('Insufficient balance');
        }

        if (type === 'PARTIAL' && value === null) {
            throw new Error('Value is required for partial withdrawal');
        }

        const percentage = this.percentage(type, value);

        const withdraw = new Withdraw(percentage, userid);

        User.regsterWithdrawReq(withdraw);
        Requests.addRequest(withdraw);
    }
}