function creatBankAccount(initialBalance) {
    let balance = initialBalance;

    function deposite(amount) {
        balance = balance + amount;
        console.log(`${amount} Rs. deposited. New balance is : ${balance}`);
    }

    function withdraw(amount){
        if(amount > balance){
            console.log("Can't Withdraw. Balance is less");
            return;
        }

        balance = balance - amount;
        console.log(`${amount} Rs. is withdraw from acount. New balance is ${balance}`);
    }

    function getBalance(){
        console.log("You current balnce is ", balance);
    }

    return {
        deposite: deposite,
        withdraw: withdraw,
        getBalance: getBalance
    };
}

const myAccount = creatBankAccount(2000);
myAccount.deposite(500); //2500
myAccount.withdraw(200); //2300
myAccount.getBalance(); //2300

// You can not directly get the balance here.
// You have to get it via object which return by the creatBankAccount function
// This is the encapsulation / closure example