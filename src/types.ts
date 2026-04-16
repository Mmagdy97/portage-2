/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Message {
  id: string;
  sender: 'user' | 'therapist' | 'doctor';
  text: string;
  timestamp: string;
  attachment?: {
    name: string;
    type: string;
    size: string;
  };
}

export interface Conversation {
  id: string;
  name: string;
  role: string;
  avatar: string;
  lastMessage: string;
  time: string;
  online?: boolean;
}

export interface Exercise {
  id: string;
  title: string;
  category: 'sensory' | 'speech' | 'motor' | 'cognitive';
  recommendedBy: string;
  duration: string;
  steps?: string[];
  imageUrl?: string;
}

export interface ProgressMetric {
  category: string;
  value: number;
}

export interface Activity {
  id: string;
  type: 'exercise' | 'message';
  title: string;
  description: string;
  time: string;
}
