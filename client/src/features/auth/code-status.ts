/** sent: false when no email could be sent yet. */
export type CodeReply = { code: { sent: boolean; expiresIn: number; resendIn: number; sendsLeft: number } };

/** Kept in the browser history, so the countdown is still right after a refresh. */
export type VerifyState = { email: string; expiresAt: number; resendAt: number; sendsLeft: number; remember: boolean; neverSent?: boolean };

export function toVerifyState(email: string, { code }: CodeReply, remember = false): VerifyState {
  return {
    email,
    expiresAt: Date.now() + code.expiresIn * 1000,
    resendAt: Date.now() + code.resendIn * 1000,
    sendsLeft: code.sendsLeft,
    neverSent: !code.sent,
    remember,
  };
}

/** 581 -> "9:41" */
export function formatTime(seconds: number): string {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}
