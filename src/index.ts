// Calyx Shield on Robinhood Chain (4663): addresses and ABIs.
import CalyxShieldPoolAbi from "../abi/CalyxShieldPool.json" with { type: "json" };
import CalyxShieldExecutorAbi from "../abi/CalyxShieldExecutor.json" with { type: "json" };
import JoinSplitVerifierAbi from "../abi/JoinSplitVerifier.json" with { type: "json" };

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

export const abis = { CalyxShieldPool: CalyxShieldPoolAbi, CalyxShieldExecutor: CalyxShieldExecutorAbi, JoinSplitVerifier: JoinSplitVerifierAbi };
export const API_URL = "https://api-production-cc1fd390.up.railway.app/v1/shield-pool";
