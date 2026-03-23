export interface EncodeResult {
  g: string;
  s: number;
  t: string;
  b64?: string;
}

export interface EncodeOptions {
  url?: string;
  timeout?: number;
}

export function encode(data: Record<string, any>, options?: EncodeOptions): Promise<EncodeResult>;
export function decode(binaryB64: string, options?: EncodeOptions): Promise<Record<string, any>>;
export function health(options?: EncodeOptions): Promise<{ up: boolean; s: number; e: number }>;
