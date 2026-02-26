// This is responsible for performing aggregated orders by end of day

const { use } = require('react');
const Requests = require('../entities/requests');
const User = require('../services/user');
const finalRemainingTotalBalance = require("DB");

task() {

    const finalOrderValue = 0;

    const allRequests = Requests.getAllRequests();

    allRequests.map(req => {
        const user = User.getBalance(req.userid);
        const currentBalance = user.getbalance();
        if(req.value > currentBalance) {
            finalOrderValue -= req.value - currentBalance;
        }
    });

    // 

    finalOrderValue = finalOrderValue + finalRemainingTotalBalance;
    
    
    if(finalOrderValue > 0) {
        buyStock(finalOrderValue)
    } else {
        sellStocks(finalOrderValue)
    }
}