export type Trader = {
  id: string;
  name: string;
  avatar: string;
  trades: number;
  successRate: number;
  rating: number;
  price: number;
  limitMin: number;
  limitMax: number;
  available: number;
  time: number; // in minutes
};

function randomInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomFloat(min: number, max: number, decimals = 2) {
  return parseFloat((Math.random() * (max - min) + min).toFixed(decimals));
}

const buyerNames = [
  "POWERLIFTER", "CRYPTOQUEEN", "BULLRUNNER", "BLOCKCHAINER", "SATOSHINJA",
  "COINMASTER", "ALTWHALE", "DEFIWIZ", "STABLEGENIUS", "TOKENKING",
  "LEDGERLADY", "WALLETPRO", "MINERX", "HODLERCAT", "TRADERJOE",
  "BITBOSS", "CHAINCHAMP", "FOMOFOX", "MOONMAN", "BEARHUNTER"
];

const sellerNames = [
  "MARKETMAKER", "CRYPTOLORD", "BEARWARRIOR", "CHAINWIZARD", "SATOSHIBOY",
  "COINQUEEN", "ALTPRO", "DEFIQUEEN", "STABLEKING", "TOKENQUEEN",
  "LEDGERKING", "WALLETMASTER", "MINERPRO", "HODLERDOG", "TRADERJANE",
  "BITQUEEN", "CHAINMASTER", "FOMOBEAR", "MOONQUEEN", "BULLHUNTER"
];

function makeTrader(id: string, name: string, isBuyer: boolean): Trader {
  return {
    id,
    name,
    avatar: name[0],
    trades: randomInt(100, 5000),
    successRate: randomFloat(90, 100, 2),
    rating: randomFloat(95, 100, 2),
    price: isBuyer ? randomFloat(79, 85, 2) : randomFloat(100, 115, 2),
    limitMin: randomInt(100, 500),
    limitMax: randomInt(1000, 50000),
    available: randomFloat(10, 500, 2),
    time: randomInt(5, 30)
  };
}

export const buyers: Trader[] = buyerNames.map((name, i) =>
  makeTrader(`buyer-${i}`, name, true)
);

export const sellers: Trader[] = sellerNames.map((name, i) =>
  makeTrader(`seller-${i}`, name, false)
);