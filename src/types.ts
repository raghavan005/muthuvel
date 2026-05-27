/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum GiftState {
  LANDING = "LANDING",
  POUTING = "POUTING",
  REVEALED = "REVEALED"
}

export interface GiftAppConfig {
  youtubeId: string;
  senderName: string;
  recipientName: string;
  personalMessage: string;
}
