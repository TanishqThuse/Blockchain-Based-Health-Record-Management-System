// contract address
const acc_address = "0xFcF6098D2365a365b279bEb3EA0412342fe007Cf";

// ABI
const acc_abi=[
  {
    "constant": true,
    "inputs": [
      {
        "name": "username",
        "type": "string"
      }
    ],
    "name": "get_secret",
    "outputs": [
      {
        "name": "",
        "type": "string"
      }
    ],
    "payable": false,
    "stateMutability": "view",
    "type": "function",
    "signature": "0xf559a6cc"
  },
  {
    "constant": true,
    "inputs": [
      {
        "name": "username",
        "type": "string"
      }
    ],
    "name": "get_passhash",
    "outputs": [
      {
        "name": "",
        "type": "string"
      }
    ],
    "payable": false,
    "stateMutability": "view",
    "type": "function",
    "signature": "0xdfd7097a"
  },
  {
    "constant": false,
    "inputs": [
      {
        "name": "username",
        "type": "string"
      },
      {
        "name": "secret",
        "type": "string"
      },
      {
        "name": "passhash",
        "type": "string"
      }
    ],
    "name": "set",
    "outputs": [],
    "payable": false,
    "stateMutability": "nonpayable",
    "type": "function",
    "signature": "0xda465d74"
  }
];

module.exports.acc_address=acc_address;
module.exports.acc_abi=acc_abi;
