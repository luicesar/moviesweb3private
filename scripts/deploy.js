// We require the Hardhat Runtime Environment explicitly here. This is optional
// but useful for running the script in a standalone fashion through `node <script>`.
//
// You can also run a script with `npx hardhat run <script>`. If you do that, Hardhat
// will compile your contracts, add the Hardhat Runtime Environment's members to the
// global scope, and execute the script.
const hre = require("hardhat");

const tokens = (n) => {
  return ethers.utils.parseUnits(n.toString(), 'ether')
}

async function main() {
  // Setup accounts & variables
  const [deployer] = await hre.ethers.getSigners()
  const NAME = "ETH Movies Web3"
  const SYMBOL = "ETHMW3"

  // Deploy contract
  const ETHMoviesWeb3 = await hre.ethers.getContractFactory("ETHMoviesWeb3")
  const ethMoviesWeb3 = await ETHMoviesWeb3.deploy(NAME, SYMBOL)
  await ethMoviesWeb3.deployed();

  console.log(`Deployed Movie Contract at: ${ethMoviesWeb3.address}\n`)

  //Set List 6 movies: enviando para a blockain
  const names = ["The Shawshank Redemption", "The Godfather", "The Godfather Part II", "Schindler's List", "12 Angry Men", "Spirited Away","The Dark Knight", "Parasite", "The Green Mile","Your Name.","Pulp Fiction", "The Lord of the Rings: The Return of the King","Forrest Gump","GoodFellas", "The Good, the Bad and the Ugly","Grave of the Fireflies", "Cinema Paradiso", "Life Is Beautiful", "Seven Samurai"]
  const costs = [tokens(10), tokens(25), tokens(15), tokens(2.5), tokens(3), tokens(1), tokens(4.2), tokens(1.7),tokens(7.9), tokens(2.3), tokens(1.9),tokens(38.9),tokens(21.1),tokens(5),tokens(2), tokens(9), tokens(13), tokens(3), tokens(6.6)]

  //Set List 6 movies: enviando para a blockain
  for (var i = 0; i < names.length; i++) {
    const transaction = await ethMoviesWeb3.connect(deployer).list(names[i], costs[i])
    await transaction.wait()

    console.log(`Listed Movie ${i + 1}: ${names[i]}`)
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
