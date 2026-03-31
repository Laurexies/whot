/**
 * Deck Management and Card Operations
 * Handles deck creation, shuffling, and card dealing
 */

import type { Card, CardNumber, CardShape, Player } from "./types";

export class DeckEngine {
  // Create a fresh deck of Whot cards
  static createDeck(): Card[] {
    const deck: Card[] = [];
    const shapes: CardShape[] = ["spade", "club", "heart", "diamond"];
    const numbers: CardNumber[] = [
      1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 20,
    ];

    // Create 2 complete sets for more variety in gameplay
    for (let set = 0; set < 2; set++) {
      for (const shape of shapes) {
        for (const number of numbers) {
          deck.push({
            id: `${shape}-${number}-${set}`,
            number,
            shape,
            value: number,
            isWhot: false,
          });
        }
      }

      // Add 3 Whot cards per set
      for (let i = 0; i < 3; i++) {
        deck.push({
          id: `whot-${set}-${i}`,
          number: 20, // Whot is classified as 20 for rule purposes
          shape: "star",
          value: 20,
          isWhot: true,
        });
      }
    }

    return this.shuffle(deck);
  }

  // Fisher-Yates shuffle algorithm
  static shuffle<T>(array: T[]): T[] {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  // Shuffle remaining deck for drawing
  static reshuffleDeck(deck: Card[], discardPile: Card[]): Card[] {
    if (deck.length === 0) {
      // Use discard pile as new deck, keeping top card
      if (discardPile.length > 1) {
        return this.shuffle(discardPile.slice(0, -1));
      }
    }
    return deck;
  }

  // Deal initial hands to all players
  static dealInitialHands(
    deck: Card[],
    players: Player[],
    cardsPerPlayer: number = 3,
  ): { deck: Card[]; players: Player[] } {
    let deckIndex = 0;
    const updatedPlayers = players.map((player) => ({
      ...player,
      hand: deck.slice(deckIndex, (deckIndex += cardsPerPlayer)),
    }));

    return {
      deck: deck.slice(deckIndex),
      players: updatedPlayers,
    };
  }

  // Draw a single card
  static drawCard(
    deck: Card[],
    discardPile: Card[],
  ): { card: Card; deck: Card[] } {
    let currentDeck = [...deck];

    if (currentDeck.length === 0) {
      // Reshuffle if deck is empty
      if (discardPile.length > 1) {
        currentDeck = this.shuffle(discardPile.slice(0, -1));
      } else {
        throw new Error("No cards available to draw");
      }
    }

    const card = currentDeck[0];
    return {
      card,
      deck: currentDeck.slice(1),
    };
  }

  // Draw multiple cards
  static drawCards(
    deck: Card[],
    discardPile: Card[],
    count: number,
  ): { cards: Card[]; deck: Card[] } {
    const cards: Card[] = [];
    let currentDeck = [...deck];

    for (let i = 0; i < count; i++) {
      const result = this.drawCard(currentDeck, discardPile);
      cards.push(result.card);
      currentDeck = result.deck;
    }

    return { cards, deck: currentDeck };
  }

  // Get card value for scoring
  static getCardValue(card: Card): number {
    return card.value;
  }

  // Check if card can be played on top of another
  static canPlayCard(playCard: Card, topCard: Card): boolean {
    // Whot card can always be played
    if (playCard.isWhot) {
      return true;
    }

    // Whot card on discard pile means any shape can be played
    if (topCard.isWhot) {
      return true;
    }

    // Same number can always be played
    if (playCard.number === topCard.number) {
      return true;
    }

    // Same shape can be played
    if (playCard.shape === topCard.shape) {
      return true;
    }

    return false;
  }

  // Get all playable cards in hand
  static getPlayableCards(hand: Card[], topCard: Card | null): Card[] {
    if (!topCard) {
      return hand; // All cards playable if no top card
    }

    return hand.filter((card) => this.canPlayCard(card, topCard));
  }
}
