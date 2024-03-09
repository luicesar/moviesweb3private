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
  const costs = [tokens(10), tokens(25), tokens(15), tokens(2.5), tokens(3), tokens(1), tokens(4.2), tokens(1.7), tokens(7.9), tokens(2.3), tokens(1.9), tokens(38.9), tokens(21.1),tokens(5),tokens(2), tokens(9), tokens(13), tokens(3), tokens(6.6)]

  const movies = [
    {name: "The Shawshank Redemption", cost: tokens(10) },
    {name: "The Godfather", cost: tokens(25) },
    {name: "The Godfather Part II", cost: tokens(15) },
    {name: "Schindler's List", cost: tokens(2.5) },
    {name: "12 Angry Men", cost: tokens(3) },
    {name: "Spirited Away", cost: tokens(1) },
    {name: "Dilwale Dulhania Le Jayenge", cost: tokens(4.2) },
    {name: "The Dark Knight", cost: tokens(1.7) },
    {name: "Parasite", cost: tokens(7.9) },
    {name: "The Green Mile", cost: tokens(2.3) },
    {name: "Your Name.", cost: tokens(1.9) },
    {name: "Pulp Fiction", cost: tokens(38.5) },
    {name: "The Lord of the Rings: The Return of the King", cost: tokens(21.1) },
    {name: "Forrest Gump", cost: tokens(5) },
    {name: "GoodFellas", cost: tokens(2) },
    {name: "The Good, the Bad and the Ugly", cost: tokens(9) },
    {name: "Grave of the Fireflies", cost: tokens(13.7) },
    {name: "Cinema Paradiso", cost: tokens(4) },
    {name: "Life Is Beautiful", cost: tokens(2) },
    {name: "Seven Samurai", cost: tokens(6.6) }
  ]

  //Set List 20 movies: enviando para a blockain
  for (var i = 0; i < movies.length; i++) {
    const transaction = await ethMoviesWeb3.connect(deployer).list(movies[i].name, movies[i].cost)
    await transaction.wait()

    console.log(`Listed Movie ${i + 1}: ${movies[i].name}`)
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
