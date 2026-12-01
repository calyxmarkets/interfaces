<div align="center">

# Calyx · interfaces

**ABIs, addresses and TypeScript exports for building on Calyx Shield, Private Perps and Privacy Baskets.**

[calyx.markets](https://calyx.markets) · [contracts](https://github.com/calyxmarkets/contracts) · [api](https://github.com/calyxmarkets/api)

</div>

---

```
abi/            CalyxShieldPool, CalyxShieldExecutor, JoinSplitVerifier, CalyxPrivatePerps, PerpBatchVerifier,
                PerpCloseVerifier, PrivacyVault, PrivacyBasket, PrivacyBasketFactory, PublicBasketCreator
deployments/    4663.json: every address, the deploy blocks, external tokens, feeds, the Shield pair, the perps
                markets and the baskets
src/index.ts    typed exports of all of the above
```

## Use it

```ts
import { addresses, abis, CHAIN_ID } from "@calyx/interfaces";
import { createPublicClient, http } from "viem";

const client = createPublicClient({ transport: http("https://rpc.mainnet.chain.robinhood.com") });
const root = await client.readContract({
  address: addresses.CalyxShieldPool,
  abi: abis.CalyxShieldPool,
  functionName: "getLastRoot",
});
```

Install straight from GitHub: `npm i github:calyxmarkets/interfaces`.

## Shield on Robinhood Chain (4663)

| Contract | Address | Role |
| --- | --- | --- |
| **CalyxShieldPool** | [`0xf0017CBE8E6D4D760d3E9D923C4CD36823d9306a`](https://robinhoodchain.blockscout.com/address/0xf0017CBE8E6D4D760d3E9D923C4CD36823d9306a) | Holds every note, verifies proofs, runs batches and payouts |
| **CalyxShieldExecutor** | [`0x6597d59ee34C44895669d23eff5189F7317f1664`](https://robinhoodchain.blockscout.com/address/0x6597d59ee34C44895669d23eff5189F7317f1664) | Swaps a batch remainder once on Uniswap v4 and hands it straight back |
| **JoinSplitVerifier** | [`0x19C00CBe332Cf5e5e598131910347ab45417d572`](https://robinhoodchain.blockscout.com/address/0x19C00CBe332Cf5e5e598131910347ab45417d572) | Groth16 verifier from the Calyx ceremony key |
| **PoseidonT4** | [`0x9735E268Bc86931848BB9f7B8D8A29B8C708d993`](https://robinhoodchain.blockscout.com/address/0x9735E268Bc86931848BB9f7B8D8A29B8C708d993) | Poseidon hash, three inputs: note commitments |
| **PoseidonT3** | [`0x30Bf4ff2a7918BCfBDc9F831f24c1A04356eD448`](https://robinhoodchain.blockscout.com/address/0x30Bf4ff2a7918BCfBDc9F831f24c1A04356eD448) | Poseidon hash, two inputs: the Merkle tree |

| External | Address |
| --- | --- |
| WETH | [`0x0Bd7D308f8E1639FAb988df18A8011f41EAcAD73`](https://robinhoodchain.blockscout.com/address/0x0Bd7D308f8E1639FAb988df18A8011f41EAcAD73) |
| USDG | [`0x5fc5360D0400a0Fd4f2af552ADD042D716F1d168`](https://robinhoodchain.blockscout.com/address/0x5fc5360D0400a0Fd4f2af552ADD042D716F1d168) |
| UniswapV4PoolManager | [`0x8366a39CC670B4001A1121B8F6A443A643e40951`](https://robinhoodchain.blockscout.com/address/0x8366a39CC670B4001A1121B8F6A443A643e40951) |
| ChainlinkEthUsd | [`0x78F3556b67E17Df817D51Ef5a990cDaF09E8d3A9`](https://robinhoodchain.blockscout.com/address/0x78F3556b67E17Df817D51Ef5a990cDaF09E8d3A9) |
| ChainlinkUsdgUsd | [`0x61B7e5650328764B076A108EFF5fa7282a1B9aD2`](https://robinhoodchain.blockscout.com/address/0x61B7e5650328764B076A108EFF5fa7282a1B9aD2) |

## Private Perps on Robinhood Chain (4663)

| Contract | Address | Role |
| --- | --- | --- |
| **CalyxPrivatePerps** | [`0x740297941f1efc0c102D62a9beb01576F73D80E6`](https://robinhoodchain.blockscout.com/address/0x740297941f1efc0c102D62a9beb01576F73D80E6) | Notes, hidden orders, batch settlement, funding and the liquidity vault |
| **PerpBatchVerifier** | [`0x225f1E3191629d82FdA612a9431e285dAB995A68`](https://robinhoodchain.blockscout.com/address/0x225f1E3191629d82FdA612a9431e285dAB995A68) | Groth16 verifier of PerpBatch(8) |
| **PerpCloseVerifier** | [`0xbC22520df7049E3A48cC4F8619213f2630922713`](https://robinhoodchain.blockscout.com/address/0xbC22520df7049E3A48cC4F8619213f2630922713) | Groth16 verifier of PerpClose(32) |

Markets, by id: `0` ETH, `1` NVDA, `2` TSLA, `3` AAPL, `4` SPY, `5` QQQ. Read a market:

```ts
import { privatePerps, abis } from "@calyx/interfaces";

const [params, state, fundingRate] = await Promise.all([
  client.readContract({ address: privatePerps.CalyxPrivatePerps, abi: abis.CalyxPrivatePerps, functionName: "marketParams", args: [1] }),
  client.readContract({ address: privatePerps.CalyxPrivatePerps, abi: abis.CalyxPrivatePerps, functionName: "marketState", args: [1] }),
  client.readContract({ address: privatePerps.CalyxPrivatePerps, abi: abis.CalyxPrivatePerps, functionName: "fundingRate", args: [1] }),
]);
```

Only aggregate state is on chain (open interest per side, funding, the vault). Positions are hidden in note commitments.

## Privacy Baskets on Robinhood Chain (4663)

| Contract | Address | Role |
| --- | --- | --- |
| **PrivacyVault** | [`0x1ABbEE31Ab1BC08E7BaD28D805B826003922B450`](https://robinhoodchain.blockscout.com/address/0x1ABbEE31Ab1BC08E7BaD28D805B826003922B450) | One shared vault: notes, proofs, batches, claims and withdrawals |
| **PrivacyBasketFactory** | [`0xFda8E993281894D0DF6237C601768e472fd9FA80`](https://robinhoodchain.blockscout.com/address/0xFda8E993281894D0DF6237C601768e472fd9FA80) | Creates baskets and registers them with the vault |
| **SpendPlonkVerifier** | [`0xE1730F1d857d13C982Ec7d9d50cBb1700296d3d6`](https://robinhoodchain.blockscout.com/address/0xE1730F1d857d13C982Ec7d9d50cBb1700296d3d6) | PLONK verifier for the spend circuit |
| **PublicBasketCreator** | [`0x1Af1e94aB31A03AfC4513e464EC30D89e9A09bA8`](https://robinhoodchain.blockscout.com/address/0x1Af1e94aB31A03AfC4513e464EC30D89e9A09bA8) | Lets anyone create a basket from listed assets |
| **CalyxFeeSink** | [`0xfc054cB816Ea53939A66d3213076ea6de776862C`](https://robinhoodchain.blockscout.com/address/0xfc054cB816Ea53939A66d3213076ea6de776862C) | Receives the 0.10 % protocol fee for the treasury |

| Basket | Address | Recipe (weights in %) |
| --- | --- | --- |
| **CTECH** · Big Tech | [`0x9Fe2305d8FE785a25a0eD9e8166E3E8600eCECCc`](https://robinhoodchain.blockscout.com/address/0x9Fe2305d8FE785a25a0eD9e8166E3E8600eCECCc) | AAPL 25 · NVDA 25 · MSFT 20 · GOOGL 15 · AMZN 15 |
| **CCORE** · US Core | [`0x89B07869349359234f9FdA6981382Fc736257B7d`](https://robinhoodchain.blockscout.com/address/0x89B07869349359234f9FdA6981382Fc736257B7d) | SPY 60 · QQQ 40 |
| **CCHIP** · AI Chips | [`0x2E596F7625fFA3cCe7923da0013DA47860011AA6`](https://robinhoodchain.blockscout.com/address/0x2E596F7625fFA3cCe7923da0013DA47860011AA6) | NVDA 40 · AMD 30 · TSM 30 |
| **CCRYP** · Crypto Stocks | [`0x9a286b5936b5f987dFFdfA787951aa9AFe051464`](https://robinhoodchain.blockscout.com/address/0x9a286b5936b5f987dFFdfA787951aa9AFe051464) | COIN 50 · MSTR 50 |
| **CSAFE** · Safe Haven | [`0x00008406a79422289811CFFE9173697244d9CaC5`](https://robinhoodchain.blockscout.com/address/0x00008406a79422289811CFFE9173697244d9CaC5) | GLD 40 · SGOV 40 · SLV 20 |
| **CDISR** · Disruptors | [`0x43Bc4e2841109aB5465827d92707502464638360`](https://robinhoodchain.blockscout.com/address/0x43Bc4e2841109aB5465827d92707502464638360) | TSLA 35 · PLTR 35 · META 30 |

MIT licensed.
