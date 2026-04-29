const right_address="0x482606Dbc157eC229df419E5ce72d0C3B0f03d8D";

const right_abi=[
  {
    "constant": false,
    "inputs": [
      {
        "name": "username",
        "type": "string"
      },
      {
        "name": "doc",
        "type": "string"
      },
      {
        "name": "docname",
        "type": "string"
      },
      {
        "name": "rights",
        "type": "string"
      }
    ],
    "name": "AddPolicy",
    "outputs": [],
    "payable": false,
    "stateMutability": "nonpayable",
    "type": "function",
    "signature": "0x0ba1ab63"
  },
  {
    "constant": true,
    "inputs": [
      {
        "name": "username",
        "type": "string"
      }
    ],
    "name": "getUserPolicyCount",
    "outputs": [
      {
        "name": "",
        "type": "uint256"
      }
    ],
    "payable": false,
    "stateMutability": "view",
    "type": "function",
    "signature": "0xce8280a2"
  }
];

module.exports.right_address=right_address;
module.exports.right_abi=right_abi;
