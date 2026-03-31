/**
 * Local Network System for Multiplayer
 * Handles device discovery and local connection management
 */

import NetInfo from "@react-native-community/netinfo";
import { EventEmitter } from "react-native";

export interface LocalDevice {
  id: string;
  name: string;
  ipAddress: string;
  port: number;
  isHost: boolean;
}

export interface NetworkMessage {
  type:
    | "discover"
    | "join"
    | "ready"
    | "start"
    | "play_card"
    | "draw_card"
    | "elimination"
    | "round_end"
    | "game_end"
    | "sync_state"
    | "chat";
  playerId: string;
  playerName: string;
  payload?: any;
  timestamp: number;
}

export class LocalNetworkManager extends EventEmitter {
  private isConnected = false;
  private isHost = false;
  private hostAddress?: string;
  private discoveredDevices: Map<string, LocalDevice> = new Map();
  private connectionTimeout = 5000;

  constructor() {
    super();
  }

  /**
   * Initialize network and check connectivity
   */
  async initialize(): Promise<boolean> {
    try {
      const netInfo = await NetInfo.fetch();
      this.isConnected = netInfo.isConnected && !netInfo.isInternetReachable;
      return this.isConnected;
    } catch (error) {
      console.error("Failed to check network:", error);
      return false;
    }
  }

  /**
   * Create a socket server for hosting
   */
  async createHost(deviceName: string): Promise<boolean> {
    try {
      this.isHost = true;
      this.emit("host_created", { deviceName });
      console.log("Host created:", deviceName);
      return true;
    } catch (error) {
      console.error("Failed to create host:", error);
      return false;
    }
  }

  /**
   * Discover nearby devices
   */
  async discoverDevices(): Promise<LocalDevice[]> {
    try {
      const devices: LocalDevice[] = [];

      // In a real implementation, this would use mDNS or UDP broadcast
      // For now, we'll simulate device discovery
      setTimeout(() => {
        this.emit("devices_discovered", devices);
      }, 1000);

      return devices;
    } catch (error) {
      console.error("Failed to discover devices:", error);
      return [];
    }
  }

  /**
   * Join a host's game
   */
  async joinHost(hostAddress: string, playerData: any): Promise<boolean> {
    try {
      this.hostAddress = hostAddress;
      this.isHost = false;

      // Simulate connection
      await new Promise((resolve) => setTimeout(resolve, 500));

      this.emit("host_joined", { hostAddress, playerData });
      return true;
    } catch (error) {
      console.error("Failed to join host:", error);
      return false;
    }
  }

  /**
   * Send a message to other players
   */
  async broadcast(message: NetworkMessage): Promise<void> {
    try {
      this.emit("message_sent", message);
    } catch (error) {
      console.error("Failed to send message:", error);
    }
  }

  /**
   * Register message handler
   */
  onMessage(callback: (message: NetworkMessage) => void): void {
    this.on("message_received", callback);
  }

  /**
   * Get discovered devices
   */
  getDiscoveredDevices(): LocalDevice[] {
    return Array.from(this.discoveredDevices.values());
  }

  /**
   * Disconnect from network
   */
  disconnect(): void {
    this.isConnected = false;
    this.isHost = false;
    this.hostAddress = undefined;
    this.discoveredDevices.clear();
    this.emit("disconnected");
  }

  /**
   * Check if connected
   */
  getConnected(): boolean {
    return this.isConnected;
  }

  /**
   * Check if is host
   */
  getIsHost(): boolean {
    return this.isHost;
  }
}

/**
 * Multiplayer Sync Engine
 * Handles game state synchronization across network
 */
export class MultiplayerSyncEngine {
  private networkManager: LocalNetworkManager;
  private isHost: boolean;
  private lastSyncTime = 0;
  private syncInterval = 100; // ms between syncs

  constructor(networkManager: LocalNetworkManager, isHost: boolean = false) {
    this.networkManager = networkManager;
    this.isHost = isHost;
  }

  /**
   * Sync game state with other players
   */
  async syncGameState(gameState: any): Promise<void> {
    const now = Date.now();
    if (now - this.lastSyncTime < this.syncInterval) {
      return; // Throttle sync messages
    }

    this.lastSyncTime = now;

    const message: NetworkMessage = {
      type: "sync_state",
      playerId: gameState.players[gameState.currentPlayerIndex].id,
      playerName: gameState.players[gameState.currentPlayerIndex].name,
      payload: {
        roundNumber: gameState.roundNumber,
        currentPlayerIndex: gameState.currentPlayerIndex,
        topCard: gameState.topCard,
        gameStatus: gameState.gameStatus,
        playerCardCounts: gameState.players.map((p) => ({
          id: p.id,
          cardCount: p.hand.length,
        })),
      },
      timestamp: now,
    };

    await this.networkManager.broadcast(message);
  }

  /**
   * Notify other players of card play
   */
  async notifyCardPlay(
    playerId: string,
    playerName: string,
    card: any,
  ): Promise<void> {
    const message: NetworkMessage = {
      type: "play_card",
      playerId,
      playerName,
      payload: { cardNumber: card.number, cardShape: card.shape },
      timestamp: Date.now(),
    };

    await this.networkManager.broadcast(message);
  }

  /**
   * Notify other players of card draw
   */
  async notifyCardDraw(
    playerId: string,
    playerName: string,
    cardCount: number,
  ): Promise<void> {
    const message: NetworkMessage = {
      type: "draw_card",
      playerId,
      playerName,
      payload: { cardCount },
      timestamp: Date.now(),
    };

    await this.networkManager.broadcast(message);
  }

  /**
   * Notify of player elimination
   */
  async notifyElimination(
    playerId: string,
    playerName: string,
    position: number,
  ): Promise<void> {
    const message: NetworkMessage = {
      type: "elimination",
      playerId,
      playerName,
      payload: { position },
      timestamp: Date.now(),
    };

    await this.networkManager.broadcast(message);
  }

  /**
   * Validate move from other player (for host)
   */
  isValidRemoteMove(gameState: any, playerId: string, card: any): boolean {
    if (!this.isHost) {
      return true; // Clients trust host
    }

    // Host validates the move
    const player = gameState.players.find((p) => p.id === playerId);
    if (!player) return false;

    const hasCard = player.hand.some((c) => c.id === card.id);
    if (!hasCard) return false;

    // Can always play first card
    if (!gameState.topCard) return true;

    // Check if card can be played
    return (
      card.number === gameState.topCard.number ||
      card.shape === gameState.topCard.shape ||
      card.isWhot
    );
  }
}
