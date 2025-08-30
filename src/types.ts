    export type ID = string;

    export type ChainOption = {
      id: string;
      name: string;
      symbol: string;
      estDeploymentUsd: number;
    };

    export interface Founder {
      founderId: ID;
      name: string;
      email: string;
      walletAddress: string;
    }

    export interface Project {
      projectId: ID;
      founderId: ID;
      tokenName: string;
      tokenSymbol: string;
      tokenSupply: number;
      contractAddress: string;
      chain: string;
      status: "draft" | "deploying" | "active" | "failed";
      createdAt: string;
    }

    export type DistributionType = "Airdrop" | "Vesting";

    export interface Distribution {
      distributionId: ID;
      projectId: ID;
      investorWalletAddress: string;
      tokenAmount: number;
      type: DistributionType;
      vestingScheduleId?: ID;
      status: "planned" | "sent" | "failed";
      createdAt: string;
    }

    export interface VestingSchedule {
      vestingScheduleId: ID;
      projectId: ID;
      totalAmount: number;
      startDate: string; // ISO
      cliffDuration: number; // days
      vestingDuration: number; // days
      tokensPerPeriod: number; // tokens per period (day)
    }