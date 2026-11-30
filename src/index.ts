// Calyx on Robinhood Chain (4663): Shield and Privacy Baskets addresses and ABIs.
import CalyxShieldPoolAbi from "../abi/CalyxShieldPool.json" with { type: "json" };
import CalyxShieldExecutorAbi from "../abi/CalyxShieldExecutor.json" with { type: "json" };
import JoinSplitVerifierAbi from "../abi/JoinSplitVerifier.json" with { type: "json" };
import PrivacyVaultAbi from "../abi/PrivacyVault.json" with { type: "json" };
import PrivacyBasketAbi from "../abi/PrivacyBasket.json" with { type: "json" };
import PrivacyBasketFactoryAbi from "../abi/PrivacyBasketFactory.json" with { type: "json" };
import PublicBasketCreatorAbi from "../abi/PublicBasketCreator.json" with { type: "json" };

export const CHAIN_ID = 4663 as const;
export const DEPLOY_BLOCK = 125950159n;

export const addresses = {
  CalyxShieldPool: "0xf0017CBE8E6D4D760d3E9D923C4CD36823d9306a",
  CalyxShieldExecutor: "0x6597d59ee34C44895669d23eff5189F7317f1664",
  JoinSplitVerifier: "0x19C00CBe332Cf5e5e598131910347ab45417d572",
  PoseidonT4: "0x9735E268Bc86931848BB9f7B8D8A29B8C708d993",
  PoseidonT3: "0x30Bf4ff2a7918BCfBDc9F831f24c1A04356eD448",
} as const;

export const external = {
  WETH: "0x0Bd7D308f8E1639FAb988df18A8011f41EAcAD73",
  USDG: "0x5fc5360D0400a0Fd4f2af552ADD042D716F1d168",
  UniswapV4PoolManager: "0x8366a39CC670B4001A1121B8F6A443A643e40951",
  ChainlinkEthUsd: "0x78F3556b67E17Df817D51Ef5a990cDaF09E8d3A9",
  ChainlinkUsdgUsd: "0x61B7e5650328764B076A108EFF5fa7282a1B9aD2",
} as const;

export const abis = {
  CalyxShieldPool: CalyxShieldPoolAbi, CalyxShieldExecutor: CalyxShieldExecutorAbi, JoinSplitVerifier: JoinSplitVerifierAbi,
  PrivacyVault: PrivacyVaultAbi, PrivacyBasket: PrivacyBasketAbi, PrivacyBasketFactory: PrivacyBasketFactoryAbi, PublicBasketCreator: PublicBasketCreatorAbi,
};
/** Privacy Baskets on Robinhood Chain (4663). */
export const privacyBaskets = {
  deployBlock: 126450546n,
  PrivacyVault: "0x1ABbEE31Ab1BC08E7BaD28D805B826003922B450",
  PrivacyBasketFactory: "0xFda8E993281894D0DF6237C601768e472fd9FA80",
  SpendPlonkVerifier: "0xE1730F1d857d13C982Ec7d9d50cBb1700296d3d6",
  PublicBasketCreator: "0x1Af1e94aB31A03AfC4513e464EC30D89e9A09bA8",
  CalyxFeeSink: "0xfc054cB816Ea53939A66d3213076ea6de776862C",
  baskets: {
    CTECH: "0x9Fe2305d8FE785a25a0eD9e8166E3E8600eCECCc",
    CCORE: "0x89B07869349359234f9FdA6981382Fc736257B7d",
    CCHIP: "0x2E596F7625fFA3cCe7923da0013DA47860011AA6",
    CCRYP: "0x9a286b5936b5f987dFFdfA787951aa9AFe051464",
    CSAFE: "0x00008406a79422289811CFFE9173697244d9CaC5",
    CDISR: "0x43Bc4e2841109aB5465827d92707502464638360",
  },
} as const;

export const PB_INDEXER_URL = "https://pb-indexer.calyx.markets/v1/privacy-baskets";
export const PB_RELAYER_URL = "https://pb-relayer.calyx.markets/v1/privacy-baskets";

export const API_URL = "https://api-production-cc1fd390.up.railway.app/v1/shield-pool";
