<div align="center">

# Calyx · interfaces

**ABIs, addresses and TypeScript exports for building on Calyx Shield.**

[calyx.markets](https://calyx.markets) · [contracts](https://github.com/calyxmarkets/contracts) · [api](https://github.com/calyxmarkets/api)

</div>

---

```
abi/            CalyxShieldPool.json, CalyxShieldExecutor.json, JoinSplitVerifier.json
deployments/    4663.json: every address, the deploy block, external tokens, feeds and the pair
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

## Addresses on Robinhood Chain (4663)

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

MIT licensed.
