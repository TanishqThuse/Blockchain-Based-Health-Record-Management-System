pragma solidity^0.5.0;

contract Accounts{
 
 struct acc{
   string secret;
   string passhash;
 }
 
 mapping ( string  => acc)  AccMap;
 
 function get_secret(string memory username) view public returns(string memory){

   return (AccMap[username].secret);
 }
   
 function get_passhash(string memory username) view public returns(string memory){

   return (AccMap[username].passhash);
 }
   
 function set(string memory username,string memory secret,string memory passhash) public{
     
   AccMap[username]=acc(
       secret,
       passhash
   );
 }

}