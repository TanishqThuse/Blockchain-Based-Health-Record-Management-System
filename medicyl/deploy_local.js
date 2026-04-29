const Web3 = require("web3");
const fs = require('fs');

const web3 = new Web3("http://127.0.0.1:8545");

async function deploy() {
    const accounts = await web3.eth.getAccounts();
    console.log("Using account: ", accounts[0]);
    
    // Fund the hardcoded sender account from .env so signups won't fail
    const targetAccount = "0x1793A52C3B7b555f37628a0A03E5239d79353823";
    console.log(`Funding account ${targetAccount}...`);
    try {
        await web3.eth.sendTransaction({
            from: accounts[0],
            to: targetAccount,
            value: web3.utils.toWei("10", "ether")
        });
        console.log("Funded target account!");
    } catch (e) {
        console.log("Funding failed (maybe already funded?): ", e.message);
    }

    // Deploy Accounts
    const accData = JSON.parse(fs.readFileSync('./build/contracts/Accounts.json'));
    const accABI = accData.abi;
    const accBytecode = accData.bytecode;
    
    const accountContract = new web3.eth.Contract(accABI);
    const accInstance = await accountContract.deploy({
        data: accBytecode
    }).send({
        from: accounts[0],
        gas: 3000000
    });
    console.log("Accounts deployed at: ", accInstance.options.address);

    fs.writeFileSync('./contracts/accounts.js', `// contract address\nconst acc_address = "${accInstance.options.address}";\n\n// ABI\nconst acc_abi=${JSON.stringify(accABI, null, 2)};\n\nmodule.exports.acc_address=acc_address;\nmodule.exports.acc_abi=acc_abi;\n`);


    // Deploy Policy
    const rightData = JSON.parse(fs.readFileSync('./build/contracts/Policy.json'));
    const rightABI = rightData.abi;
    const rightBytecode = rightData.bytecode;
    
    const rightContract = new web3.eth.Contract(rightABI);
    const rightInstance = await rightContract.deploy({
        data: rightBytecode
    }).send({
        from: accounts[0],
        gas: 3000000
    });
    console.log("Policy (rights) deployed at: ", rightInstance.options.address);

    fs.writeFileSync('./contracts/rights.js', `const right_address="${rightInstance.options.address}";\n\nconst right_abi=${JSON.stringify(rightABI, null, 2)};\n\nmodule.exports.right_address=right_address;\nmodule.exports.right_abi=right_abi;\n`);

    console.log("Deployment complete and files updated successfully!");
}

deploy();

